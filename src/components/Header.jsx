import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { categories, products } from "../data/products";
import "./Header.css";

const quickSearchTerms = ["Watch", "Leather", "Candle", "Headphones", "Boots"];

const Header = ({ cartCount, wishlistCount = 0, user, onLogout, onOpenCart }) => {
    const [searchQuery, setSearchQuery] = useState("");
    const [searchOpen, setSearchOpen] = useState(false);
    const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const searchRef = useRef(null);
    const navigate = useNavigate();
    const location = useLocation();

    const activeShopCategory = useMemo(() => {
        if (location.pathname !== "/shop") return "";
        const params = new URLSearchParams(location.search);
        return params.get("category") || "All";
    }, [location.pathname, location.search]);

    const matchingProducts = useMemo(() => {
        const trimmed = searchQuery.trim().toLowerCase();
        if (!trimmed) return [];
        return products.filter(
            (item) =>
                item.name.toLowerCase().includes(trimmed) ||
                item.category.toLowerCase().includes(trimmed) ||
                item.tagline.toLowerCase().includes(trimmed)
        );
    }, [searchQuery]);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (searchRef.current && !searchRef.current.contains(e.target)) {
                setSearchOpen(false);
            }
        };
        const handleKeyDown = (e) => {
            if (e.key === "Escape") {
                setSearchOpen(false);
                setMenuOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        document.addEventListener("keydown", handleKeyDown);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, []);

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        const trimmed = searchQuery.trim();
        if (trimmed) {
            navigate(`/shop?q=${encodeURIComponent(trimmed)}`);
            setSearchOpen(false);
            setMobileSearchOpen(false);
            setMenuOpen(false);
        }
    };

    const handleSelectSuggestion = (productId) => {
        navigate(`/product/${productId}`);
        setSearchQuery("");
        setSearchOpen(false);
        setMobileSearchOpen(false);
        setMenuOpen(false);
    };

    const handleQuickTerm = (term) => {
        setSearchQuery(term);
        setSearchOpen(true);
    };

    const closeAll = () => {
        setMenuOpen(false);
        setSearchOpen(false);
        setMobileSearchOpen(false);
    };

    const handleSignOut = () => {
        onLogout();
        closeAll();
    };

    const renderSearchDropdown = () => {
        if (!searchOpen) return null;
        const trimmed = searchQuery.trim();

        return (
            <div className="search-dropdown" role="listbox" aria-label="Search suggestions">
                {!trimmed ? (
                    <div className="search-dropdown-empty">
                        <span className="dropdown-label">Popular Searches</span>
                        <div className="quick-term-chips">
                            {quickSearchTerms.map((term) => (
                                <button
                                    key={term}
                                    type="button"
                                    className="quick-term-chip"
                                    onClick={() => handleQuickTerm(term)}
                                >
                                    {term}
                                </button>
                            ))}
                        </div>
                    </div>
                ) : matchingProducts.length === 0 ? (
                    <div className="search-dropdown-empty">
                        <p className="dropdown-no-match">No pieces found for &ldquo;{trimmed}&rdquo;.</p>
                    </div>
                ) : (
                    <>
                        <div className="search-results-list">
                            {matchingProducts.slice(0, 5).map((item) => (
                                <button
                                    key={item.id}
                                    type="button"
                                    className="search-result-row"
                                    onClick={() => handleSelectSuggestion(item.id)}
                                >
                                    <img src={item.image} alt={item.name} />
                                    <div className="search-result-meta">
                                        <strong>{item.name}</strong>
                                        <span>{item.category}</span>
                                    </div>
                                    <span className="search-result-price">${item.price}</span>
                                </button>
                            ))}
                        </div>
                        <button
                            type="button"
                            className="search-view-all-btn"
                            onClick={handleSearchSubmit}
                        >
                            View all {matchingProducts.length} result{matchingProducts.length === 1 ? "" : "s"} for &ldquo;{trimmed}&rdquo; →
                        </button>
                    </>
                )}
            </div>
        );
    };

    return (
        <header className="hh-header">
            <div className="hh-header-main">
                <div className="hh-header-left">
                    <button
                        type="button"
                        className={`hh-hamburger ${menuOpen ? "active" : ""}`}
                        onClick={() => setMenuOpen((prev) => !prev)}
                        aria-label="Toggle navigation menu"
                        aria-expanded={menuOpen}
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>

                    <Link to="/" className="hh-brand-link" onClick={closeAll}>
                        <img className="hh-logoimg" src="/logo.svg" alt="Husk & Harbour" />
                        <div className="hh-brand-text">
                            <span className="hh-brand-name">Husk &amp; Harbour</span>
                            <span className="hh-tagline">Raw Nature. Refined Living.</span>
                        </div>
                    </Link>
                </div>

                {/* Desktop Live Search */}
                <div className="hh-search-wrapper" ref={searchRef}>
                    <form className="hh-search-form" onSubmit={handleSearchSubmit}>
                        <svg className="hh-search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                            <circle cx="11" cy="11" r="8" />
                            <path d="m21 21-4.3-4.3" />
                        </svg>
                        <input
                            type="text"
                            placeholder="Search watches, leather, scents..."
                            className="hh-search-input"
                            value={searchQuery}
                            onFocus={() => setSearchOpen(true)}
                            onChange={(e) => {
                                setSearchQuery(e.target.value);
                                setSearchOpen(true);
                            }}
                            aria-label="Search products"
                        />
                        {searchQuery && (
                            <button
                                type="button"
                                className="hh-search-clear"
                                onClick={() => setSearchQuery("")}
                                aria-label="Clear search query"
                            >
                                ✕
                            </button>
                        )}
                        <button type="submit" className="hh-search-submit">
                            Search
                        </button>
                    </form>
                    {renderSearchDropdown()}
                </div>

                {/* Desktop Nav + Actions */}
                <div className="hh-header-right">
                    <nav className="hh-primary-nav" aria-label="Primary navigation">
                        <Link to="/" className={location.pathname === "/" ? "active" : ""}>Home</Link>
                        <Link to="/shop" className={location.pathname === "/shop" ? "active" : ""}>Shop</Link>
                        <Link to="/journal" className={location.pathname === "/journal" ? "active" : ""}>Journal</Link>
                        <Link to="/about" className={location.pathname === "/about" ? "active" : ""}>About</Link>
                        <Link to="/contact" className={location.pathname === "/contact" ? "active" : ""}>Contact</Link>
                    </nav>

                    <div className="hh-account-wrap">
                        {user ? (
                            <Link to="/account" className="hh-account-link">
                                {user.fullName?.split(" ")[0] || "Account"}
                            </Link>
                        ) : (
                            <Link to="/login" className="hh-account-link">Sign In</Link>
                        )}
                    </div>

                    <Link
                        to="/wishlist"
                        className="hh-wishlist-link"
                        aria-label={`Saved pieces (${wishlistCount})`}
                        title="Saved Pieces"
                    >
                        <span aria-hidden="true">♡</span>
                        {wishlistCount > 0 && <span className="hh-wishlist-count">{wishlistCount}</span>}
                    </Link>

                    <button
                        type="button"
                        className="hh-mobile-search-toggle"
                        onClick={() => {
                            setMobileSearchOpen((prev) => !prev);
                            setSearchOpen(true);
                        }}
                        aria-label="Toggle search"
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <circle cx="11" cy="11" r="8" />
                            <path d="m21 21-4.3-4.3" />
                        </svg>
                    </button>

                    <button
                        type="button"
                        className="hh-cart-trigger"
                        onClick={onOpenCart}
                        aria-label={`Open shopping bag (${cartCount} items)`}
                    >
                        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                            <path d="M6 7h12l1 13H5L6 7Z" />
                            <path d="M9 7V5a3 3 0 0 1 6 0v2" />
                        </svg>
                        <span className="hh-cart-label">Bag</span>
                        <span className="hh-cart-badge">{cartCount}</span>
                    </button>
                </div>
            </div>

            {/* Mobile Expandable Search Bar */}
            {mobileSearchOpen && (
                <div className="hh-mobile-search-bar">
                    <form className="hh-search-form" onSubmit={handleSearchSubmit}>
                        <input
                            type="text"
                            placeholder="Search collections..."
                            className="hh-search-input"
                            value={searchQuery}
                            onFocus={() => setSearchOpen(true)}
                            onChange={(e) => {
                                setSearchQuery(e.target.value);
                                setSearchOpen(true);
                            }}
                            autoFocus
                        />
                        <button type="submit" className="hh-search-submit">Go</button>
                    </form>
                    {renderSearchDropdown()}
                </div>
            )}

            {/* Desktop Category Menu Bar */}
            <div className="hh-category-bar">
                <div className="hh-category-inner">
                    <div className="hh-category-links">
                        {categories.map((cat) => {
                            const to = cat === "All" ? "/shop" : `/shop?category=${encodeURIComponent(cat)}`;
                            const isActive = activeShopCategory === cat;
                            return (
                                <Link
                                    key={cat}
                                    to={to}
                                    className={`hh-category-pill ${isActive ? "active" : ""}`}
                                >
                                    {cat === "All" ? "All Collections" : cat}
                                </Link>
                            );
                        })}
                    </div>
                    <div className="hh-utility-links">
                        <Link to="/care-guide" className="hh-utility-link">Care &amp; Sizing</Link>
                        <Link to="/compare" className="hh-utility-link">Compare</Link>
                        <Link to="/track-shipment" className="hh-track-link">Track Order</Link>
                    </div>
                </div>
            </div>

            {/* Mobile Drawer */}
            {menuOpen && <div className="hh-nav-overlay" onClick={closeAll}></div>}
            <nav className={`hh-mobile-drawer ${menuOpen ? "open" : ""}`} aria-label="Mobile navigation">
                <div>
                    <div className="hh-drawer-section">
                        <span className="hh-drawer-heading">Explore</span>
                        <Link to="/" onClick={closeAll}>Home</Link>
                        <Link to="/shop" onClick={closeAll}>Shop All</Link>
                        <Link to="/journal" onClick={closeAll}>The Journal</Link>
                        <Link to="/about" onClick={closeAll}>About</Link>
                        <Link to="/contact" onClick={closeAll}>Contact</Link>
                    </div>

                    <div className="hh-drawer-section">
                        <span className="hh-drawer-heading">Atelier Services</span>
                        <Link to="/wishlist" onClick={closeAll}>Saved Pieces ({wishlistCount})</Link>
                        <Link to="/compare" onClick={closeAll}>Compare Pieces</Link>
                        <Link to="/care-guide" onClick={closeAll}>Care &amp; Sizing</Link>
                        <Link to="/faq" onClick={closeAll}>FAQ</Link>
                        <Link to="/track-shipment" onClick={closeAll}>Track Order</Link>
                        <Link to="/cart" onClick={closeAll}>Full Bag ({cartCount})</Link>
                    </div>

                    <div className="hh-drawer-section">
                        <span className="hh-drawer-heading">Categories</span>
                        <div className="hh-drawer-categories">
                            {categories.filter((c) => c !== "All").map((cat) => (
                                <Link
                                    key={cat}
                                    to={`/shop?category=${encodeURIComponent(cat)}`}
                                    onClick={closeAll}
                                >
                                    {cat}
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="hh-drawer-auth">
                    {user ? (
                        <div className="hh-drawer-user-actions">
                            <Link to="/account" className="hh-drawer-signin" onClick={closeAll}>
                                Member Account
                            </Link>
                            <button type="button" className="hh-drawer-signout" onClick={handleSignOut}>
                                Sign Out ({user.fullName?.split(" ")[0] || "Account"})
                            </button>
                        </div>
                    ) : (
                        <Link to="/login" className="hh-drawer-signin" onClick={closeAll}>
                            Login / Register
                        </Link>
                    )}
                </div>
            </nav>
        </header>
    );
};

export default Header;
