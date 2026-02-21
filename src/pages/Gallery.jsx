import React from 'react';

const Gallery = () => {
    const stableIds = [
        "1578985545062-69928b1d9587", "1555507036-ab1f4038808a", "1488477181946-6428a0291777",
        "1563729784474-d77dbb933a9e", "1587314168485-3236d6710814", "1481391409151-4cb34840b336",
        "1558961314-87a41434313f", "1509440159596-0249088772ff", "1585478259715-876acc5be8eb",
        "1535141192574-5d4897c12636", "1511018556340-d16986a1c194", "1551024601-bec78aea704b"
    ];

    const galleryImages = Array.from({ length: 32 }, (_, i) =>
        `https://images.unsplash.com/photo-${stableIds[i % stableIds.length]}?auto=format&fit=crop&w=800&q=60`
    );

    return (
        <div className="pt-40 bg-brand-primary min-h-screen text-brand-heading font-sans">
            <section className="pb-32 px-6 lg:px-20 text-center space-y-8">
                <h2 className="text-xs uppercase tracking-[0.5em] text-brand-accent font-bold">Visual Portfolio</h2>
                <h1 className="text-6xl md:text-9xl font-display italic text-brand-heading leading-[0.8]">The <br /> <span className="not-italic text-brand-accent">Gallery</span></h1>
            </section>

            {/* Extreme Density Masonry Grid */}
            <section className="pb-40 px-6 lg:px-20 text-brand-heading">
                <div className="max-w-[1600px] mx-auto columns-1 md:columns-2 lg:columns-4 gap-8 space-y-8">
                    {galleryImages.map((img, i) => (
                        <div key={i} className="relative group overflow-hidden break-inside-avoid shadow-2xl border border-brand-heading/5 rounded-3xl">
                            <div className="absolute inset-0 bg-brand-heading/40 opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-10 flex items-center justify-center p-8">
                                <div className="text-center translate-y-4 group-hover:translate-y-0 transition-transform duration-700">
                                    <span className="text-[8px] uppercase tracking-widest text-brand-primary/50 block mb-2">Signature Series</span>
                                    <h4 className="text-brand-primary text-xl font-display italic">Eternal Creation {i + 1}</h4>
                                </div>
                            </div>
                            <img
                                src={`${img}&w=800`}
                                alt={`Gallery ${i}`}
                                className="w-full h-auto object-cover transition-transform duration-[2s] group-hover:scale-110"
                            />
                        </div>
                    ))}
                </div>
            </section>

            {/* Call to Action Grid */}
            <section className="py-40 bg-white/20 text-brand-heading shadow-inner">
                <div className="max-w-[1200px] mx-auto px-6 text-center space-y-12">
                    <h3 className="text-5xl md:text-8xl font-display italic">Impeccable. <br /> <span className="text-brand-accent not-italic">Personalized.</span></h3>
                    <p className="text-brand-body text-xl font-light max-w-2xl mx-auto leading-loose opacity-70">
                        Every celebration deserves a masterpiece. Allow us to create yours.
                    </p>
                    <div className="pt-12">
                        <button className="glaido-button mx-auto uppercase">Start a Commission</button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Gallery;
