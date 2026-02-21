import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const location = useLocation();
    const { cartCount, setIsCartOpen } = useCart();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { label: 'The Boutique', path: '/' },
        { label: 'Catalogue', path: '/shop' },
        { label: 'Bespoke', path: '/custom-cake' },
        { label: 'Portfolio', path: '/gallery' },
        { label: 'Our Story', path: '/about' },
    ];

    const isDark = location.pathname === '/' && !isScrolled;

    return (
        <header className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-700 ${isScrolled ? 'glass-nav-scrolled' : 'bg-transparent py-8'}`}>
            <div className="max-w-[1600px] mx-auto px-6 lg:px-12 flex items-center justify-between">
                {/* Navigation - Left */}
                <nav className="hidden lg:flex items-center gap-12 flex-1">
                    {navLinks.slice(0, 3).map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={`text-[10px] uppercase tracking-[0.4em] font-bold transition-colors ${isDark ? 'text-white hover:text-brand-accent' : 'text-brand-heading hover:text-brand-accent'} ${location.pathname === link.path ? 'text-brand-accent' : ''}`}
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>

                {/* Logo - Center */}
                <Link to="/" className="flex flex-col items-center group">
                    <span className={`text-2xl md:text-3xl font-display uppercase tracking-[0.2em] font-black transition-colors duration-700 ${isDark ? 'text-white' : 'text-brand-heading'}`}>
                        Sana <span className="font-light italic group-hover:text-brand-accent transition-colors duration-500">Bakers</span>
                    </span>
                    <span className={`text-[8px] uppercase tracking-[0.6em] md:tracking-[1em] transition-opacity duration-700 ${isDark ? 'text-white/40' : 'text-brand-heading/40'}`}>Atelier Karachi</span>
                </Link>

                {/* Navigation & Actions - Right */}
                <div className="flex items-center justify-end gap-12 flex-1">
                    <nav className="hidden lg:flex items-center gap-12">
                        {navLinks.slice(3).map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`text-[10px] uppercase tracking-[0.4em] font-bold transition-colors ${isDark ? 'text-white hover:text-brand-accent' : 'text-brand-heading hover:text-brand-accent'} ${location.pathname === link.path ? 'text-brand-accent' : ''}`}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>

                    <button
                        onClick={() => setIsCartOpen(true)}
                        className="group flex items-center gap-4 relative"
                    >
                        <span className={`material-symbols-outlined text-2xl transition-colors duration-700 ${isDark ? 'text-white group-hover:text-brand-accent' : 'text-brand-heading group-hover:text-brand-accent'}`}>shopping_bag</span>
                        <span className={`text-[10px] font-bold uppercase tracking-widest transition-colors duration-700 ${isDark ? 'text-white/60' : 'text-brand-heading/40'}`}>
                            ({cartCount})
                        </span>
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;
