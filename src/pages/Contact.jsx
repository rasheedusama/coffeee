import React from 'react';

const Contact = () => {
    const stableIds = [
        "1578985545062-69928b1d9587", "1555507036-ab1f4038808a", "1488477181946-6428a0291777",
        "1563729784474-d77dbb933a9e", "1587314168485-3236d6710814", "1481391409151-4cb34840b336",
        "1558961314-87a41434313f", "1509440159596-0249088772ff", "1585478259715-876acc5be8eb",
        "1535141192574-5d4897c12636", "1511018556340-d16986a1c194", "1551024601-bec78aea704b"
    ];

    const contactImages = Array.from({ length: 20 }, (_, i) =>
        `https://images.unsplash.com/photo-${stableIds[i % stableIds.length]}?auto=format&fit=crop&w=800&q=60`
    );

    return (
        <div className="pt-40 bg-brand-primary text-brand-heading font-sans">
            <section className="pb-32 px-6 lg:px-20 text-brand-heading">
                <div className="max-w-[1600px] mx-auto grid lg:grid-cols-2 gap-32 items-end">
                    <div className="space-y-12">
                        <h2 className="text-xs uppercase tracking-[0.5em] text-brand-accent font-bold">Connections</h2>
                        <h1 className="text-6xl md:text-9xl font-display leading-[0.8] text-brand-heading italic">Contact <br /> <span className="not-italic text-brand-accent">Artisan</span></h1>
                        <p className="max-w-xl text-brand-body text-xl font-light leading-relaxed tracking-wide pt-12 opacity-60">
                            Whether it's a grand gala or a quiet afternoon desire, we are here to assist with grace. Reach out to our Malir atelier.
                        </p>
                    </div>
                    <div className="flex gap-4">
                        <img src={contactImages[0] + "&w=800"} className="flex-1 aspect-[3/4] object-cover shadow-2xl border border-brand-heading/5 rounded-3xl" alt="Contact 1" />
                        <img src={contactImages[1] + "&w=800"} className="flex-1 aspect-[3/4] object-cover shadow-2xl translate-y-20 border border-brand-heading/5 rounded-3xl" alt="Contact 2" />
                    </div>
                </div>
            </section>

            <section className="py-40 px-6 lg:px-20 bg-white/20 text-brand-heading shadow-inner">
                <div className="max-w-[1600px] mx-auto grid lg:grid-cols-3 gap-24">
                    {/* Info */}
                    <div className="space-y-20">
                        <div className="space-y-6">
                            <h3 className="text-[10px] uppercase tracking-[0.4em] font-black text-brand-accent">The Atelier</h3>
                            <p className="text-2xl font-display text-brand-heading leading-loose">
                                Shop #14, Main Road,<br />
                                Malir Cantonment,<br />
                                Karachi, Pakistan
                            </p>
                        </div>
                        <div className="space-y-6">
                            <h3 className="text-[10px] uppercase tracking-[0.4em] font-black text-brand-accent">Dialogue</h3>
                            <div className="space-y-4 text-xs tracking-[0.2em] font-bold text-brand-heading italic underline uppercase">
                                <p className="+92 312 3456789">+92 312 3456789</p>
                                <p className="hello@sanabakers.com">hello@sanabakers.com</p>
                                <div className="flex items-center gap-3 text-brand-accent cursor-pointer group hover:text-brand-heading transition-colors mt-8 not-italic">
                                    <span className="material-symbols-outlined">chat</span>
                                    <p className="border-b border-brand-accent/30 group-hover:border-brand-heading">Live WhatsApp Concierge</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="lg:col-span-2 bg-brand-primary/50 p-16 lg:p-32 space-y-16 shadow-2xl border border-brand-heading/5 rounded-[2.5rem] backdrop-blur-sm">
                        <h4 className="text-5xl font-display italic text-brand-heading">Inquiry Form</h4>
                        <form className="space-y-12">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                                <div className="space-y-3">
                                    <label className="text-[10px] uppercase tracking-[0.5em] text-brand-heading/30 font-bold">First Name</label>
                                    <input type="text" className="w-full bg-transparent border-b border-brand-heading/20 py-4 outline-none focus:border-brand-accent transition-colors placeholder:text-brand-heading/10" placeholder="e.g. Amaan" />
                                </div>
                                <div className="space-y-3">
                                    <label className="text-[10px] uppercase tracking-[0.5em] text-brand-heading/30 font-bold">Last Name</label>
                                    <input type="text" className="w-full bg-transparent border-b border-brand-heading/20 py-4 outline-none focus:border-brand-accent transition-colors placeholder:text-brand-heading/10" placeholder="Khan" />
                                </div>
                            </div>
                            <div className="space-y-3">
                                <label className="text-[10px] uppercase tracking-[0.5em] text-brand-heading/30 font-bold">Email</label>
                                <input type="email" className="w-full bg-transparent border-b border-brand-heading/20 py-4 outline-none focus:border-brand-accent transition-colors placeholder:text-brand-heading/10" placeholder="ayaan@example.com" />
                            </div>
                            <div className="space-y-3">
                                <label className="text-[10px] uppercase tracking-[0.5em] text-brand-heading/30 font-bold">Message</label>
                                <textarea className="w-full bg-transparent border-b border-brand-heading/20 py-4 outline-none focus:border-brand-accent transition-colors min-h-[120px] placeholder:text-brand-heading/10" placeholder="How can we inspire your celebration?" />
                            </div>
                            <button className="glaido-button w-full h-20 shadow-xl">Dispatch Inquiry</button>
                        </form>
                    </div>
                </div>
            </section>

            {/* Map density placeholder */}
            <section className="grid grid-cols-2 md:grid-cols-5 h-[600px] overflow-hidden">
                {contactImages.map((img, i) => (
                    <img key={i} src={`${img}&w=800`} className="w-full h-full object-cover grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-700" alt="Contact Grid" />
                ))}
            </section>
        </div>
    );
};

export default Contact;
