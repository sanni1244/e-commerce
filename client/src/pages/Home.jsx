import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import background from '../images/img.webp';
import img1 from '../images/img1.webp';
import img2 from '../images/img2.webp';
import logo from '../images/logo.webp';
import { CSSTransition } from 'react-transition-group';
import { MdOutlineLaptopChromebook, MdElectricalServices, MdLogin, MdLogout } from "react-icons/md";
import { FaChevronDown, FaUser, FaTimes, FaSearch } from 'react-icons/fa';
import { GiWineBottle } from "react-icons/gi";
import { TiShoppingCart } from "react-icons/ti";
import { IoShirt, IoGameController } from "react-icons/io5";
import { BsPhone } from "react-icons/bs";
import Categories from '../components/Categories';
import Random from '../components/random';
import { verifySession, useCart } from '../components/session';

const BackgroundPage = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [isOpen, setIsOpen] = useState(false);
    const h1 = localStorage.getItem('loggedInUser');
    const hr = localStorage.getItem('hdfe');
    const [change, setChange] = useState(true);
    const cartItems = useCart(h1);
    const cartCount = (cartItems && cartItems.cart && cartItems.cart.length) || 0;
    const navigate = useNavigate();
    document.title = "Buyverse: Your Shopping world!";

    useEffect(() => {
        verifySession(h1, hr);
    }, [])

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        navigate(`/search?query=${encodeURIComponent(searchQuery)}`);
    };

    const handleSearchChange = (e) => {
        setSearchQuery(e.target.value);
    };
    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    const handleLogout = () => {
        localStorage.removeItem('loggedInUser');
        localStorage.removeItem('hdfe');
        setChange(!change)
    };

    return (
        <div className='container'>
            <nav aria-label="Main">
                <div className='nav-bar'>
                    <div className="logo">
                        <img src={logo} alt="Buyverse" width="80" height="66" />
                        {/* <span className='buyverse'>Buyverse</span> */}
                    </div>
                    <div className='category123'>
                        <button type="button" className="sss11" onClick={toggleMenu}
                            aria-expanded={isOpen} aria-controls="home-categories"
                            aria-label={isOpen ? 'Close categories' : 'Categories'}>
                            {isOpen ? <><FaTimes aria-hidden="true" /></> : <><FaChevronDown aria-hidden="true" /> <span>Categories</span></>}
                        </button>
                        <CSSTransition in={isOpen} timeout={300}
                            classNames="fade"
                            unmountOnExit>
                            <div className='cat-hold' id="home-categories"><Categories /></div>
                        </CSSTransition>
                    </div>
                    <div className="link">
                        <ul>
                            <li><Link to="/about" className="nav-link"> About</Link></li>
                            <li><Link to="/services" className="nav-link"> Services</Link></li>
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
                        <Link to={"/buy"} aria-label={`Cart, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}><span className='hot-prof hot-prof1 homebuy'><TiShoppingCart aria-hidden="true" /> {(cartItems.cart && <>({cartItems.cart.length})</>) || 0}</span></Link>
                    </div>
                </div>
            </nav>
            <section className='hero-section'>
                <div className="background-container">
                    <img src={background}
                        alt=""
                        width="1280"
                        height="1280"
                        fetchpriority="high"
                        className="background-image" />
                    <div className="content">
                        <h1>Shopping for all</h1>
                        <p>Discover the ideal gift for your loved ones or treat yourself to a gift of self-love.</p>
                        <div className="">
                            <form onSubmit={handleSearchSubmit} className="search-form" role="search">
                                <label htmlFor="home-search" className="sr-only">Search products</label>
                                <input
                                    id="home-search"
                                    type="search"
                                    placeholder={"Search products, brands, categories..."}
                                    value={searchQuery}
                                    onChange={handleSearchChange}
                                    className="search-input" />
                                <button type="submit" className="search-submit" aria-label="Search"><FaSearch aria-hidden="true" /></button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
            <section className='first-class'>
                <div className="category-show">
                    <h2>Categories</h2>
                </div>
                <div className="showcase">
                    <Link to={`/products?subcat=clothing`}>
                        <div className="box-cat">
                            <IoShirt className='cat-icon' />
                            <span>Clothes and footwear</span>
                        </div>
                    </Link>
                    <Link to={`/products?subcat=drinks`}>
                        <div className="box-cat bb3">
                            <GiWineBottle className='cat-icon' />
                            <span>Drinks</span>
                        </div>
                    </Link>
                    <Link to={`/products?subcat=laptop`}>
                        <div className="box-cat">
                            <MdOutlineLaptopChromebook className='cat-icon' />
                            <span>Laptops</span>
                        </div>
                    </Link>
                    <Link to={`/products?subcat=phones`}>
                        <div className="box-cat">
                            <BsPhone className='cat-icon' />
                            <span>Mobile Phones</span>
                        </div>
                    </Link>
                    <Link to={`/products?subcat=electronics`}>
                        <div className="box-cat">
                            <MdElectricalServices className='cat-icon' />
                            <span>Electronic gadgets</span>
                        </div>
                    </Link>
                    <Link to={`/products?subcat=video`}>
                        <div className="box-cat bb2">
                            <IoGameController className='cat-icon' />
                            <span>Video Game</span>
                        </div>
                    </Link>

                </div>
            </section>

            <section className='showcase-flash'>
                <div className="category-show">
                    <h2 className="section-title">Highest Rated Products</h2>
                    <Link to={`/products?subcat=rating`}>Show More</Link>
                </div>
                <div className="">
                    <Random gold={"price"} />
                </div>
            </section>
            <section className='showcase-flash'>
                <div className="cover-up">
                    <div className="category-show">
                        <h2 className="section-title">Apple products</h2>
                        <Link to={`/products?subcat=apple`}>Show More</Link>
                    </div>
                    <div className="">
                        <Random gold={"apple"} />
                    </div>
                </div>
            </section>
            <section className='my-groceries'>
                <div className="border-class">
                    <img className='img-side' src={img1} alt="" loading="lazy" decoding="async" width="900" height="900" />
                    <div className="content9">
                        <h2>Groceries</h2>
                        <div className="flex">
                            <ul className='groceries-list'>
                                <li><Link to="/groceries#drinks-section">Drinks, Wine & Liquor</Link></li>
                                <li><Link to="/groceries#food-section">Foodstuff</Link></li>
                                <li><Link to="/groceries#household-section">Household care</Link></li>
                            </ul>
                            <ul className='groceries-list'>
                                <li><Link to="/groceries#snacks-section">Snacks and Junks</Link></li>
                                <li><Link to="/groceries#perfumes-section">Fragrance</Link></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
            <section className='showcase-flash'>
                <div className="category-show">
                    <h2 className="section-title">Clothing Isle</h2>
                    <Link to={`/products?subcat=clothing`}>Show More</Link>
                </div>
                <div className="">
                    <Random gold={"clothes"} />

                </div>
            </section >
            <section className="deals-section">
                <div className="deals-image">
                    <img src={img2} alt="Gaming console and controllers" loading="lazy" decoding="async" width="900" height="900" />
                </div>
                <div className="deals-content">
                    <h2>🎉 Get 10% Off on All Gaming Deals!</h2>
                    <p>🚀 Dive into our latest deals and enjoy a whopping 10% discount on all products. Don't miss out on this amazing offer!</p>
                </div>
            </section>
            <section className='showcase-flash'>
                <div className="cover-up">
                    <div className="category-show">
                        <h2 className="section-title">Gaming Station</h2>
                        <Link to={`/products?subcat=video`}>Show More</Link>
                    </div>
                    <div className="">
                        <Random gold={"gaming"} />
                    </div>
                </div>
            </section>
            <section className='showcase-flash'>
                <div className="category-show">
                    <h2 className="section-title">Don't Miss Out</h2>
                    <Link to={`/products?subcat=sss`}>Show More</Link>
                </div>
                <div className="">
                    <Random gold={"random"} />
                </div>
            </section>
            <section className='showcase-flash'>
                <div className="category-show">
                    <h2 className="section-title">Children's Style</h2>
                    <Link to={`/products?subcat=sss`}>Show More</Link>
                </div>
                <div className="">
                    <Random gold={"children"} />
                </div>
            </section>
            <section className='showcase-flash'>
                <div className="category-show">
                    <h2 className="section-title">Laptops and Mobile Devices</h2>
                    <Link to={`/products?subcat=sss`}>Show More</Link>
                </div>
                <div className="">
                    <Random gold={"laptop"} />
                </div>
            </section>
        </div>
    );
}

export default BackgroundPage;

