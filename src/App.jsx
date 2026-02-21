import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Link } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Shop from './pages/Shop';
import CustomCake from './pages/CustomCake';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import Checkout from './pages/Checkout';

// Scroll to top on route change for UX
const ScrollToTop = () => {
    const { pathname } = useLocation();
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);
    return null;
};

// Global Confirmation (Gratitude) Page
const Confirmation = () => {
    return (
        <div className="pt-60 pb-40 px-6 text-center space-y-12 bg-brand-primary min-h-screen font-sans">
            <div className="size-24 bg-brand-accent/10 rounded-full flex items-center justify-center text-brand-accent mx-auto animate-pulse">
                <span className="material-symbols-outlined text-4xl">verified</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-display italic text-brand-heading animate-fade-in-up">Gratitude</h1>
            <p className="text-brand-body text-xl max-w-md mx-auto animate-fade-in-up [animation-delay:200ms] opacity-60">
                Your request has been elegantly received at our atelier. A concierge will be in touch shortly.
            </p>
            <div className="pt-10 animate-fade-in-up [animation-delay:400ms]">
                <Link to="/" className="glaido-button mx-auto">Return to Boutique</Link>
            </div>
        </div>
    );
};

function App() {
    return (
        <Router>
            <CartProvider>
                <div className="flex flex-col min-h-screen selection:bg-brand-rose/40 selection:text-brand-heading transition-colors duration-700">
                    <ScrollToTop />
                    <Header />
                    <CartDrawer />

                    <main className="flex-grow">
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/about" element={<About />} />
                            <Route path="/shop" element={<Shop />} />
                            <Route path="/custom-cake" element={<CustomCake />} />
                            <Route path="/gallery" element={<Gallery />} />
                            <Route path="/contact" element={<Contact />} />
                            <Route path="/checkout" element={<Checkout />} />
                            <Route path="/confirmation" element={<Confirmation />} />
                        </Routes>
                    </main>

                    <Footer />
                </div>
            </CartProvider>
        </Router>
    );
}

export default App;
