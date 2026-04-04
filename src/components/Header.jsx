import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Header = ({ cartCount }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [menuOpen, setMenuOpen] = useState(false);
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate('/shop', { state: { search: searchQuery.trim() } });
            setSearchQuery('');
            setMenuOpen(false);
        }
    };

    const toggleMenu = () => {
        setMenuOpen(!menuOpen);
    };

    const closeMenu = () => {
        setMenuOpen(false);
    };

    return (
        <header className="header">
            <div className="logo">
                <img className="logoimg" src="/logo.svg" alt="Husk & Harbour" />
                <Link to="/" onClick={closeMenu}>
                    <div className="brand-header">
                        <h2 className="brand-name">Husk & Harbour</h2>
                        <span className="tagline">Raw Nature. Refined Living.</span>
                    </div>
                </Link>

                <form className="search-form" onSubmit={handleSearch}>
                    <input 
                        type="text" 
                        placeholder="Search collections..." 
                        className="search" 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    <button type="submit" className="searchbtn">🔍</button>
                </form>

                <div className="signin-link">
                    <Link to="/login">Login/Register</Link>
                </div>

                {/* Hamburger Toggle */}
                <button className={`hamburger ${menuOpen ? 'active' : ''}`} onClick={toggleMenu} aria-label="Toggle menu">
                    <span></span>
                    <span></span>
                    <span></span>
                </button>

                {/* Mobile overlay */}
                {menuOpen && <div className="nav-overlay" onClick={closeMenu}></div>}

                <nav className={`nav ${menuOpen ? 'nav-open' : ''}`}>
                    <Link to="/" onClick={closeMenu}>Home</Link>
                    <Link to="/shop" onClick={closeMenu}>Shop</Link>
                    <Link to="/about" onClick={closeMenu}>About</Link>
                    <Link to="/contact" onClick={closeMenu}>Contact</Link>
                    <Link to="/cart" className="cart-link" onClick={closeMenu}>
                        🛒 <span className="cart-count">{cartCount}</span>
                    </Link>
                </nav>
            </div>
        </header>
    )
}

export default Header;
