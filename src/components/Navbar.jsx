import { Menu, X, Phone } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-primary/95 backdrop-blur-sm">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center">
                        <span className="text-white font-serif text-xl font-bold">The Grand Hotel</span>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">
                        <a href="#rooms" className="text-white/80 hover:text-white transition-colors">Rooms</a>
                        <a href="#amenities" className="text-white/80 hover:text-white transition-colors">Amenities</a>
                        <a href="#contact" className="text-white/80 hover:text-white transition-colors">Contact</a>
                        <a href="tel:+1234567890" className="flex items-center gap-2 text-accent hover:text-accent-hover transition-colors">
                            <Phone size={16} />
                            (123) 456-7890
                        </a>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden text-white"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {/* Mobile Menu */}
                {isOpen && (
                    <div className="md:hidden py-4 border-t border-white/10">
                        <a href="#rooms" className="block py-2 text-white/80 hover:text-white" onClick={() => setIsOpen(false)}>Rooms</a>
                        <a href="#amenities" className="block py-2 text-white/80 hover:text-white" onClick={() => setIsOpen(false)}>Amenities</a>
                        <a href="#contact" className="block py-2 text-white/80 hover:text-white" onClick={() => setIsOpen(false)}>Contact</a>
                        <a href="tel:+1234567890" className="flex items-center gap-2 py-2 text-accent">
                            <Phone size={16} />
                            (123) 456-7890
                        </a>
                    </div>
                )}
            </div>
        </nav>
    );
}
