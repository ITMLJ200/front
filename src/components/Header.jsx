import React from 'react'
import './Header.css'

function Header() {
    return (
        <header>
            <div className="container header-grid">
                <div className="branding">
                    <div className="logo">
                        <a href="#">AGRIMARKET</a>
                    </div>
                    <p>High-tech farm market with smart shopping.</p>
                </div>
                <nav className="nav-menu">
                    <a href="#">Home</a>
                    <a href="#">Market</a>
                    <a href="#">Categories</a>
                    <a href="#">Support</a>
                </nav>
                <div className="header-actions">
                    <div className="search-bar">
                        <input type="text" placeholder="Search for products..." />
                        <button className="search-btn"><i className="fas fa-search"></i></button>
                    </div>
                    <div className="header-icons">
                        <a href="#"><i className="fas fa-heart"></i></a>
                        <a href="#"><i className="fas fa-shopping-cart"></i></a>
                    </div>
                </div>
            </div>
        </header>
    )
}

export default Header