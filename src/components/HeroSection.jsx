import { Calendar, Users, Search } from 'lucide-react';
import { useState } from 'react';

export default function HeroSection() {
    const [checkIn, setCheckIn] = useState('');
    const [checkOut, setCheckOut] = useState('');
    const [guests, setGuests] = useState('2-0');

    const handleSearch = () => {
        const [adults, children] = guests.split('-').map(Number);
        // Could integrate with chat widget or show results
        console.log('Searching:', { checkIn, checkOut, adults, children });
        alert(`Searching for rooms:\nCheck-in: ${checkIn}\nCheck-out: ${checkOut}\nAdults: ${adults}, Children: ${children}\n\nTip: Use the chat widget for personalized assistance!`);
    };

    // Get tomorrow's date for min check-in
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const minDate = tomorrow.toISOString().split('T')[0];

    return (
        <section className="relative min-h-[85vh] flex items-center justify-center bg-cover bg-center" style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')`
        }}>
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60"></div>

            <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto">
                <h1 className="text-5xl md:text-7xl font-serif font-bold tracking-wide mb-4 drop-shadow-lg">
                    The Grand Hotel
                </h1>
                <p className="text-xl md:text-2xl font-light tracking-[0.3em] uppercase opacity-90 mb-6">
                    Luxury & Comfort
                </p>
                <p className="text-lg opacity-80 mb-12 max-w-2xl mx-auto leading-relaxed">
                    Experience unparalleled elegance with breathtaking ocean views,
                    world-class amenities, and exceptional service that makes every moment memorable.
                </p>

                {/* Quick Booking Form */}
                <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 md:p-8 shadow-2xl max-w-4xl mx-auto">
                    <h3 className="text-primary font-semibold text-lg mb-6">Find Your Perfect Stay</h3>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div className="flex flex-col">
                            <label className="text-slate-600 text-sm font-medium mb-2 text-left">Check-in</label>
                            <div className="relative">
                                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                <input
                                    type="date"
                                    value={checkIn}
                                    min={minDate}
                                    onChange={(e) => setCheckIn(e.target.value)}
                                    className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl text-slate-800 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                />
                            </div>
                        </div>

                        <div className="flex flex-col">
                            <label className="text-slate-600 text-sm font-medium mb-2 text-left">Check-out</label>
                            <div className="relative">
                                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                <input
                                    type="date"
                                    value={checkOut}
                                    min={checkIn || minDate}
                                    onChange={(e) => setCheckOut(e.target.value)}
                                    className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl text-slate-800 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                />
                            </div>
                        </div>

                        <div className="flex flex-col">
                            <label className="text-slate-600 text-sm font-medium mb-2 text-left">Guests</label>
                            <div className="relative">
                                <Users className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                <select
                                    value={guests}
                                    onChange={(e) => setGuests(e.target.value)}
                                    className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl text-slate-800 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all appearance-none bg-white"
                                >
                                    <option value="1-0">1 Adult</option>
                                    <option value="2-0">2 Adults</option>
                                    <option value="2-1">2 Adults, 1 Child</option>
                                    <option value="2-2">2 Adults, 2 Children</option>
                                    <option value="3-0">3 Adults</option>
                                    <option value="4-0">4 Adults</option>
                                    <option value="4-2">4 Adults, 2 Children</option>
                                </select>
                            </div>
                        </div>

                        <div className="flex flex-col justify-end">
                            <button
                                onClick={handleSearch}
                                disabled={!checkIn || !checkOut}
                                className="w-full py-3 bg-accent hover:bg-accent-hover disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
                            >
                                <Search size={18} />
                                Check Availability
                            </button>
                        </div>
                    </div>
                </div>

                {/* Scroll indicator */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
                    <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
                        <div className="w-1 h-2 bg-white/70 rounded-full"></div>
                    </div>
                </div>
            </div>
        </section>
    );
}
