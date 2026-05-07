import React from 'react'
import './Categories.css'

function Categories() {
    const categories = [
        { name: 'Herbs, Spices,..', img: 'https://afrifarmersmarket.com/public/uploads/all/7.jpg' },
        { name: 'Fresh Meat', img: 'https://afrifarmersmarket.com/public/uploads/all/5.jpg' },
        { name: 'Local Food', img: 'https://afrifarmersmarket.com/public/uploads/all/3.jpg' },
        { name: 'Fresh Fruit', img: 'https://afrifarmersmarket.com/public/uploads/all/2.jpg' },
        { name: 'Fresh Vegetables', img: 'https://afrifarmersmarket.com/public/uploads/all/1.jpg' }
    ]

    return (
        <section className="categories">
            <h5>Choose your Categories</h5>
            <div className="category-grid">
                {categories.map((cat, index) => (
                    <div key={index} className="category-item">
                        <a href="#">
                            <img src={cat.img} alt={cat.name} />
                            <p>{cat.name}</p>
                        </a>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Categories