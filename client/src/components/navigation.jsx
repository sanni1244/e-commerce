import React, { useState, useEffect } from 'react';
import { CSSTransition } from 'react-transition-group';
import { Link, useLocation } from 'react-router-dom';
import { FaBars, FaRegUser, FaTimes, FaSearch } from 'react-icons/fa';
import { FiShoppingCart } from "react-icons/fi";
import Categories from './Categories';
import logo from '../images/logo.webp';
import { verifySession, useCart } from './session';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const h1 = localStorage.getItem('loggedInUser');
    const hr = localStorage.getItem('hdfe');
    const [change, setChange] = useState(true);
    const location = useLocation();
    const cartItems = useCart(h1, location.pathname);
    const cartCount = (cartItems && cartItems.cart && cartItems.cart.length) || 0;
    const isActive = (path) => location.pathname === path;

    useEffect(() => {
        verifySession(h1, hr);
    }, [])

    useEffect(() => {
        setIsOpen(false);
    }, [location.pathname, location.search]);

    useEffect(() => {
        if (!isOpen) return undefined;
        const onKey = (e) => { if (e.key === 'Escape') setIsOpen(false); };
        window.addEventListener('keydown', onKey);
        // Keep the page behind the open menu still, so touch scrolling moves the menu.
        const html = document.documentElement;
        const prev = [document.body.style.overflow, html.style.overflow];
        document.body.style.overflow = 'hidden';
        html.style.overflow = 'hidden';
        return () => {
            window.removeEventListener('keydown', onKey);
            [document.body.style.overflow, html.style.overflow] = prev;
        };
    }, [isOpen]);

    const handleLogout = () => {
        localStorage.removeItem('loggedInUser');
        localStorage.removeItem('hdfe');
        setChange(!change)
    };

    return (
        <nav className="site-nav" aria-label="Main">
            <div className='nav-bar'>
                <button type="button" className="nav-menu-btn" onClick={() => setIsOpen(!isOpen)}
                    aria-expanded={isOpen} aria-controls="nav-panel"
                    aria-label={isOpen ? 'Close menu' : 'Open menu'}>
                    {isOpen ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}
                    <span className="nav-menu-label">Categories</span>
                </button>

                <Link to={"/"} className="nav-logo" aria-label="Buyverse home">
                    <img src={logo} alt="" width="40" height="33" />
                    <span className='buyverse'>Buyverse</span>
                </Link>

                <ul className="nav-links">
                    <li><Link to="/about" className={isActive('/about') ? 'active-link' : ''} aria-current={isActive('/about') ? 'page' : undefined}>About</Link></li>
                    <li><Link to="/services" className={isActive('/services') ? 'active-link' : ''} aria-current={isActive('/services') ? 'page' : undefined}>Services</Link></li>
                    {!h1 && <li><Link to="/login">Log in</Link></li>}
                    {!h1 && <li><Link to="/register">Sign up</Link></li>}
                    {h1 && <li><Link to="/login" onClick={handleLogout}>Log out</Link></li>}
                </ul>

                <div className="nav-icons">
                    <Link to={"/search"} className="nav-icon" aria-label="Search products"><FaSearch aria-hidden="true" /></Link>
                    <Link to={h1 ? "/profile" : "/login"} className="nav-icon" aria-label={h1 ? `Your profile (${h1.toLowerCase()})` : 'Log in'}><FaRegUser aria-hidden="true" /></Link>
                    <Link to={"/buy"} className="nav-icon nav-cart" aria-label={`Cart, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}>
                        <FiShoppingCart aria-hidden="true" />
                        <span className="nav-cart-count" aria-hidden="true">{cartCount}</span>
                    </Link>
                </div>
            </div>

            <CSSTransition in={isOpen} timeout={200} classNames="fade" unmountOnExit>
                <div className="nav-panel" id="nav-panel">
                    <ul className="nav-panel-links">
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/about">About</Link></li>
                        <li><Link to="/services">Services</Link></li>
                        {h1 ? <li><Link to="/profile">Profile ({h1.toLowerCase()})</Link></li> : <li><Link to="/login">Log in</Link></li>}
                        {h1 ? <li><Link to="/login" onClick={handleLogout}>Log out</Link></li> : <li><Link to="/register">Sign up</Link></li>}
                    </ul>
                    <p className="nav-panel-heading">Shop by category</p>
                    <Categories />
                </div>
            </CSSTransition>
        </nav>
    );
};

export default Navbar;
