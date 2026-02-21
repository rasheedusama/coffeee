import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const Checkout = () => {
    const { cart, cartTotal, clearCart } = useCart();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        address: '',
        deliveryDate: '',
        deliveryTime: 'Morning (10AM - 1PM)',
        notes: ''
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);

        const phoneNumber = "923123456789"; // Your WhatsApp Number

        let itemList = cart.map(item => `• ${item.name} (x${item.quantity})`).join('%0A');
        let message = `Hello Sana Bakers, I want to order:%0A%0A${itemList}%0A%0A*Total:* PKR ${cartTotal.toLocaleString()}%0A*My Name:* ${formData.name}%0A*WhatsApp:* ${formData.phone}%0A*Address:* ${formData.address}%0A*Preferred Date:* ${formData.deliveryDate}%0A*Preferred Time:* ${formData.deliveryTime}%0A`;

        if (formData.notes) message += `*Special Instructions:* ${formData.notes}`;

        const link = `https://wa.me/${phoneNumber}?text=${message}`;

        setTimeout(() => {
            window.open(link, '_blank');
            setLoading(false);
            clearCart();
            navigate('/confirmation');
        }, 2000);
    };

    if (cart.length === 0) {
        return (
            <div className="pt-60 pb-40 px-6 text-center space-y-12 bg-brand-aqua min-h-screen font-sans">
                <h1 className="text-7xl font-display italic text-brand-heading/10">Eternal Void</h1>
                <p className="text-xs uppercase tracking-[0.5em] text-brand-heading/40 font-bold">Your selection bag is currently empty.</p>
                <div className="pt-10">
                    <button onClick={() => navigate('/shop')} className="glaido-button mx-auto bg-brand-rose text-white">Return to Boutique</button>
                </div>
            </div>
        );
    }

    return (
        <div className="pt-40 bg-brand-primary min-h-screen text-brand-heading font-sans">
            <section className="pb-32 px-6 lg:px-20 text-center space-y-8">
                <h2 className="text-xs uppercase tracking-[0.6em] text-brand-accent font-black">Secure Checkout</h2>
                <h1 className="text-6xl md:text-9xl font-display italic text-brand-heading leading-[0.8]">Finalize <br /> <span className="not-italic text-brand-accent">Selection</span></h1>
            </section>

            <section className="pb-40 px-6 lg:px-20">
                <form onSubmit={handleSubmit} className="max-w-[1600px] mx-auto grid lg:grid-cols-2 gap-32">
                    {/* Form */}
                    <div className="space-y-24 bg-white/40 p-12 lg:p-24 shadow-sm text-brand-heading border border-brand-heading/5 rounded-3xl backdrop-blur-sm">
                        <h3 className="text-4xl font-display text-brand-heading italic border-b border-brand-heading/10 pb-8">Personal Particulars</h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
                            <div className="space-y-3">
                                <label className="text-[10px] uppercase tracking-[0.4em] text-brand-heading/30 font-bold">Full Name</label>
                                <input required name="name" value={formData.name} onChange={handleInputChange} type="text" className="w-full bg-transparent border-b border-brand-heading/20 py-4 outline-none focus:border-brand-accent transition-colors font-display text-2xl placeholder:text-brand-heading/10" placeholder="Amaan Khan" />
                            </div>
                            <div className="space-y-3">
                                <label className="text-[10px] uppercase tracking-[0.4em] text-brand-heading/30 font-bold">WhatsApp Number</label>
                                <input required name="phone" value={formData.phone} onChange={handleInputChange} type="tel" className="w-full bg-transparent border-b border-brand-heading/20 py-4 outline-none focus:border-brand-accent transition-colors font-display text-2xl placeholder:text-brand-heading/10" placeholder="0312-XXXXXXX" />
                            </div>
                            <div className="space-y-3 md:col-span-2">
                                <label className="text-[10px] uppercase tracking-[0.4em] text-brand-heading/30 font-bold">Full Address (Karachi)</label>
                                <input required name="address" value={formData.address} onChange={handleInputChange} type="text" className="w-full bg-transparent border-b border-brand-heading/20 py-4 outline-none focus:border-brand-accent transition-colors font-display text-2xl placeholder:text-brand-heading/10" placeholder="House #, Block, Area..." />
                            </div>
                            <div className="space-y-3">
                                <label className="text-[10px] uppercase tracking-[0.4em] text-brand-heading/30 font-bold">Preferred Date</label>
                                <input required name="deliveryDate" value={formData.deliveryDate} onChange={handleInputChange} type="date" className="w-full bg-transparent border-b border-brand-heading/20 py-4 outline-none focus:border-brand-accent transition-colors font-display text-lg cursor-pointer text-brand-heading" />
                            </div>
                            <div className="space-y-3">
                                <label className="text-[10px] uppercase tracking-[0.4em] text-brand-heading/30 font-bold">Preferred Time Slot</label>
                                <select name="deliveryTime" value={formData.deliveryTime} onChange={handleInputChange} className="w-full bg-transparent border-b border-brand-heading/20 py-4 outline-none focus:border-brand-accent transition-colors font-display text-lg cursor-pointer text-brand-heading">
                                    <option>Morning (10AM - 1PM)</option>
                                    <option>Afternoon (2PM - 5PM)</option>
                                    <option>Evening (6PM - 9PM)</option>
                                </select>
                            </div>
                            <div className="space-y-3 md:col-span-2">
                                <label className="text-[10px] uppercase tracking-[0.4em] text-brand-heading/30 font-bold">Special Notes</label>
                                <textarea name="notes" value={formData.notes} onChange={handleInputChange} className="w-full bg-white/50 border border-brand-heading/5 p-8 outline-none focus:border-brand-accent transition-colors font-display text-lg min-h-[150px] placeholder:text-brand-heading/10 rounded-2xl" placeholder="Allergies, inscriptions, or color preferences..." />
                            </div>
                        </div>
                    </div>

                    {/* Summary */}
                    <div className="space-y-12">
                        <div className="bg-brand-heading p-12 lg:p-24 text-brand-primary space-y-12 shadow-2xl relative overflow-hidden rounded-3xl">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/10 blur-[120px] -z-10 rounded-full" />
                            <h4 className="text-xs uppercase tracking-[0.5em] text-brand-primary/60 font-black border-b border-white/10 pb-8">The Manifest</h4>

                            <div className="space-y-8 max-h-[400px] overflow-y-auto no-scrollbar pr-4">
                                {cart.map(item => (
                                    <div key={item.id} className="flex justify-between items-center group border-b border-white/5 pb-4">
                                        <div className="space-y-2">
                                            <p className="text-3xl font-display italic leading-none">{item.name}</p>
                                            <p className="text-[9px] uppercase tracking-widest text-brand-primary/40">Unit Count: {item.quantity}</p>
                                        </div>
                                        <p className="text-2xl font-display text-brand-primary/60">PKR {(parseInt(item.price.replace(/,/g, '')) * item.quantity).toLocaleString()}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="space-y-6 pt-12">
                                <div className="flex justify-between text-[10px] uppercase tracking-[0.5em] text-brand-primary/40 font-bold">
                                    <span>Subtotal Value</span>
                                    <span>PKR {cartTotal.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-[10px] uppercase tracking-[0.5em] text-brand-primary/40 font-bold">
                                    <span>Delivery</span>
                                    <span>Concierge Calculated</span>
                                </div>
                                <div className="flex justify-between items-end pt-12 border-t border-white/10">
                                    <span className="text-[10px] uppercase tracking-[0.5em] font-black text-brand-accent">Grand Total</span>
                                    <span className="text-6xl font-display text-brand-primary">PKR {cartTotal.toLocaleString()}</span>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="glaido-button w-full h-24"
                            >
                                {loading ? (
                                    <span className="animate-pulse tracking-[0.8em]">Dispatching...</span>
                                ) : (
                                    <div className="flex items-center gap-4">
                                        <span>Secure Order via WhatsApp</span>
                                        <span className="material-symbols-outlined text-xl transition-transform duration-500 group-hover:rotate-[360deg]">trending_flat</span>
                                    </div>
                                )}
                            </button>
                        </div>

                        {/* Density fill images */}
                        <div className="grid grid-cols-2 gap-8 opacity-100">
                            <img src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=600" className="w-full aspect-square object-cover shadow-sm grayscale hover:grayscale-0 transition-all duration-1000 rounded-3xl" alt="Fill 1" />
                            <img src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=600" className="w-full aspect-square object-cover shadow-sm grayscale hover:grayscale-0 transition-all duration-1000 rounded-3xl" alt="Fill 2" />
                        </div>
                    </div>
                </form>
            </section>
        </div>
    );
};

export default Checkout;
