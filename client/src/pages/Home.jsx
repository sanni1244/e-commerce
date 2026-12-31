import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import background from '../images/img.webp';
import img1 from '../images/img1.webp';
import img2 from '../images/img2.webp';
import { MdOutlineLaptopChromebook, MdElectricalServices, MdOutlineChair, MdOutlinePets, MdOutlineChildFriendly, MdOutlineHandyman, MdDirectionsCar, MdOutlineSportsSoccer, MdOutlineSpa } from "react-icons/md";
import { FaSearch, FaAppleAlt } from 'react-icons/fa';
import { GiWineBottle } from "react-icons/gi";
import { IoShirt, IoGameController } from "react-icons/io5";
import { BsPhone } from "react-icons/bs";
import { TbHeartHandshake } from "react-icons/tb";
import Random from '../components/random';
import { hasAdultAccess } from '../components/adult';

const BackgroundPage = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const navigate = useNavigate();
    document.title = "Buyverse: Your Shopping world!";


    const handleSearchSubmit = (e) => {
        e.preventDefault();
        navigate(`/search?query=${encodeURIComponent(searchQuery)}`);
    };

    const handleSearchChange = (e) => {
        setSearchQuery(e.target.value);
    };

    return (
        <div className='container'>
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
                    <Link to={`/products?subcat=${encodeURIComponent("Home and Living")}`}>
                        <div className="box-cat">
                            <MdOutlineChair className='cat-icon' aria-hidden="true" />
                            <span>Home and living</span>
                        </div>
                    </Link>
                    <Link to={`/products?subcat=${encodeURIComponent("Beauty and Personal Care")}`}>
                        <div className="box-cat">
                            <MdOutlineSpa className='cat-icon' aria-hidden="true" />
                            <span>Beauty and care</span>
                        </div>
                    </Link>
                    <Link to={`/products?subcat=${encodeURIComponent("Baby and Kids")}`}>
                        <div className="box-cat">
                            <MdOutlineChildFriendly className='cat-icon' aria-hidden="true" />
                            <span>Baby and kids</span>
                        </div>
                    </Link>
                    <Link to={`/products?subcat=${encodeURIComponent("Fresh fruit and vegetables")}`}>
                        <div className="box-cat">
                            <FaAppleAlt className='cat-icon' aria-hidden="true" />
                            <span>Fresh produce</span>
                        </div>
                    </Link>
                    <Link to={`/products?subcat=${encodeURIComponent("Sports and fitness")}`}>
                        <div className="box-cat">
                            <MdOutlineSportsSoccer className='cat-icon' aria-hidden="true" />
                            <span>Sports and fitness</span>
                        </div>
                    </Link>
                    <Link to={`/products?subcat=${encodeURIComponent("Tools and DIY")}`}>
                        <div className="box-cat">
                            <MdOutlineHandyman className='cat-icon' aria-hidden="true" />
                            <span>Tools and DIY</span>
                        </div>
                    </Link>
                    <Link to={`/products?subcat=${encodeURIComponent("Automobile")}`}>
                        <div className="box-cat">
                            <MdDirectionsCar className='cat-icon' aria-hidden="true" />
                            <span>Cars and auto</span>
                        </div>
                    </Link>
                    <Link to={`/products?subcat=${encodeURIComponent("Pets and Animals")}`}>
                        <div className="box-cat">
                            <MdOutlinePets className='cat-icon' aria-hidden="true" />
                            <span>Pets and animals</span>
                        </div>
                    </Link>
                    {hasAdultAccess() && (
                    <Link to={`/products?subcat=adult`}>
                        <div className="box-cat box-adult">
                            <TbHeartHandshake className='cat-icon' aria-hidden="true" />
                            <span>Adults only (18+)</span>
                        </div>
                    </Link>
                    )}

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
                    <h2 className="section-title">New in Home and Living</h2>
                    <Link to={`/products?subcat=${encodeURIComponent("Home and Living")}`}>Show More</Link>
                </div>
                <div className="">
                    <Random gold={"home"} />
                </div>
            </section>
            <section className='showcase-flash'>
                <div className="cover-up">
                    <div className="category-show">
                        <h2 className="section-title">Beauty and Personal Care</h2>
                        <Link to={`/products?subcat=${encodeURIComponent("Beauty and Personal Care")}`}>Show More</Link>
                    </div>
                    <div className="">
                        <Random gold={"beauty"} />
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

