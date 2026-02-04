import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import RoomsSection from './components/RoomsSection';
import AmenitiesSection from './components/AmenitiesSection';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';

function App() {
    return (
        <div className="min-h-screen">
            <Navbar />
            <main>
                <HeroSection />
                <RoomsSection />
                <AmenitiesSection />
            </main>
            <Footer />
            <ChatWidget />
        </div>
    );
}

export default App;
