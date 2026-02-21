import React from 'react';
import { useCart } from '../context/CartContext';

const Shop = () => {
    const { addToCart } = useCart();
    const products = [
        // Cakes
        { id: 1, name: "Noir Luxe Midnight", category: "Cakes", price: "4,500", image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587" },
        { id: 2, name: "Rosé Velvet Silk", category: "Cakes", price: "4,200", image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e" },
        { id: 3, name: "Belgian Noir", category: "Cakes", price: "5,500", image: "https://images.unsplash.com/photo-1606313564000-030612803b96" },
        { id: 4, name: "Vanilla Bean Dream", category: "Cakes", price: "3,800", image: "https://images.unsplash.com/photo-1535141192574-5d4897c12636" },
        { id: 5, name: "Pistachio Opera", category: "Cakes", price: "4,900", image: "https://images.unsplash.com/photo-1551024601-bec78aea704b" },
        { id: 6, name: "Honey Medovik", category: "Cakes", price: "3,600", image: "https://images.unsplash.com/photo-1557925923-33b27f891f88" },
        { id: 7, name: "Tiramisu Luxe", category: "Cakes", price: "4,300", image: "https://images.unsplash.com/photo-1571115177098-24ec42ed2bb4" },

        // Pastries
        { id: 8, name: "Sicilian Cannoli", category: "Pastries", price: "850", image: "https://images.unsplash.com/photo-1519676867240-f03562e64548" },
        { id: 9, name: "Almond Croissant", category: "Pastries", price: "650", image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a" },
        { id: 10, name: "Lemon Meringue", category: "Pastries", price: "950", image: "https://images.unsplash.com/photo-1517433670267-08bbd4be890f" },
        { id: 11, name: "Hazelnut Praline", category: "Pastries", price: "1,200", image: "https://images.unsplash.com/photo-1464305795204-6f5bdf7ad93d" },
        { id: 12, name: "Pain au Chocolat", category: "Pastries", price: "720", image: "https://images.unsplash.com/photo-1530610476181-d83430b64dcd" },
        { id: 13, name: "Peach Galette", category: "Pastries", price: "1,400", image: "https://images.unsplash.com/photo-1511018556340-d16986a1c194" },
        { id: 14, name: "Apple Tatin", category: "Pastries", price: "1,100", image: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13" },

        // Savories
        { id: 15, name: "Spicy Chicken Puff", category: "Savories", price: "450", image: "https://images.unsplash.com/photo-1623653387945-2fd25214f8fc" },
        { id: 16, name: "Beef Wellington Pie", category: "Savories", price: "1,200", image: "https://images.unsplash.com/photo-1579631542720-3a87824fff8a" },
        { id: 17, name: "Spinach & Feta Croissant", category: "Savories", price: "550", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff" },
        { id: 18, name: "Cheese Straws", category: "Savories", price: "350", image: "https://images.unsplash.com/photo-1585478259715-876acc5be8eb" },
        { id: 19, name: "Smoked Salmon Quiche", category: "Savories", price: "1,800", image: "https://images.unsplash.com/photo-1543324581-356a31c61858" },
        { id: 20, name: "Mushroom Melange", category: "Savories", price: "950", image: "https://images.unsplash.com/photo-1608198093002-ad4e005484ec" },
    ];

    return (
        <div className="pt-40 bg-brand-primary min-h-screen text-brand-heading font-sans">
            {/* Hero Header */}
            <section className="pb-32 px-6 lg:px-20 text-brand-heading">
                <div className="max-w-[1600px] mx-auto space-y-8">
                    <h2 className="text-xs uppercase tracking-[0.5em] text-brand-accent font-bold">The Catalogue</h2>
                    <h1 className="text-6xl md:text-9xl font-display italic text-brand-heading leading-[0.8]">The Bakery <br /> <span className="not-italic text-brand-accent">Shop</span></h1>
                    <p className="max-w-2xl text-brand-body text-xl font-light leading-relaxed tracking-wide pt-12 opacity-60">
                        Explore our curated selection of artisanal delicacies. Each item is crafted daily at our Malir atelier using the world's finest ingredients.
                    </p>
                </div>
            </section>

            {/* Categories Bar */}
            <section className="sticky top-[80px] z-40 bg-brand-primary/80 backdrop-blur-xl border-y border-brand-heading/5 mb-32 shadow-sm">
                <div className="max-w-[1600px] mx-auto px-6 lg:px-20 h-20 flex items-center justify-between gap-12">
                    <div className="flex gap-16 h-full items-center overflow-x-auto no-scrollbar">
                        {['All Creations', 'Cakes', 'Pastries', 'Savories'].map((cat, i) => (
                            <button key={i} className={`group relative h-full text-[10px] uppercase tracking-[0.4em] font-bold transition-all ${i === 0 ? 'text-brand-heading' : 'text-brand-heading/30 hover:text-brand-heading'}`}>
                                {cat}
                                {i === 0 && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-accent transform scale-x-100 transition-transform" />}
                                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-accent transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                            </button>
                        ))}
                    </div>
                    <div className="hidden md:flex items-center gap-8">
                        <span className="text-[10px] uppercase tracking-[0.3em] text-brand-heading/20 font-bold">Sort By</span>
                        <div className="h-4 w-[1px] bg-brand-heading/10" />
                        <select className="bg-transparent border-none text-[10px] uppercase tracking-[0.4em] font-black focus:ring-0 cursor-pointer text-brand-accent">
                            <option>Refinement</option>
                            <option>Price Ascending</option>
                            <option>Price Descending</option>
                        </select>
                    </div>
                </div>
            </section>

            {/* Product Grid - Luxe Gallery Style */}
            <section className="pb-40 px-6 lg:px-20">
                <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-32">
                    {products.map((product) => (
                        <div key={product.id} className="group relative">
                            {/* Card Media */}
                            <div className="relative aspect-[4/5] overflow-hidden bg-brand-blush/10 cursor-pointer shadow-xl rounded-sm border border-brand-heading/5">
                                <div className="absolute inset-0 bg-brand-heading/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-10" />
                                <img
                                    src={`${product.image}?auto=format&fit=crop&q=80&w=800`}
                                    alt={product.name}
                                    className="w-full h-full object-cover transition-transform duration-[3s] group-hover:scale-105"
                                />
                                <div className="absolute top-6 left-6 z-20">
                                    <span className="bg-white/90 backdrop-blur-sm px-4 py-2 text-[8px] uppercase tracking-[0.4em] font-black text-brand-heading shadow-sm">
                                        {product.category}
                                    </span>
                                </div>
                            </div>

                            {/* Card Content - Overlapping Gallery Style */}
                            <div className="mt-[-40px] relative z-30 mx-8 bg-white p-10 shadow-lg group-hover:shadow-2xl transition-all duration-700 space-y-6">
                                <div className="flex justify-between items-start border-b border-brand-heading/5 pb-6">
                                    <h3 className="text-3xl font-display text-brand-heading leading-tight">{product.name}</h3>
                                    <span className="text-sm font-display italic text-brand-price whitespace-nowrap ml-4">PKR {product.price}</span>
                                </div>
                                <div className="pt-2">
                                    <button
                                        onClick={() => addToCart(product)}
                                        className="glaido-button w-full h-14 group/btn overflow-visible"
                                    >
                                        Add to Cart
                                        <span className="material-symbols-outlined text-lg transition-transform duration-500 group-hover/btn:rotate-[360deg]">shopping_cart</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Aesthetic Spacer with high-res image (Image density) */}
            <section className="h-[80vh] relative overflow-hidden">
                <img
                    src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=1920"
                    className="w-full h-full object-cover fixed top-0 left-0 -z-10"
                    alt="Parallax"
                />
                <div className="absolute inset-0 bg-brand-heading/30 flex items-center justify-center">
                    <h4 className="text-brand-footer-text text-6xl md:text-9xl font-display italic">Obsessive Quality</h4>
                </div>
            </section>
        </div>
    );
};

export default Shop;
