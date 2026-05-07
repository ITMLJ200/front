import React from 'react'
import './FarmPicks.css'

function FarmPicks() {
    const products = [
        { name: 'Garlic (Not peeled)', img: 'https://afrifarmersmarket.com/public/uploads/all/242.jpg', price: 'RWF4,000.00' },
        { name: 'Beef fillet', img: 'https://afrifarmersmarket.com/public/uploads/all/222.jpg', price: 'RWF12,000.00' },
        { name: 'Ground nuts Powder', img: 'https://afrifarmersmarket.com/public/uploads/all/269.jpg', price: 'RWF4,000.00' },
        { name: 'Jackfruit', img: 'https://afrifarmersmarket.com/public/uploads/all/179.jpg', price: 'RWF6,000.00' },
        { name: 'Cauliflower', img: 'https://afrifarmersmarket.com/public/uploads/all/291.jpg', price: 'RWF1,500.00' },
        { name: 'Red Apple', img: 'https://afrifarmersmarket.com/public/uploads/all/184.jpg', price: 'RWF2,000.00' }
    ]

    return (
        <section className="farm-picks">
            <h5>Grown with care, delivered fresh</h5>
            <h2>Farm Picks</h2>
            <div className="products-grid">
                {products.map((prod, index) => (
                    <div key={index} className="product-item">
                        <img src={prod.img} alt={prod.name} />
                        <div className="product-icons">
                            <a href="#"><i className="fas fa-heart"></i></a>
                            <a href="#"><i className="fas fa-eye"></i></a>
                        </div>
                        <a href="#" className="add-to-cart"><i className="fas fa-cart-plus"></i> Add to Cart</a>
                        <div className="product-info">
                            <h3><a href="#">{prod.name}</a></h3>
                            <p className="price">{prod.price}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default FarmPicks