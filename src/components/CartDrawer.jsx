import React from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const CartDrawer = () => {
    const { cart, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, cartTotal } = useCart();
    const navigate = useNavigate();

    if (!isCartOpen) return null;

    return (
        <div className="fixed inset-0 z-[200] overflow-hidden">
            <div
                className="absolute inset-0 bg-brand-heading/40 backdrop-blur-md transition-opacity"
                onClick={() => setIsCartOpen(false)}
            />

            <div className="absolute inset-y-0 right-0 max-w-full flex">
                <div className="w-screen max-w-xl transform transition-transform duration-[800ms] cubic-bezier(0.16, 1, 0.3, 1)">
                    <div className="h-full flex flex-col bg-brand-primary shadow-2xl text-brand-heading">
                        {/* Header */}
                        <div className="px-12 py-12 flex items-center justify-between border-b border-brand-heading/5">
                            <div className="space-y-2">
                                <h2 className="text-4xl font-display italic text-brand-heading leading-none">Your Selection</h2>
                                <span className="text-[10px] uppercase tracking-[0.5em] text-brand-accent font-bold">Bespoke Boutique</span>
                            </div>
                            <button
                                onClick={() => setIsCartOpen(false)}
                                className="size-16 flex items-center justify-center border border-brand-heading/10 hover:bg-brand-accent hover:text-brand-primary transition-all duration-500 rounded-full text-brand-heading"
                            >
                                <span className="material-symbols-outlined font-light">close</span>
                            </button>
                        </div>

                        {/* List */}
                        <div className="flex-1 overflow-y-auto px-12 py-12 space-y-12 no-scrollbar">
                            {cart.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-center space-y-8 opacity-20 translate-y-[-10%]">
                                    <span className="material-symbols-outlined text-9xl font-thin text-brand-heading">bakery_dining</span>
                                    <p className="text-[10px] uppercase tracking-[0.6em] font-black text-brand-heading">The bag is currently empty</p>
                                </div>
                            ) : (
                                cart.map((item) => (
                                    <div key={item.id} className="flex gap-10 group items-center bg-white/40 p-6 rounded-3xl border border-brand-heading/5 transition-all hover:bg-white/60">
                                        <div className="size-32 bg-brand-primary overflow-hidden flex-shrink-0 rounded-2xl shadow-sm">
                                            <img src={`${item.image}&w=400`} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2s]" />
                                        </div>
                                        <div className="flex-1 space-y-4">
                                            <div className="flex justify-between items-start">
                                                <div className="space-y-1">
                                                    <h4 className="text-2xl font-display text-brand-heading">{item.name}</h4>
                                                    <span className="text-[9px] uppercase tracking-[0.4em] text-brand-accent font-black">{item.category}</span>
                                                </div>
                                                <button
                                                    onClick={() => removeFromCart(item.id)}
                                                    className="text-brand-heading/20 hover:text-brand-accent transition-colors"
                                                >
                                                    <span className="material-symbols-outlined text-xl">delete</span>
                                                </button>
                                            </div>

                                            <div className="flex justify-between items-center">
                                                <div className="flex items-center border border-brand-heading/10 rounded-full overflow-hidden bg-brand-primary/50 backdrop-blur-sm">
                                                    <button
                                                        onClick={() => updateQuantity(item.id, -1)}
                                                        className="size-10 flex items-center justify-center hover:bg-brand-accent hover:text-brand-primary transition-all"
                                                    >
                                                        <span className="material-symbols-outlined text-sm">remove</span>
                                                    </button>
                                                    <span className="w-10 text-center text-xs font-bold font-sans text-brand-heading">{item.quantity}</span>
                                                    <button
                                                        onClick={() => updateQuantity(item.id, 1)}
                                                        className="size-10 flex items-center justify-center hover:bg-brand-accent hover:text-brand-primary transition-all"
                                                    >
                                                        <span className="material-symbols-outlined text-sm">add</span>
                                                    </button>
                                                </div>
                                                <p className="text-xl font-display italic text-brand-heading">PKR {item.price}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        {/* Footer */}
                        {cart.length > 0 && (
                            <div className="p-12 space-y-12 pb-20 border-t border-brand-heading/5 bg-white/20 backdrop-blur-sm rounded-t-[3rem]">
                                <div className="flex justify-between items-end">
                                    <span className="text-[10px] uppercase tracking-[0.6em] font-black text-brand-heading/30">Total Value</span>
                                    <div className="text-right space-y-1">
                                        <span className="text-5xl font-display text-brand-heading leading-none">PKR {cartTotal.toLocaleString()}</span>
                                        <p className="text-[9px] uppercase tracking-widest text-brand-heading/20 font-bold">Excluding Selection Fee</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => {
                                        setIsCartOpen(false);
                                        navigate('/checkout');
                                    }}
                                    className="glaido-button w-full h-24 group"
                                >
                                    Confirm & Finalize
                                    <span className="material-symbols-outlined text-lg transition-transform duration-500 group-hover:rotate-[360deg]">shopping_bag</span>
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CartDrawer;
