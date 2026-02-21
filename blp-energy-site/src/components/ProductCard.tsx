import React from 'react';

interface ProductCardProps {
    title: string;
    description: string;
    price: number;
    imageUrl: string;
}

const ProductCard: React.FC<ProductCardProps> = ({ title, description, price, imageUrl }) => {
    return (
        <div className="product-card">
            <img src={imageUrl} alt={title} className="product-image" />
            <h3 className="product-title">{title}</h3>
            <p className="product-description">{description}</p>
            <p className="product-price">${price.toFixed(2)}</p>
            <button className="add-to-cart-button">Add to Cart</button>
        </div>
    );
};

export default ProductCard;