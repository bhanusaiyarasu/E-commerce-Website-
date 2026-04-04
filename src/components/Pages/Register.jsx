/* src/components/Pages/Register.jsx */
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Auth.css';

const Register = () => {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        password: '',
        confirmPassword: ''
    });
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (formData.password !== formData.confirmPassword) {
            alert('Passwords do not match');
            return;
        }
        // Here you would normally call an API to register the user
        console.log('Register submitted:', formData);
        alert('Welcome to the Inner Circle of Husk & Harbour');
        navigate('/');
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h2>Join Us</h2>
                <p>Register for exclusive previews and member-only events.</p>
                
                <form className="auth-form" onSubmit={handleSubmit}>
                    <div className="form-field">
                        <label htmlFor="fullName">Full Name</label>
                        <input 
                            type="text" 
                            id="fullName" 
                            name="fullName" 
                            value={formData.fullName}
                            onChange={handleChange}
                            placeholder="e.g. John Doe"
                            required 
                        />
                    </div>
                    
                    <div className="form-field">
                        <label htmlFor="email">Email Address</label>
                        <input 
                            type="email" 
                            id="email" 
                            name="email" 
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="e.g. name@example.com"
                            required 
                        />
                    </div>
                    
                    <div className="form-field">
                        <label htmlFor="password">Password</label>
                        <input 
                            type="password" 
                            id="password" 
                            name="password" 
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="••••••••"
                            required 
                        />
                    </div>
                    
                    <div className="form-field">
                        <label htmlFor="confirmPassword">Confirm Password</label>
                        <input 
                            type="password" 
                            id="confirmPassword" 
                            name="confirmPassword" 
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            placeholder="••••••••"
                            required 
                        />
                    </div>
                    
                    <button type="submit" className="auth-btn">Create Account</button>
                </form>
                
                <div className="auth-footer">
                    Already have an account? <Link to="/login">Sign In</Link>
                </div>
            </div>
        </div>
    );
};

export default Register;
