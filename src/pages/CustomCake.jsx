import React from 'react';

const CustomCake = () => {
    const stableIds = [
        "1578985545062-69928b1d9587", // Cake
        "1555507036-ab1f4038808a", // Bakery
        "1488477181946-6428a0291777"  // Pastry
    ];

    const referenceImages = Array.from({ length: 20 }, (_, i) =>
        `https://images.unsplash.com/photo-${stableIds[i % 3]}?auto=format&fit=crop&w=800&q=60`
    );

    return (
        <div className="pt-40 bg-brand-primary text-brand-heading font-sans">
            <section className="pb-32 px-6 lg:px-20 text-brand-heading">
                <div className="max-w-[1600px] mx-auto grid lg:grid-cols-2 gap-32 items-center">
                    <div className="space-y-12">
                        <h2 className="text-xs uppercase tracking-[0.5em] text-brand-accent font-bold">Bespoke Orders</h2>
                        <h1 className="text-6xl md:text-9xl font-display leading-[0.8] text-brand-heading italic">Create Your <br /> <span className="not-italic text-brand-accent">Legacy</span></h1>
                        <p className="max-w-xl text-brand-body text-xl font-light leading-relaxed tracking-wide pt-12 opacity-60">
                            Our master designers transform your wildest imaginations into edible epic centers. From architectural wedding tiers to whimsical birthday themes.
                        </p>
                    </div>
                    <div className="grid grid-cols-2 gap-8">
                        {referenceImages.slice(0, 4).map((img, i) => (
                            <img key={i} src={`${img}&w=800`} className={`w-full aspect-square object-cover shadow-2xl rounded-3xl border border-brand-heading/5 ${i % 2 !== 0 ? 'translate-y-12' : ''}`} alt={`Reference ${i}`} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Form Section */}
            <section className="py-40 bg-white/30 px-6 lg:px-20 text-brand-heading shadow-inner">
                <div className="max-w-[1600px] mx-auto grid lg:grid-cols-3 gap-32">
                    <div className="lg:col-span-2 space-y-24">
                        <div className="space-y-12">
                            <h3 className="text-3xl font-display text-brand-heading italic border-b border-brand-heading/10 pb-8">01. The Occasion</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
                                <div className="space-y-3">
                                    <label className="text-[10px] uppercase tracking-[0.4em] text-brand-heading/30 font-bold">Event Date</label>
                                    <input type="date" className="w-full bg-transparent border-b border-brand-heading/20 py-4 outline-none focus:border-brand-accent transition-colors cursor-pointer text-brand-heading placeholder:text-brand-heading/20" />
                                </div>
                                <div className="space-y-3">
                                    <label className="text-[10px] uppercase tracking-[0.4em] text-brand-heading/30 font-bold">Delivery Time</label>
                                    <select className="w-full bg-transparent border-b border-brand-heading/20 py-4 outline-none focus:border-brand-accent transition-colors cursor-pointer text-brand-heading">
                                        <option>Morning (10AM - 1PM)</option>
                                        <option>Afternoon (2PM - 5PM)</option>
                                        <option>Evening (6PM - 9PM)</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-12">
                            <h3 className="text-3xl font-display text-brand-heading italic border-b border-brand-heading/10 pb-8">02. Design Archive</h3>
                            <div className="space-y-8">
                                <p className="text-xs uppercase tracking-widest text-brand-heading/40 leading-loose italic">Describe the aesthetic, color story, and textures you envision. Or upload your moodboard.</p>
                                <textarea
                                    placeholder="Envisioned details..."
                                    className="w-full bg-white/50 border border-brand-heading/5 p-12 focus:border-brand-accent outline-none text-xl font-display min-h-[300px] transition-all text-brand-heading placeholder:text-brand-heading/20 shadow-sm rounded-3xl"
                                />
                                <div className="border border-dashed border-brand-heading/20 p-20 text-center space-y-6 hover:bg-white transition-all cursor-pointer group rounded-3xl">
                                    <span className="material-symbols-outlined text-4xl text-brand-heading/20 group-hover:text-brand-accent transition-colors">cloud_upload</span>
                                    <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-heading/40 group-hover:text-brand-heading transition-colors">Transfer visual assets</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-1">
                        <div className="sticky top-40 space-y-12">
                            <div className="bg-brand-heading p-16 text-brand-primary space-y-10 shadow-2xl relative overflow-hidden rounded-[2.5rem]">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-accent/20 blur-[60px] rounded-full" />
                                <h4 className="text-[10px] uppercase tracking-[0.5em] text-brand-primary/60 font-bold">Atelier Status</h4>
                                <ul className="space-y-6 text-xs font-light tracking-widest uppercase opacity-80">
                                    <li className="flex justify-between border-b border-white/5 pb-4"><span>Consultation</span><span className="text-brand-accent">Available</span></li>
                                    <li className="flex justify-between border-b border-white/5 pb-4"><span>Turnaround</span><span>48-72 Hours</span></li>
                                    <li className="flex justify-between border-b border-white/5 pb-4"><span>Atelier</span><span>Malir Cantt</span></li>
                                </ul>
                                <button className="glaido-button w-full h-16 rounded-2xl">
                                    <span className="material-symbols-outlined text-xl">chat</span>
                                    Consult via WhatsApp
                                </button>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                {referenceImages.slice(4, 10).map((img, i) => (
                                    <img key={i} src={`${img}&w=400`} className="w-full aspect-square object-cover rounded-2xl shadow-sm opacity-80 hover:opacity-100 transition-all border border-brand-heading/10" alt="Mini Ref" />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Image density filler */}
            <section className="py-20 flex gap-4 overflow-x-auto no-scrollbar bg-brand-primary shadow-inner">
                {referenceImages.map((img, i) => (
                    <div key={i} className="min-w-[400px] aspect-[4/5] shadow-sm rounded-3xl overflow-hidden mx-2">
                        <img src={`${img}&w=800`} className="w-full h-full object-cover" alt="Carousel" />
                    </div>
                ))}
            </section>
        </div>
    );
};

export default CustomCake;
