import { Users, Bed } from 'lucide-react';

const rooms = [
    {
        name: "Standard King",
        price: 150,
        image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&auto=format&fit=crop&q=80",
        description: "A cozy room with a king-sized bed, perfect for couples seeking comfort and relaxation.",
        amenities: ["Free Wi-Fi", "Smart TV", "Mini-fridge", "Coffee Maker"],
        capacity: { adults: 2, children: 1 }
    },
    {
        name: "Double Queen",
        price: 175,
        image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&auto=format&fit=crop&q=80",
        description: "Spacious room with two queen beds, ideal for families or friends traveling together.",
        amenities: ["Free Wi-Fi", "Smart TV", "Mini-fridge", "Coffee Maker", "Work Desk"],
        capacity: { adults: 4, children: 2 }
    },
    {
        name: "Ocean View Suite",
        price: 300,
        image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&auto=format&fit=crop&q=80",
        description: "Luxurious suite with a private balcony offering stunning panoramic ocean views.",
        amenities: ["Free Wi-Fi", "4K Smart TV", "Mini-bar", "Jacuzzi", "Ocean View Balcony"],
        capacity: { adults: 2, children: 2 }
    },
    {
        name: "Presidential Suite",
        price: 800,
        image: "https://images.unsplash.com/photo-1591088398332-8a7791972843?w=800&auto=format&fit=crop&q=80",
        description: "The ultimate luxury experience with separate living and dining areas, butler service included.",
        amenities: ["Free Wi-Fi", "4K Smart TV", "Full Kitchen", "Private Terrace", "Butler Service"],
        capacity: { adults: 4, children: 2 }
    }
];

export default function RoomsSection() {
    return (
        <section className="py-20 bg-slate-50" id="rooms">
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">Our Accommodations</h2>
                    <p className="text-slate-600 max-w-2xl mx-auto text-lg">
                        Choose from our selection of elegantly appointed rooms and suites,
                        each designed with your comfort and luxury in mind.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {rooms.map((room) => (
                        <div key={room.name} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group">
                            <div className="relative h-56 overflow-hidden">
                                <img
                                    src={room.image}
                                    alt={room.name}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute top-4 right-4 bg-accent text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                                    ${room.price}<span className="font-normal">/night</span>
                                </div>
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-semibold text-primary mb-2">{room.name}</h3>
                                <p className="text-slate-600 text-sm mb-4 line-clamp-2">{room.description}</p>

                                <div className="flex items-center gap-4 text-sm text-slate-500 mb-4">
                                    <div className="flex items-center gap-1">
                                        <Users size={16} />
                                        <span>{room.capacity.adults} Adults</span>
                                    </div>
                                    {room.capacity.children > 0 && (
                                        <div className="flex items-center gap-1">
                                            <Bed size={16} />
                                            <span>{room.capacity.children} Children</span>
                                        </div>
                                    )}
                                </div>

                                <div className="flex flex-wrap gap-2 mb-4">
                                    {room.amenities.slice(0, 3).map((amenity) => (
                                        <span key={amenity} className="text-xs bg-slate-100 text-slate-600 px-3 py-1 rounded-full">
                                            {amenity}
                                        </span>
                                    ))}
                                    {room.amenities.length > 3 && (
                                        <span className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full">
                                            +{room.amenities.length - 3} more
                                        </span>
                                    )}
                                </div>

                                <button className="w-full py-3 bg-primary hover:bg-primary-dark text-white font-medium rounded-xl transition-colors">
                                    View Details
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
