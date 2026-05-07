import React, { useState } from 'react'
import './AuthForm.css'

const defaultCredentials = {
    name: 'micomyiza laurent',
    email: 'itmlj200@gmail.com',
    password: '12345',
    phone: '+250788123456',
    location: 'Kigali, Rwanda',
    role: 'seller',
    farmName: 'Laurent Farms'
}

function AuthForm({ onLogin, onRegister, message }) {
    const [mode, setMode] = useState('login')
    const [form, setForm] = useState({
        name: '',
        email: '',
        password: '',
        phone: '',
        location: '',
        role: 'seller',
        farmName: ''
    })

    const handleChange = (e) => {
        const { name, value } = e.target
        setForm((prev) => ({ ...prev, [name]: value }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (mode === 'login') {
            onLogin({
                email: form.email || defaultCredentials.email,
                password: form.password || defaultCredentials.password
            })
        } else {
            onRegister({
                name: form.name || defaultCredentials.name,
                email: form.email || defaultCredentials.email,
                password: form.password || defaultCredentials.password,
                phone: form.phone || defaultCredentials.phone,
                location: form.location || defaultCredentials.location,
                role: form.role || defaultCredentials.role,
                farmName: form.role === 'seller'
                    ? form.farmName || defaultCredentials.farmName
                    : ''
            })
        }
    }

    return (
        <div className="auth-page">
            <div className="auth-card fade-in">
                <div className="auth-header">
                    <div>
                        <p className="eyebrow">Welcome to AGRIMARKET</p>
                        <h1>{mode === 'login' ? 'Login to your account' : 'Create your account'}</h1>
                    </div>
                    <div className="auth-switch">
                        <button
                            type="button"
                            className={mode === 'login' ? 'active' : ''}
                            onClick={() => setMode('login')}
                        >
                            Login
                        </button>
                        <button
                            type="button"
                            className={mode === 'register' ? 'active' : ''}
                            onClick={() => setMode('register')}
                        >
                            Register
                        </button>
                    </div>
                </div>

                <form className="auth-form" onSubmit={handleSubmit}>
                    {mode === 'register' && (
                        <label>
                            Full Name
                            <input
                                type="text"
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                placeholder="micomyiza laurent"
                                required
                            />
                        </label>
                    )}

                    <label>
                        Email address
                        <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            placeholder="itmlj200@gmail.com"
                            required
                        />
                    </label>

                    <label>
                        Password
                        <input
                            type="password"
                            name="password"
                            value={form.password}
                            onChange={handleChange}
                            placeholder="12345"
                            required
                        />
                    </label>

                    {mode === 'register' && (
                        <>
                            <label>
                                Phone Number
                                <input
                                    type="tel"
                                    name="phone"
                                    value={form.phone}
                                    onChange={handleChange}
                                    placeholder="+250 788 123 456"
                                    required
                                />
                            </label>

                            <label>
                                Location
                                <input
                                    type="text"
                                    name="location"
                                    value={form.location}
                                    onChange={handleChange}
                                    placeholder="Kigali, Rwanda"
                                    required
                                />
                            </label>

                            <label>
                                Role
                                <select name="role" value={form.role} onChange={handleChange}>
                                    <option value="seller">Seller</option>
                                    <option value="buyer">Buyer</option>
                                </select>
                            </label>

                            {form.role === 'seller' && (
                                <label>
                                    Farm Name
                                    <input
                                        type="text"
                                        name="farmName"
                                        value={form.farmName}
                                        onChange={handleChange}
                                        placeholder="Laurent Farms"
                                        required
                                    />
                                </label>
                            )}
                        </>
                    )}

                    <button type="submit" className="primary-btn">
                        {mode === 'login' ? 'Sign In' : 'Register'}
                    </button>
                </form>

                <p className="auth-note">
                    {mode === 'login'
                        ? 'Login with email and password only to access your dashboard.'
                        : 'Register with full details to join AGRIMARKET as a buyer or seller.'}
                </p>

                {message && <div className="auth-message">{message}</div>}
            </div>
        </div>
    )
}

export default AuthForm
