import { useState, useRef } from 'react';
import { MessageCircle, X, Minus, RotateCcw } from 'lucide-react';
import ChatInterface from './ChatInterface';

export default function ChatWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const [isMinimized, setIsMinimized] = useState(false);
    const chatRef = useRef(null);

    return (
        <div className="fixed bottom-6 right-6 z-50">
            {/* Chat Panel */}
            {isOpen && (
                <div
                    className={`mb-4 transition-all duration-300 ease-out ${
                        isMinimized ? 'h-14' : 'h-[500px]'
                    } w-[380px] max-w-[calc(100vw-3rem)]`}
                    style={{
                        animation: 'slideUp 0.3s ease-out'
                    }}
                >
                    <div className="bg-white rounded-2xl shadow-2xl overflow-hidden h-full flex flex-col border border-slate-200">
                        {/* Widget Header */}
                        <div className="bg-primary p-3 flex items-center justify-between text-white flex-shrink-0">
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center">
                                    <MessageCircle size={18} />
                                </div>
                                <div>
                                    <span className="font-semibold text-sm">Chat with Alex</span>
                                    <p className="text-xs text-blue-200">Your Personal Concierge</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-1">
                                <button
                                    onClick={() => chatRef.current?.startNewConversation()}
                                    className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                                    title="New conversation"
                                >
                                    <RotateCcw size={16} />
                                </button>
                                <button
                                    onClick={() => setIsMinimized(!isMinimized)}
                                    className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                                    title={isMinimized ? "Expand" : "Minimize"}
                                >
                                    <Minus size={16} />
                                </button>
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                                    title="Close"
                                >
                                    <X size={16} />
                                </button>
                            </div>
                        </div>

                        {/* Chat Content */}
                        {!isMinimized && (
                            <div className="flex-1 overflow-hidden">
                                <ChatInterface isWidget={true} ref={chatRef} />
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Floating Button */}
            <button
                onClick={() => {
                    setIsOpen(!isOpen);
                    setIsMinimized(false);
                }}
                className={`group relative w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 ${
                    isOpen
                        ? 'bg-slate-600 hover:bg-slate-700 rotate-0'
                        : 'bg-accent hover:bg-accent-hover hover:scale-110'
                }`}
            >
                {isOpen ? (
                    <X size={24} className="text-white" />
                ) : (
                    <>
                        <MessageCircle size={24} className="text-white" />
                        {/* Pulse animation when closed */}
                        <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white animate-pulse"></span>
                    </>
                )}

                {/* Tooltip */}
                {!isOpen && (
                    <span className="absolute right-full mr-3 px-3 py-1 bg-slate-800 text-white text-sm rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                        Need help? Chat with us!
                    </span>
                )}
            </button>

            <style>{`
                @keyframes slideUp {
                    from {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
            `}</style>
        </div>
    );
}
