import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-brand-footer-bg pt-32 pb-12 text-brand-footer-text">
            <div className="max-w-[1600px] mx-auto px-6 lg:px-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-24 mb-32">
                {/* Brand */}
                <div className="space-y-10">
                    <Link to="/" className="flex flex-col">
                        <span className="text-3xl font-display uppercase tracking-widest font-black text-brand-footer-text">
                            Sana <span className="font-light italic text-brand-footer-text/80">Bakers</span>
                        </span>
                        <span className="text-[8px] uppercase tracking-[0.8em] text-brand-footer-text/40">The Atelier Karachi</span>
                    </Link>
                    <p className="text-brand-footer-text/70 text-sm leading-loose max-w-xs font-light">
                        Crafting moments of pure joy through artisanal baking in the heart of Malir. Since 2015, dedicated to the finest ingredients.
                    </p>
                    <ul className="social-links">
                        <li><a href="#"><div className="icon"><span className="material-symbols-outlined">facebook</span></div></a></li>
                        <li><a href="#"><div className="icon"><span className="material-symbols-outlined">group</span></div></a></li>
                        <li><a href="#"><div className="icon"><span className="material-symbols-outlined">camera</span></div></a></li>
                        <li><a href="#"><div className="icon"><span className="material-symbols-outlined">share</span></div></a></li>
                    </ul>
                </div>

                {/* Directory */}
                <div className="space-y-10">
                    <h4 className="text-[10px] uppercase tracking-[0.5em] font-bold text-brand-footer-text/40">Directory</h4>
                    <ul className="space-y-5">
                        <li><Link to="/shop" className="text-xs uppercase tracking-widest text-brand-footer-text/70 hover:text-white transition-colors">The Catalogue</Link></li>
                        <li><Link to="/custom-cake" className="text-xs uppercase tracking-widest text-brand-footer-text/70 hover:text-white transition-colors">Bespoke Orders</Link></li>
                        <li><Link to="/gallery" className="text-xs uppercase tracking-widest text-brand-footer-text/70 hover:text-white transition-colors">Visual Portfolio</Link></li>
                        <li><Link to="/about" className="text-xs uppercase tracking-widest text-brand-footer-text/70 hover:text-white transition-colors">Our Narrative</Link></li>
                    </ul>
                </div>

                {/* Atelier */}
                <div className="space-y-10">
                    <h4 className="text-[10px] uppercase tracking-[0.5em] font-bold text-brand-footer-text/40">Atelier</h4>
                    <div className="space-y-5 text-xs text-brand-footer-text/70 leading-loose tracking-widest">
                        <p>Shop #14, Main Road<br />Malir Cantonment, Karachi</p>
                        <p>Open Daily<br />9:00 AM — 11:00 PM</p>
                    </div>
                </div>

                {/* Newsletter */}
                <div className="space-y-10">
                    <h4 className="text-[10px] uppercase tracking-[0.5em] font-bold text-brand-footer-text/40">Subscribe</h4>
                    <form className="space-y-6">
                        <p className="text-xs text-brand-footer-text/50 tracking-widest italic leading-loose">Join our inner circle for seasonal menu updates.</p>
                        <div className="relative group">
                            <input
                                type="email"
                                placeholder="Email Address"
                                className="w-full bg-transparent border-b border-brand-footer-text/20 py-4 text-xs tracking-widest outline-none focus:border-white transition-colors text-brand-footer-text"
                            />
                            <button className="absolute right-0 bottom-4 text-[10px] uppercase tracking-widest font-bold text-brand-footer-text hover:text-white transition-colors">
                                Join
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            <div className="max-w-[1600px] mx-auto px-6 lg:px-20 pt-12 border-t border-brand-footer-text/10 flex flex-col md:flex-row justify-between items-center gap-8">
                <p className="text-[8px] uppercase tracking-[0.6em] text-brand-footer-text/30">© 2024 Sana Bakers. All rights Reserved.</p>
                <div className="flex gap-12">
                    <a href="#" className="text-[8px] uppercase tracking-[0.6em] text-brand-footer-text/30 hover:text-brand-footer-text">Privacy</a>
                    <a href="#" className="text-[8px] uppercase tracking-[0.6em] text-brand-footer-text/30 hover:text-brand-footer-text">Conditions</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
