import { MapPin, Phone, Mail, Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-slate-900 text-white" id="contact">
            {/* Main Footer */}
            <div className="max-w-7xl mx-auto px-4 py-16">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                    {/* Brand */}
                    <div className="md:col-span-1">
                        <h3 className="text-2xl font-serif font-bold mb-4">The Grand Hotel</h3>
                        <p className="text-slate-400 mb-6">
                            Experience luxury and comfort in the heart of the city.
                            Your perfect getaway awaits.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-accent transition-colors">
                                <Facebook size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-accent transition-colors">
                                <Instagram size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-accent transition-colors">
                                <Twitter size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
                        <ul className="space-y-3 text-slate-400">
                            <li><a href="#rooms" className="hover:text-accent transition-colors">Our Rooms</a></li>
                            <li><a href="#amenities" className="hover:text-accent transition-colors">Amenities</a></li>
                            <li><a href="#" className="hover:text-accent transition-colors">Special Offers</a></li>
                            <li><a href="#" className="hover:text-accent transition-colors">Gallery</a></li>
                            <li><a href="#" className="hover:text-accent transition-colors">Reviews</a></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-semibold text-lg mb-4">Contact Us</h4>
                        <ul className="space-y-4 text-slate-400">
                            <li className="flex items-start gap-3">
                                <MapPin size={18} className="text-accent flex-shrink-0 mt-1" />
                                <span>123 Ocean Drive<br />Miami, FL 33139</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone size={18} className="text-accent flex-shrink-0" />
                                <a href="tel:+1234567890" className="hover:text-accent transition-colors">(123) 456-7890</a>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail size={18} className="text-accent flex-shrink-0" />
                                <a href="mailto:info@grandhotel.com" className="hover:text-accent transition-colors">info@grandhotel.com</a>
                            </li>
                        </ul>
                    </div>

                    {/* Hours */}
                    <div>
                        <h4 className="font-semibold text-lg mb-4">Hours & Info</h4>
                        <ul className="space-y-3 text-slate-400">
                            <li className="flex justify-between">
                                <span>Front Desk</span>
                                <span className="text-white">24/7</span>
                            </li>
                            <li className="flex justify-between">
                                <span>Check-in</span>
                                <span className="text-white">3:00 PM</span>
                            </li>
                            <li className="flex justify-between">
                                <span>Check-out</span>
                                <span className="text-white">11:00 AM</span>
                            </li>
                            <li className="flex justify-between">
                                <span>Restaurant</span>
                                <span className="text-white">5-10 PM</span>
                            </li>
                            <li className="flex justify-between">
                                <span>Pool</span>
                                <span className="text-white">8 AM-10 PM</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-slate-800">
                <div className="max-w-7xl mx-auto px-4 py-6">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-sm">
                        <p>&copy; {new Date().getFullYear()} The Grand Hotel. All rights reserved.</p>
                        <div className="flex gap-6">
                            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                            <a href="#" className="hover:text-white transition-colors">Accessibility</a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
