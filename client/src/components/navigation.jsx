import React, { useState, useEffect } from 'react';
import { CSSTransition } from 'react-transition-group';
import { Link, useLocation } from 'react-router-dom';
import { FaBars, FaUser, FaTimes, FaSearch } from 'react-icons/fa';
import { TiShoppingCart } from "react-icons/ti";
import { MdLogin, MdLogout } from "react-icons/md";
import Categories from './Categories';
import logo from '../images/logo.webp';
import { verifySession, useCart } from './session';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const h1 = localStorage.getItem('loggedInUser');
    const hr = localStorage.getItem('hdfe');
    const [change, setChange] = useState(true);
    const location = useLocation();
    const isHomePage = location.pathname === '/';
    const cartItems = useCart(isHomePage ? null : h1, location.pathname);
    const cartCount = (cartItems && cartItems.cart && cartItems.cart.length) || 0;

    useEffect(() => {
        verifySession(h1, hr);
    }, [])

    useEffect(() => {
        setIsOpen(false);
    }, [location.pathname, location.search]);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    const handleLogout = () => {
        localStorage.removeItem('loggedInUser');
        localStorage.removeItem('hdfe');
        setChange(!change)
    };

    return (
        <nav className={isHomePage ? 'hidden' : ''} aria-label="Main">
            <div className='nav-bar'>
                <Link to={"/"} aria-label="Buyverse home">
                <div className="logo">
                    <img src={logo} alt="" width="80" height="66" />
                    <span className='buyverse'>Buyverse</span>
                </div>
                </Link>
                <div className='category123'>
                    <button type="button" className="sss11" onClick={toggleMenu}
                        aria-expanded={isOpen} aria-controls="nav-categories"
                        aria-label={isOpen ? 'Close categories' : 'Open categories'}>
                        {isOpen ? <><FaTimes aria-hidden="true" /></> : <><FaBars aria-hidden="true" /></>}
                    </button>
                    <CSSTransition in={isOpen} timeout={300}
                        classNames="fade"
                        unmountOnExit>
                        <div className='cat-hold' id="nav-categories"><Categories /></div>
                    </CSSTransition>
                </div>
                <div className="link">
                    <ul>
                        <li className="zxder"><Link to="/" className={`nav-link ${location.pathname === '/' ? 'active-link' : ''}`}> Home</Link></li>
                        <li><Link to="/about" className={`nav-link ${location.pathname === '/about' ? 'active-link' : ''}`} aria-current={location.pathname === '/about' ? 'page' : undefined}> About</Link></li>
                        <li><Link to="/services" className={`nav-link ${location.pathname === '/services' ? 'active-link' : ''}`} aria-current={location.pathname === '/services' ? 'page' : undefined}> Services</Link></li>
                        {!h1 && (
                            <>
                                <li className="logoutin"><Link to="/login" className="nav-link">
                                    Log in
                                </Link></li>
                                <li className="logoutin"><Link to="/register" className="nav-link">
                                    Sign up
                                </Link></li>
                                <li className="logoutnow"><Link title='Login' aria-label="Log in" to={"/login"}><span className='hot-prof'><MdLogin aria-hidden="true" /></span></Link></li>
                            </>
                        )}
                        {h1 && (
                            <>
                                <li className="logoutin"><Link to="/login" className="nav-link" onClick={handleLogout}>
                                    Log out
                                </Link></li>
                                <li className="logoutnow"><Link to="/login" title='Logout' aria-label="Log out" onClick={handleLogout}><span className='nav-link'><MdLogout aria-hidden="true" /></span></Link></li>

                            </>)}
                    </ul>
                </div>
                <div className="user">
                    <Link to={"/search"} aria-label="Search products"><span className='hot-prof homesearch'><FaSearch aria-hidden="true" /></span></Link>
                    {h1 ? <Link to={"/profile"} aria-label={`Your profile (${h1.toLowerCase()})`}><span className='hot-prof hot-prof1'><b>{h1.toLowerCase()}</b> <FaUser aria-hidden="true" /></span></Link> : null}
                    <Link to={"/buy"} aria-label={`Cart, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}><span className='hot-prof hot-prof1 homebuy'><TiShoppingCart aria-hidden="true" /> {(cartItems.cart && <>({cartItems.cart.length})</>)  || 0}</span></Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
