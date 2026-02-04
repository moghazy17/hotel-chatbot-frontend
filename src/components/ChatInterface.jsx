import { useState, useRef, useEffect, useCallback, forwardRef, useImperativeHandle } from 'react';
import axios from 'axios';
import { Send, Mic, MicOff, User, Bot, Loader2, WifiOff, RefreshCw, Volume2, RotateCcw } from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";
const MAX_RETRIES = 2;
const RETRY_DELAY = 1000;

const ChatInterface = forwardRef(function ChatInterface({ isWidget = false }, ref) {
    const [messages, setMessages] = useState([
        { role: 'bot', content: "Welcome to The Grand Hotel! I'm Alex, your personal concierge. How can I assist you with your stay today?" }
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [isRecording, setIsRecording] = useState(false);
    const [threadId, setThreadId] = useState(localStorage.getItem('chat_thread_id') || '');
    const [connectionStatus, setConnectionStatus] = useState('checking');
    const [retryCount, setRetryCount] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);

    const messagesEndRef = useRef(null);
    const mediaRecorderRef = useRef(null);
    const audioChunksRef = useRef([]);
    const currentAudioRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    // Check backend connection on mount
    const checkConnection = useCallback(async () => {
        setConnectionStatus('checking');
        try {
            await axios.get(`${API_URL}/health`, { timeout: 5000 });
            setConnectionStatus('connected');
            return true;
        } catch (error) {
            console.error("Backend connection failed:", error);
            setConnectionStatus('disconnected');
            return false;
        }
    }, []);

    useEffect(() => {
        checkConnection();
        const interval = setInterval(checkConnection, 30000);
        return () => clearInterval(interval);
    }, [checkConnection]);

    // Restore conversation history on mount
    useEffect(() => {
        const restoreHistory = async () => {
            const savedThreadId = localStorage.getItem('chat_thread_id');
            if (!savedThreadId) return;

            try {
                const response = await axios.get(`${API_URL}/conversations/${savedThreadId}`);
                if (response.data.messages && response.data.messages.length > 0) {
                    const restoredMessages = response.data.messages.map(msg => ({
                        role: msg.role,
                        content: msg.content
                    }));
                    setMessages(restoredMessages);
                    setThreadId(savedThreadId);
                }
            } catch (error) {
                console.log("No previous conversation found:", error.message);
            }
        };
        restoreHistory();
    }, []);

    // Start a new conversation
    const startNewConversation = () => {
        const newThreadId = crypto.randomUUID();
        localStorage.setItem('chat_thread_id', newThreadId);
        setThreadId(newThreadId);
        setMessages([
            { role: 'bot', content: "Welcome to The Grand Hotel! I'm Alex, your personal concierge. How can I assist you with your stay today?" }
        ]);
    };

    // Expose startNewConversation to parent via ref
    useImperativeHandle(ref, () => ({
        startNewConversation
    }));

    // ElevenLabs Text-to-Speech
    const speakWithElevenLabs = async (text) => {
        try {
            setIsPlaying(true);
            const response = await axios.post(
                `${API_URL}/tts`,
                { text },
                { responseType: 'blob', timeout: 30000 }
            );

            const audioBlob = new Blob([response.data], { type: 'audio/mpeg' });
            const audioUrl = URL.createObjectURL(audioBlob);
            const audio = new Audio();
            currentAudioRef.current = audio;

            // Wait for audio to be fully buffered before playing
            await new Promise((resolve, reject) => {
                audio.oncanplaythrough = () => resolve();
                audio.onerror = (e) => reject(e);
                audio.src = audioUrl;
                audio.load();
            });

            audio.onended = () => {
                URL.revokeObjectURL(audioUrl);
                setIsPlaying(false);
                currentAudioRef.current = null;
            };

            audio.onerror = () => {
                URL.revokeObjectURL(audioUrl);
                setIsPlaying(false);
                currentAudioRef.current = null;
            };

            await audio.play();
        } catch (error) {
            console.error("ElevenLabs TTS error:", error);
            setIsPlaying(false);
        }
    };

    // Stop current audio playback
    const stopAudio = () => {
        if (currentAudioRef.current) {
            currentAudioRef.current.pause();
            currentAudioRef.current = null;
            setIsPlaying(false);
        }
    };

    // Send message with optional voice flag
    const sendMessage = async (text, retry = 0, wasVoiceInput = false) => {
        if (!text.trim()) return;

        // Only add user message on first attempt
        if (retry === 0) {
            const userMsg = { role: 'user', content: text };
            setMessages(prev => [...prev, userMsg]);
            setInput('');
        }

        setLoading(true);
        setRetryCount(retry);

        try {
            const payload = { message: text };
            if (threadId) payload.thread_id = threadId;

            const res = await axios.post(`${API_URL}/chat`, payload, {
                timeout: 30000
            });

            const data = res.data;
            if (data.thread_id) {
                setThreadId(data.thread_id);
                localStorage.setItem('chat_thread_id', data.thread_id);
            }

            setMessages(prev => [...prev, { role: 'bot', content: data.response }]);
            setConnectionStatus('connected');
            setRetryCount(0);

            // Only speak if user used voice input
            if (wasVoiceInput) {
                await speakWithElevenLabs(data.response);
            }

        } catch (error) {
            console.error("Chat error:", error);

            if (retry < MAX_RETRIES && (error.code === 'ECONNABORTED' || !error.response)) {
                console.log(`Retrying... attempt ${retry + 1}/${MAX_RETRIES}`);
                await new Promise(resolve => setTimeout(resolve, RETRY_DELAY));
                return sendMessage(text, retry + 1, wasVoiceInput);
            }

            let errorMessage;
            if (error.response?.status === 500) {
                errorMessage = "I apologize, but I encountered an issue processing your request. Please try again.";
            } else if (error.code === 'ECONNABORTED') {
                errorMessage = "The request timed out. Please try again.";
            } else if (!error.response) {
                errorMessage = "Unable to connect to the server. Please check if the backend is running.";
                setConnectionStatus('disconnected');
            } else {
                errorMessage = "I apologize, but I'm having trouble connecting to the concierge desk right now.";
            }

            setMessages(prev => [...prev, { role: 'bot', content: errorMessage, isError: true }]);
            setRetryCount(0);
        } finally {
            setLoading(false);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage(input, 0, false);
        }
    };

    // ElevenLabs Speech-to-Text using MediaRecorder
    const startRecording = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            const mediaRecorder = new MediaRecorder(stream, { mimeType: 'audio/webm' });
            mediaRecorderRef.current = mediaRecorder;
            audioChunksRef.current = [];

            mediaRecorder.ondataavailable = (event) => {
                if (event.data.size > 0) {
                    audioChunksRef.current.push(event.data);
                }
            };

            mediaRecorder.onstop = async () => {
                // Stop all tracks
                stream.getTracks().forEach(track => track.stop());

                if (audioChunksRef.current.length === 0) return;

                const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });

                // Send to ElevenLabs STT
                try {
                    setLoading(true);
                    const formData = new FormData();
                    formData.append('audio', audioBlob, 'recording.webm');

                    const response = await axios.post(`${API_URL}/stt`, formData, {
                        headers: { 'Content-Type': 'multipart/form-data' },
                        timeout: 30000
                    });

                    const transcribedText = response.data.text;
                    if (transcribedText && transcribedText.trim()) {
                        setInput(transcribedText);
                        // Send with voice flag = true
                        await sendMessage(transcribedText, 0, true);
                    }
                } catch (error) {
                    console.error("STT error:", error);
                    setMessages(prev => [...prev, {
                        role: 'bot',
                        content: "Sorry, I couldn't understand that. Please try again or type your message.",
                        isError: true
                    }]);
                } finally {
                    setLoading(false);
                }
            };

            mediaRecorder.start();
            setIsRecording(true);
        } catch (error) {
            console.error("Microphone access error:", error);
            alert("Unable to access microphone. Please check your browser permissions.");
        }
    };

    const stopRecording = () => {
        if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
            mediaRecorderRef.current.stop();
            setIsRecording(false);
        }
    };

    const toggleRecording = () => {
        if (isRecording) {
            stopRecording();
        } else {
            startRecording();
        }
    };

    return (
        <div className={`flex flex-col ${
            isWidget
                ? 'h-full w-full bg-white'
                : 'h-[600px] w-full max-w-2xl bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl border border-slate-200'
        } overflow-hidden`}>
            {/* Header - only show if not widget */}
            {!isWidget && (
                <div className="bg-primary p-4 flex items-center justify-between text-white">
                    <div className="flex items-center space-x-3">
                        <div className="p-2 bg-white/10 rounded-full">
                            <Bot size={24} />
                        </div>
                        <div>
                            <h2 className="font-semibold text-lg">Concierge</h2>
                            <p className="text-xs text-blue-200">Always here to help</p>
                        </div>
                    </div>
                    <div className="flex items-center space-x-2">
                        {isPlaying && (
                            <button
                                onClick={stopAudio}
                                className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
                                title="Stop speaking"
                            >
                                <Volume2 size={16} className="animate-pulse" />
                            </button>
                        )}
                        <button
                            onClick={startNewConversation}
                            className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
                            title="New conversation"
                        >
                            <RotateCcw size={16} />
                        </button>
                        {connectionStatus === 'disconnected' && (
                            <button
                                onClick={checkConnection}
                                className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
                                title="Reconnect"
                            >
                                <RefreshCw size={16} />
                            </button>
                        )}
                        <div className={`w-2 h-2 rounded-full ${
                            connectionStatus === 'connected' ? 'bg-green-400' :
                            connectionStatus === 'checking' ? 'bg-yellow-400 animate-pulse' :
                            'bg-red-400'
                        }`} title={`Status: ${connectionStatus}`} />
                    </div>
                </div>
            )}

            {/* Messages */}
            <div className={`flex-1 overflow-y-auto ${isWidget ? 'p-4 space-y-4' : 'p-6 space-y-6'} chat-scrollbar`}>
                {connectionStatus === 'disconnected' && (
                    <div className="flex items-center justify-center p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                        <WifiOff size={16} className="mr-2" />
                        <span>Unable to connect to server.</span>
                    </div>
                )}

                {messages.map((msg, idx) => (
                    <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        {msg.role === 'bot' && (
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 flex-shrink-0 ${
                                msg.isError ? 'bg-red-100' : 'bg-primary/10'
                            }`}>
                                {msg.isError ? (
                                    <WifiOff size={16} className="text-red-500" />
                                ) : (
                                    <Bot size={16} className="text-primary" />
                                )}
                            </div>
                        )}
                        <div className={`max-w-[80%] p-4 text-sm leading-relaxed ${
                            msg.role === 'user' ? 'chat-bubble-user' :
                            msg.isError ? 'chat-bubble-bot border border-red-200 bg-red-50' : 'chat-bubble-bot'
                        }`}>
                            {msg.content}
                        </div>
                        {msg.role === 'user' && (
                            <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center ml-3 flex-shrink-0">
                                <User size={16} className="text-slate-500" />
                            </div>
                        )}
                    </div>
                ))}
                {loading && (
                    <div className="flex justify-start">
                        <div className="bg-white border p-3 rounded-2xl rounded-bl-none shadow-sm flex items-center space-x-2">
                            <Loader2 size={16} className="animate-spin text-accent" />
                            <span className="text-xs text-slate-500">
                                {retryCount > 0 ? `Retrying (${retryCount}/${MAX_RETRIES})...` : 'Thinking...'}
                            </span>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className={`${isWidget ? 'p-3' : 'p-4'} bg-white border-t border-slate-100`}>
                <div className="relative flex items-center space-x-2">
                    <button
                        onClick={toggleRecording}
                        disabled={connectionStatus === 'disconnected' || loading}
                        className={`p-3 rounded-full transition-colors ${
                            isRecording ? 'bg-red-500 text-white animate-pulse' :
                            connectionStatus === 'disconnected' || loading ? 'bg-slate-100 text-slate-300 cursor-not-allowed' :
                            'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                        title={isRecording ? "Stop recording" : "Start voice input"}
                    >
                        {isRecording ? <MicOff size={20} /> : <Mic size={20} />}
                    </button>

                    <input
                        type="text"
                        className="flex-1 px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all disabled:bg-slate-100 disabled:cursor-not-allowed text-sm"
                        placeholder={connectionStatus === 'disconnected' ? "Waiting for connection..." : "Type your request..."}
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={handleKeyDown}
                        disabled={connectionStatus === 'disconnected' || loading}
                    />

                    <button
                        onClick={() => sendMessage(input, 0, false)}
                        disabled={!input.trim() || loading || connectionStatus === 'disconnected'}
                        className="p-3 bg-accent hover:bg-accent-hover text-white rounded-full transition-transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
                    >
                        <Send size={20} />
                    </button>
                </div>
            </div>
        </div>
    );
});

export default ChatInterface;
