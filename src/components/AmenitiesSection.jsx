import { Waves, Dumbbell, UtensilsCrossed, Wifi, Car, PawPrint, Clock, Sparkles } from 'lucide-react';

const amenities = [
    {
        icon: Waves,
        name: "Heated Pool",
        description: "Outdoor pool open 8 AM - 10 PM with poolside service",
        highlight: "Towels provided"
    },
    {
        icon: Dumbbell,
        name: "Fitness Center",
        description: "State-of-the-art equipment available 24/7",
        highlight: "Key card access"
    },
    {
        icon: UtensilsCrossed,
        name: "Azure Restaurant",
        description: "Fine dining with ocean views, dinner 5-10 PM",
        highlight: "Reservations recommended"
    },
    {
        icon: Wifi,
        name: "Free High-Speed Wi-Fi",
        description: "Complimentary throughout the entire property",
        highlight: "Stream & work"
    },
    {
        icon: Car,
        name: "Parking",
        description: "Complimentary self-parking for all guests",
        highlight: "Valet available"
    },
    {
        icon: PawPrint,
        name: "Pet Friendly",
        description: "We welcome your furry family members",
        highlight: "$50 deposit"
    },
    {
        icon: Clock,
        name: "24/7 Room Service",
        description: "Delicious meals delivered to your door anytime",
        highlight: "Dial 0 to order"
    },
    {
        icon: Sparkles,
        name: "Daily Housekeeping",
        description: "Pristine rooms with turndown service",
        highlight: "Premium toiletries"
    }
];

export default function AmenitiesSection() {
    return (
        <section className="py-20 bg-primary" id="amenities">
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">Hotel Amenities</h2>
                    <p className="text-blue-200 max-w-2xl mx-auto text-lg">
                        Everything you need for a perfect stay, thoughtfully curated for your comfort
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
                    {amenities.map((amenity) => (
                        <div
                            key={amenity.name}
                            className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center hover:bg-white/20 transition-all duration-300 group"
                        >
                            <div className="w-16 h-16 mx-auto mb-4 bg-accent/20 rounded-full flex items-center justify-center group-hover:bg-accent/30 transition-colors">
                                <amenity.icon size={28} className="text-accent" />
                            </div>
                            <h3 className="font-semibold text-white mb-2">{amenity.name}</h3>
                            <p className="text-sm text-blue-200 mb-2">{amenity.description}</p>
                            <span className="text-xs bg-accent/20 text-accent px-3 py-1 rounded-full">
                                {amenity.highlight}
                            </span>
                        </div>
                    ))}
                </div>

                {/* Additional Info */}
                <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                    <div className="bg-white/5 rounded-xl p-6">
                        <h4 className="text-accent font-semibold text-lg mb-2">Check-in</h4>
                        <p className="text-white text-2xl font-bold">3:00 PM</p>
                        <p className="text-blue-200 text-sm">Early check-in upon request</p>
                    </div>
                    <div className="bg-white/5 rounded-xl p-6">
                        <h4 className="text-accent font-semibold text-lg mb-2">Check-out</h4>
                        <p className="text-white text-2xl font-bold">11:00 AM</p>
                        <p className="text-blue-200 text-sm">Late checkout available</p>
                    </div>
                    <div className="bg-white/5 rounded-xl p-6">
                        <h4 className="text-accent font-semibold text-lg mb-2">Breakfast</h4>
                        <p className="text-white text-2xl font-bold">6:30 - 10 AM</p>
                        <p className="text-blue-200 text-sm">Complimentary continental</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
