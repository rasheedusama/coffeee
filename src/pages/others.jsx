import React from 'react';

const placeholder = (title) => () => (
    <div className="max-w-7xl mx-auto px-4 py-20">
        <h1 className="text-4xl font-bold">{title}</h1>
    </div>
);

export const CakeDetail = placeholder("Cake Detail");
export const CustomCake = placeholder("Custom Cake");
export const Gallery = placeholder("Gallery");
export const Checkout = placeholder("Checkout");
export const Confirmation = placeholder("Confirmation");
export const Contact = placeholder("Contact");
