import React from 'react';

const ProductDetail: React.FC = () => {
    // Sample product data, replace with actual data fetching logic
    const product = {
        id: 1,
        name: 'High-Efficiency Inverter',
        description: 'This inverter provides high efficiency and reliability for your energy needs.',
        specifications: {
            power: '3000W',
            voltage: '48V',
            warranty: '5 years',
        },
    };

    return (
        <div className="product-detail">
            <h1>{product.name}</h1>
            <p>{product.description}</p>
            <h2>Specifications</h2>
            <ul>
                <li>Power: {product.specifications.power}</li>
                <li>Voltage: {product.specifications.voltage}</li>
                <li>Warranty: {product.specifications.warranty}</li>
            </ul>
        </div>
    );
};

export default ProductDetail;