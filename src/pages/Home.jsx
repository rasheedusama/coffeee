import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
    const [currentVideo, setCurrentVideo] = useState(0);

    // High-Quality Video Assets for Glaido Slider
    const videos = [
        {
            url: "https://assets.mixkit.co/videos/preview/mixkit-chef-preparing-a-cake-41190-large.mp4",
            title: "Artisanal Grace"
        },
        {
            url: "https://assets.mixkit.co/videos/preview/mixkit-pouring-chocolate-on-a-cake-8664-large.mp4",
            title: "Raw Perfection"
        },
        {
            url: "https://assets.mixkit.co/videos/preview/mixkit-close-up-of-a-person-cutting-a-cake-41191-large.mp4",
            title: "Masterful Details"
        }
    ];

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentVideo((prev) => (prev + 1) % videos.length);
        }, 8000);
        return () => clearInterval(timer);
    }, []);

    // 30+ Stable Bakery Assets (Rotating IDs)
    const stableIds = [
        "1578985545062-69928b1d9587", "1555507036-ab1f4038808a", "1488477181946-6428a0291777",
        "1563729784474-d77dbb933a9e", "1587314168485-3236d6710814", "1481391409151-4cb34840b336",
        "1558961314-87a41434313f", "1509440159596-0249088772ff", "1585478259715-876acc5be8eb",
        "1535141192574-5d4897c12636", "1511018556340-d16986a1c194", "1551024601-bec78aea704b"
    ];

    const galleryAssets = Array.from({ length: 30 }, (_, i) =>
        `https://images.unsplash.com/photo-${stableIds[i % stableIds.length]}?auto=format&fit=crop&w=800&q=60`
    );

    return (
        <div className="bg-brand-primary min-h-screen font-sans">
            {/* Boho Video Hero Slider */}
            <section className="relative h-screen w-full overflow-hidden">
                {videos.map((vid, index) => (
                    <div
                        key={index}
                        className={`absolute inset-0 transition-opacity duration-[1500ms] ease-in-out ${index === currentVideo ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
                    >
                        <div className="absolute inset-0 z-20 video-overlay" />
                        <video
                            autoPlay
                            muted
                            loop
                            playsInline
                            className="w-full h-full object-cover scale-105"
                        >
                            <source src={vid.url} type="video/mp4" />
                        </video>
                    </div>
                ))}

                <div className="relative z-30 h-full flex flex-col items-center justify-center text-center px-6">
                    <span className="text-white text-[10px] uppercase tracking-[0.8em] mb-8 animate-fade-in-up [animation-delay:200ms]">Artisan Patisserie Karachi</span>
                    <h1 className="text-6xl md:text-9xl text-white leading-none font-display mb-12 animate-fade-in-up [animation-delay:400ms]">
                        Sana <span className="italic font-light">Bakers</span>
                    </h1>
                    <p className="text-white/80 max-w-2xl text-xl font-light tracking-wide mb-16 leading-relaxed animate-fade-in-up [animation-delay:600ms]">
                        Delivering the purest expression of sweetness to your doorstep. Handcrafted in our Malir atelier since 2015.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-8 animate-fade-in-up [animation-delay:800ms]">
                        <Link to="/shop" className="glaido-button min-w-[240px]">
                            Explore the Menu
                        </Link>
                        <Link to="/custom-cake" className="px-10 py-5 border border-white/30 text-white uppercase tracking-[0.4em] text-[10px] font-bold hover:bg-white hover:text-brand-accent transition-all duration-700 min-w-[240px] flex items-center justify-center rounded-full">
                            The Bespoke Request
                        </Link>
                    </div>
                </div>

                {/* Progress Dots */}
                <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-40 flex gap-6">
                    {videos.map((_, i) => (
                        <button key={i} onClick={() => setCurrentVideo(i)} className={`h-1 rounded-full transition-all duration-700 ${i === currentVideo ? 'bg-white w-24' : 'bg-white/30 w-12'}`} />
                    ))}
                </div>
            </section>

            {/* Philosophy Section */}
            <section className="py-40 bg-brand-primary">
                <div className="max-w-[1600px] mx-auto px-6 lg:px-20 grid lg:grid-cols-2 gap-32 items-center">
                    <div className="space-y-12">
                        <h2 className="text-xs uppercase tracking-[0.6em] text-brand-accent font-black">The Artisan Spirit</h2>
                        <h3 className="text-5xl md:text-8xl font-display leading-[0.9] text-brand-heading">
                            Obsessive <br /> <span className="italic font-light text-brand-accent">Craftmanship</span>
                        </h3>
                        <p className="text-brand-body text-2xl font-light leading-relaxed opacity-80">
                            We orchestrate flavors. Every grain of organic flour, every drop of Belgian cocoa, is treated with reverence. At Sana Bakers, the slow bake is our silent mantra.
                        </p>
                        <Link to="/about" className="inline-block text-[10px] uppercase tracking-[0.5em] font-black text-brand-heading border-b border-brand-heading/20 pb-2 hover:text-brand-accent hover:border-brand-accent transition-all duration-500">
                            Discover Our Narrative
                        </Link>
                    </div>
                    <div className="grid grid-cols-2 gap-8 relative">
                        <div className="space-y-8 translate-y-24">
                            <img src={galleryAssets[0] + "&w=800"} className="w-full aspect-[3/4] object-cover shadow-2xl transition-all duration-[2s] rounded-2xl" alt="Asset 1" />
                            <img src={galleryAssets[5] + "&w=800"} className="w-full aspect-square object-cover shadow-2xl rounded-2xl" alt="Asset 2" />
                        </div>
                        <div className="space-y-8">
                            <img src={galleryAssets[10] + "&w=800"} className="w-full aspect-square object-cover shadow-2xl rounded-2xl" alt="Asset 3" />
                            <img src={galleryAssets[15] + "&w=800"} className="w-full aspect-[3/4] object-cover shadow-2xl transition-all duration-[2s] rounded-2xl" alt="Asset 4" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Massive Masonry Grid (High Image Density) */}
            <section className="py-40 bg-white/30">
                <div className="max-w-[1600px] mx-auto px-6 lg:px-20">
                    <div className="text-center space-y-6 mb-32">
                        <h2 className="text-xs uppercase tracking-[0.8em] text-brand-accent text-center">Collection</h2>
                        <h3 className="text-6xl md:text-9xl font-display italic text-center text-brand-heading">Signature Works</h3>
                    </div>

                    <div className="masonry-columns space-y-4">
                        {galleryAssets.slice(0, 30).map((img, i) => (
                            <div key={i} className="relative group overflow-hidden break-inside-avoid mb-4 shadow-sm border border-brand-heading/10 rounded-2xl">
                                <div className="absolute inset-0 bg-brand-heading/40 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 z-10 flex items-center justify-center p-8">
                                    <div className="text-center translate-y-6 group-hover:translate-y-0 transition-transform duration-700">
                                        <span className="text-[10px] uppercase tracking-[0.3em] text-white/50 block mb-3">Atelier Series</span>
                                        <h4 className="text-2xl text-white font-display italic">Eternal Creation {i + 1}</h4>
                                    </div>
                                </div>
                                <img
                                    src={`${img}&w=1000`}
                                    alt={`Collection ${i}`}
                                    className="w-full h-auto object-cover transition-transform duration-[3s] group-hover:scale-110"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Bespoke Invitation */}
            <section className="py-60 bg-brand-primary text-center px-6">
                <div className="max-w-4xl mx-auto space-y-16">
                    <h3 className="text-6xl md:text-9xl font-display leading-[0.8] italic text-brand-heading">Your Vision. <br /> <span className="not-italic text-brand-accent">Our Masterpiece.</span></h3>
                    <p className="text-brand-body text-2xl font-light leading-relaxed max-w-2xl mx-auto opacity-70">
                        From monumental wedding towers to intimate tokens of affection, we transform your dreams into reality.
                    </p>
                    <div className="pt-8">
                        <Link to="/custom-cake" className="glaido-button mx-auto px-16">Start a Commission</Link>
                    </div>
                </div>
            </section>

            {/* Infinite Horizontal Scroll Density */}
            <section className="py-20 bg-brand-primary overflow-hidden border-y border-brand-heading/5">
                <div className="flex gap-4 animate-scroll whitespace-nowrap">
                    {galleryAssets.slice(0, 15).map((img, i) => (
                        <div key={i} className="w-[350px] aspect-square flex-shrink-0 transition-all duration-[1s] group overflow-hidden rounded-2xl mx-2">
                            <img src={`${img}&w=600`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[3s]" alt="Social" />
                        </div>
                    ))}
                    {/* Double for seamless scroll */}
                    {galleryAssets.slice(0, 15).map((img, i) => (
                        <div key={i + '_clone'} className="w-[350px] aspect-square flex-shrink-0 transition-all duration-[1s] group overflow-hidden rounded-2xl mx-2">
                            <img src={`${img}&w=600`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[3s]" alt="Social Clone" />
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;
