import React, { useEffect, useState } from 'react'
import Header from './components/Header'
import Categories from './components/Categories'
import FarmPicks from './components/FarmPicks'
import AuthForm from './components/AuthForm'
import './App.css'

const validUser = {
    name: 'micomyiza laurent',
    email: 'itmlj200@gmail.com',
    password: '12345',
    phone: '+250788123456',
    location: 'Kigali, Rwanda',
    role: 'seller',
    farmName: 'Laurent Farms'
}

function App() {
    const [user, setUser] = useState(null)
    const [message, setMessage] = useState('')

    const getAccount = () => {
        const storedAccount = localStorage.getItem('agrimarketAccount')
        return storedAccount ? JSON.parse(storedAccount) : validUser
    }

    useEffect(() => {
        const storedSession = localStorage.getItem('agrimarketUser')
        if (storedSession) {
            setUser(JSON.parse(storedSession))
        }
    }, [])

    const handleLogin = ({ email, password }) => {
        const account = getAccount()
        if (email === account.email && password === account.password) {
            setUser(account)
            localStorage.setItem('agrimarketUser', JSON.stringify(account))
            setMessage(`Welcome back, ${account.name.split(' ')[0]}!`)
            return
        }
        setMessage('Invalid email or password. If you are new, please register first.')
    }

    const handleRegister = ({ name, email, password, phone, location, role, farmName }) => {
        if (!name || !email || !password || !phone || !location || !role || (role === 'seller' && !farmName)) {
            setMessage('Please fill out all fields to register.')
            return
        }
        const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
        if (!isValidEmail) {
            setMessage('Enter a valid email address.')
            return
        }
        if (password.length < 5) {
            setMessage('Password must be at least 5 characters long.')
            return
        }

        const newAccount = {
            name,
            email,
            password,
            phone,
            location,
            role,
            farmName: role === 'seller' ? farmName : ''
        }

        localStorage.setItem('agrimarketAccount', JSON.stringify(newAccount))
        localStorage.setItem('agrimarketUser', JSON.stringify(newAccount))
        setUser(newAccount)
        setMessage('Registration successful. Welcome to AGRIMARKET!')
    }

    const handleLogout = () => {
        setUser(null)
        localStorage.removeItem('agrimarketUser')
        setMessage('')
    }

    return (
        <div className="App">
            {user ? (
                <>
                    <Header />
                    <main className="container">
                        <section className="hero-banner fade-in">
                            <div className="hero-copy">
                                <span className="hero-badge">AGRIMARKET 2.0</span>
                                <h1>Fresh food delivered with smart market flow.</h1>
                                <p>Discover seamless farm-to-door ordering, advanced product highlights, and fast checkout—all in one modern interface.</p>
                                <div className="hero-actions">
                                    <button className="primary-btn">Shop Farm Picks</button>
                                    <button className="secondary-btn">View Categories</button>
                                </div>
                            </div>
                            <div className="hero-panel">
                                <div className="hero-stat">
                                    <span>98%</span>
                                    <p>Freshness score</p>
                                </div>
                                <div className="hero-stat">
                                    <span>24h</span>
                                    <p>Delivery lead time</p>
                                </div>
                                <div className="hero-stat">
                                    <span>200+</span>
                                    <p>Local farm products</p>
                                </div>
                            </div>
                        </section>
                        <section className="welcome-section fade-in">
                            <div className="welcome-card">
                                <div>
                                    <span className="subtitle">Logged in as</span>
                                    <h2>{user.name}</h2>
                                    <p>{user.role === 'seller'
                                        ? `Seller at ${user.farmName}`
                                        : 'Buyer dashboard access'}
                                    </p>
                                    <p className="welcome-meta">{user.email} · {user.phone} · {user.location}</p>
                                </div>
                                <button className="secondary-btn" onClick={handleLogout}>
                                    Logout
                                </button>
                            </div>
                        </section>
                        <section className="dashboard-panel fade-in">
                            <div className="dashboard-panel-inner">
                                <span className="subtitle">Marketplace dashboard</span>
                                <h2>Products live in your market</h2>
                                <p>Explore the freshest local products, highlight seller farm stock, and view featured items from your dashboard.</p>
                            </div>
                        </section>
                        <Categories />
                        <FarmPicks />
                    </main>
                </>
            ) : (
                <AuthForm onLogin={handleLogin} onRegister={handleRegister} message={message} />
            )}
        </div>
    )
}

export default App
