import React from 'react';

const About = () => {
    const stableIds = [
        "1578985545062-69928b1d9587", "1555507036-ab1f4038808a", "1488477181946-6428a0291777",
        "1563729784474-d77dbb933a9e", "1587314168485-3236d6710814", "1481391409151-4cb34840b336",
        "1558961314-87a41434313f", "1509440159596-0249088772ff", "1585478259715-876acc5be8eb",
        "1535141192574-5d4897c12636", "1511018556340-d16986a1c194", "1551024601-bec78aea704b"
    ];

    const storyImages = Array.from({ length: 25 }, (_, i) =>
        `https://images.unsplash.com/photo-${stableIds[i % stableIds.length]}?auto=format&fit=crop&w=800&q=60`
    );

    return (
        <div className="bg-brand-primary font-sans">
            {/* Hero Header */}
            <section className="pt-48 pb-32 px-6 lg:px-20 bg-brand-heading text-brand-primary text-center overflow-hidden relative">
                <div className="absolute inset-0 z-0 opacity-20">
                    <img src={storyImages[0] + "&w=1920"} className="w-full h-full object-cover" alt="Background" />
                </div>
                <div className="max-w-[1200px] mx-auto relative z-10 space-y-12">
                    <h2 className="text-xs uppercase tracking-[0.6em] text-brand-primary/60 font-bold">Our Narrative</h2>
                    <h1 className="text-6xl md:text-9xl font-display italic leading-[0.8] animate-fade-in-up">The Art of <br /> <span className="not-italic text-brand-accent">Patience</span></h1>
                    <p className="max-w-2xl mx-auto text-brand-primary/60 text-xl font-light leading-relaxed tracking-wide pt-12 animate-fade-in-up [animation-delay:200ms]">
                        At Sana Bakers, we don't just bake; we orchestrate experiences. Our story is one of restless pursuit for the perfect crumb.
                    </p>
                </div>
            </section>

            {/* Narrative Section */}
            <section className="py-40 px-6 lg:px-20 bg-brand-primary">
                <div className="max-w-[1600px] mx-auto grid lg:grid-cols-2 gap-32 items-center">
                    <div className="space-y-16">
                        <h3 className="text-xs uppercase tracking-[0.5em] text-brand-accent font-black">Since 2015</h3>
                        <div className="space-y-8">
                            <p className="text-4xl md:text-6xl font-display leading-tight text-brand-heading">
                                A sanctuary for the <span className="italic text-brand-accent">Discerning Palate</span>
                            </p>
                            <p className="text-brand-body text-lg font-light leading-loose opacity-80">
                                Our journey began in a modest family kitchen in Malir Cantonment, where the smell of sourdough and tempered chocolate filled the air long before the sun rose. Sana Bakers was born from a desire to bridge the gap between traditional French patisserie and local heritage.
                            </p>
                            <p className="text-brand-body text-lg font-light leading-loose opacity-80">
                                Today, our atelier is a symphony of state-of-the-art technology and time-honored manual skill. We believe that quality is not a destination, but a persistent obsession that defines every single creation that leaves our boutique.
                            </p>
                        </div>
                        <div className="flex gap-20 border-t border-brand-heading/10 pt-16">
                            <div>
                                <span className="text-6xl font-display text-brand-heading block">01</span>
                                <span className="text-[10px] uppercase tracking-[0.4em] text-brand-accent font-bold">Ingredients</span>
                            </div>
                            <div>
                                <span className="text-6xl font-display text-brand-heading block">02</span>
                                <span className="text-[10px] uppercase tracking-[0.4em] text-brand-accent font-bold">Craft</span>
                            </div>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-8 relative">
                        <div className="space-y-8 translate-y-24">
                            <img src={storyImages[1] + "&w=800"} className="w-full aspect-square object-cover shadow-2xl rounded-3xl" alt="Story 1" />
                            <img src={storyImages[2] + "&w=800"} className="w-full aspect-[3/4] object-cover shadow-2xl rounded-3xl" alt="Story 2" />
                        </div>
                        <div className="space-y-8">
                            <img src={storyImages[3] + "&w=800"} className="w-full aspect-[3/4] object-cover shadow-2xl rounded-3xl" alt="Story 3" />
                            <img src={storyImages[4] + "&w=800"} className="w-full aspect-square object-cover shadow-2xl rounded-3xl" alt="Story 4" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Massive Media Grid (The Density Requirement) */}
            <section className="py-40 bg-white/30 shadow-inner">
                <div className="max-w-[1600px] mx-auto px-6 lg:px-20">
                    <div className="text-center space-y-4 mb-32">
                        <h3 className="text-xs uppercase tracking-[0.6em] text-brand-accent">The Atelier Life</h3>
                        <h4 className="text-5xl md:text-8xl font-display italic text-brand-heading">In Constant Motion</h4>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                        {storyImages.map((img, i) => (
                            <div key={i} className={`group overflow-hidden relative shadow-sm border border-brand-heading/10 rounded-2xl ${i % 7 === 0 ? 'lg:col-span-2 lg:row-span-2' : ''}`}>
                                <div className="absolute inset-0 bg-brand-heading/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-10" />
                                <img
                                    src={`${img}&w=1000`}
                                    alt={`Process ${i}`}
                                    className="w-full h-full object-cover transition-all duration-[2s] group-hover:scale-110"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
