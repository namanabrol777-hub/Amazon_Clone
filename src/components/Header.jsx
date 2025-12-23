import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useTheme } from '../context/ThemeContext.jsx'
import { SunIcon, MoonIcon, UserIcon, MenuIcon } from './Icons.jsx'
import SearchBar from './SearchBar.jsx'

function Header() {
    const [menuOpen, setMenuOpen] = useState(false)
    const { getCartCount } = useCart()
    const { user, isAuthenticated, logout } = useAuth()
    const { theme, toggleTheme } = useTheme()
    const navigate = useNavigate()

    function handleLogoutClick() {
        logout()
        navigate('/')
    }

    function closeMenu() {
        setMenuOpen(false)
    }

    // get first name for greeting
    const firstName = user?.name?.split(' ')[0]

    return (
        <header className="header">
            <div className="header-top">
                {/* logo */}
                <Link to="/" className="header-logo">
                    <div className="logo-container">
                        <span className="logo-text">amazon</span>
                        <span className="logo-suffix">.clone</span>
                    </div>
                </Link>

                {/* search */}
                <div className="header-search">
                    <SearchBar />
                </div>

                {/* navigation */}
                <nav className="header-nav">
                    {/* account section */}
                    <div className="nav-item nav-account">
                        {isAuthenticated ? (
                            <div className="account-dropdown">
                                <span className="nav-greeting">Hello, {firstName}</span>
                                <span className="nav-label">Account & Lists</span>
                                <div className="dropdown-content">
                                    <button onClick={handleLogoutClick} className="dropdown-btn">
                                        Sign Out
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <Link to="/login" className="nav-link">
                                <span className="nav-greeting">Hello, sign in</span>
                                <span className="nav-label">Account & Lists</span>
                            </Link>
                        )}
                    </div>

                    {/* orders */}
                    <Link to="/checkout" className="nav-item nav-orders">
                        <span className="nav-greeting">Returns</span>
                        <span className="nav-label">& Orders</span>
                    </Link>

                    {/* cart */}
                    <Link to="/cart" className="nav-item nav-cart">
                        <div className="cart-icon">
                            <span className="cart-count">{getCartCount()}</span>
                            <svg viewBox="0 0 24 24" className="cart-svg">
                                <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z" />
                            </svg>
                            <span className="cart-text">Cart</span>
                        </div>
                    </Link>

                    {/* dark mode toggle */}
                    <button
                        className="theme-toggle"
                        onClick={toggleTheme}
                        aria-label="Toggle theme"
                    >
                        {theme === 'dark' ? <SunIcon size={18} /> : <MoonIcon size={18} />}
                    </button>

                    {/* mobile menu button */}
                    <button
                        className="mobile-menu-btn"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle menu"
                    >
                        <span className="hamburger"></span>
                    </button>
                </nav>
            </div>

            {/* bottom nav bar with categories */}
            <div className="header-bottom">
                <button className="menu-all" onClick={() => setMenuOpen(!menuOpen)}>
                    <MenuIcon size={18} />
                    <span>All</span>
                </button>
                <nav className="category-nav">
                    <Link to="/">Today's Deals</Link>
                    <Link to="/">Customer Service</Link>
                    <Link to="/">Registry</Link>
                    <Link to="/">Gift Cards</Link>
                    <Link to="/">Sell</Link>
                    <Link to="/?category=Electronics">Electronics</Link>
                    <Link to="/?category=Clothing">Fashion</Link>
                    <Link to="/?category=Books">Books</Link>
                    <Link to="/?category=Home & Kitchen">Home</Link>
                </nav>
            </div>

            {/* mobile slide-out menu */}
            <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
                <div className="mobile-menu-header">
                    {isAuthenticated ? (
                        <div className="mobile-user">
                            <div className="mobile-avatar">
                                <UserIcon size={24} />
                            </div>
                            <span>Hello, {user?.name}</span>
                        </div>
                    ) : (
                        <Link to="/login" className="mobile-signin" onClick={closeMenu}>
                            <div className="mobile-avatar">
                                <UserIcon size={24} />
                            </div>
                            <span>Hello, Sign in</span>
                        </Link>
                    )}
                </div>

                <nav className="mobile-nav-links">
                    <Link to="/" onClick={closeMenu}>Home</Link>
                    <Link to="/" onClick={closeMenu}>Today's Deals</Link>
                    <Link to="/?category=Electronics" onClick={closeMenu}>Electronics</Link>
                    <Link to="/?category=Clothing" onClick={closeMenu}>Fashion</Link>
                    <Link to="/?category=Books" onClick={closeMenu}>Books</Link>
                    <Link to="/?category=Home & Kitchen" onClick={closeMenu}>Home & Kitchen</Link>
                    <Link to="/cart" onClick={closeMenu}>Cart ({getCartCount()})</Link>
                    <Link to="/checkout" onClick={closeMenu}>Orders</Link>
                    {isAuthenticated ? (
                        <button onClick={() => { handleLogoutClick(); closeMenu(); }}>Sign Out</button>
                    ) : (
                        <Link to="/login" onClick={closeMenu}>Sign In</Link>
                    )}
                </nav>

                <button className="mobile-menu-close" onClick={closeMenu}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
                    </svg>
                </button>
            </div>

            {menuOpen && <div className="mobile-overlay" onClick={closeMenu}></div>}
        </header>
    )
}

export default Header
