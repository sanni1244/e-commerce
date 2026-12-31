import React, { useState, useEffect } from 'react';
import Content from '../components/Content';
import useFetchItems from '../components/pickdatabase';
import cart from '../images/cart.webp'
import con1 from '../images/con1.webp'
import con2 from '../images/con2.webp'
import con3 from '../images/con3.webp'
import con8 from '../images/con8.webp'
import { Error1, Not1 } from '../components/Loading.jsx';
import { SkeletonGrid } from '../components/Skeleton';

function GroceriesPage() {
    document.title = "Buyverse: Groceries for you";
    const { items, loading, error } = useFetchItems();
    const [sortedProducts1, setSortedProducts1] = useState([]);
    const [sortedProducts2, setSortedProducts2] = useState([]);
    const [sortedProducts3, setSortedProducts3] = useState([]);
    const [sortedProducts4, setSortedProducts4] = useState([]);
    const [sortedProducts5, setSortedProducts5] = useState([]);

    useEffect(() => {
        const filteredProducts1 = Object.values(items).flat().filter(item => item.productSubCategory === 'Drinks and alcohol');
        setSortedProducts1(filteredProducts1);

        const filteredProducts2 = Object.values(items).flat().filter(item => item.productSubCategory === 'Snacks and Junks');
        setSortedProducts2(filteredProducts2);

        const filteredProducts3 = Object.values(items).flat().filter(item => item.productSubCategory === 'Foodstuff');
        setSortedProducts3(filteredProducts3);

        const filteredProducts4 = Object.values(items).flat().filter(item => item.productSubCategory === 'Home utilities');
        setSortedProducts4(filteredProducts4);

        const filteredProducts5 = Object.values(items).flat().filter(item => item.productSubCategory === 'Fragrances');
        setSortedProducts5(filteredProducts5);

    }, [items]);

    if (loading) {
      return(<SkeletonGrid count={8} title />)
    }
  
    if (error) {
      return (<Error1/>);
    }
  
    if (!items[0]) {
      return (<Not1/>);
    }

    return (
        <div className='groceries-order'> 
            <h1 className="page-title groceries-title">Food, Home, Health and Beauty</h1>
            <section id="drinks-section">
                <div className='branch'>
                    <h2 className="branch-title">Drinks, Wine & Liquor</h2>
                    <img className='lostfile' loading="lazy" decoding="async" width="800" height="600" src={con1} alt="Drinks" />
                </div>
                <div className='showcaseheader'>
                    <div className='showcasecontainer'>
                        {sortedProducts1.slice(0, 12).map((item, index) => (
                            <div className='productCard' key={index}>
                                <Content item={item} discount={true}/>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section id="snacks-section">
                <div className='branch'>
                    <h2 className="branch-title">Snacks and Junks</h2>
                    <img className='lostfile' loading="lazy" decoding="async" width="800" height="600" src={con8} alt="Junks and items" />
                </div>
                <div className='showcaseheader'>
                    <div className='showcasecontainer'>
                        {sortedProducts2.slice(0, 12).map((item, index) => (
                            <div className='productCard' key={index}>
                                <Content item={item} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            <section id="food-section">
                <div className='branch'>
                    <h2 className="branch-title">Food Stuff</h2>
                    <img className='lostfile' loading="lazy" decoding="async" width="800" height="600" src={cart} alt="Food" />
                </div>
                <div className='showcaseheader'>
                    <div className='showcasecontainer'>
                        {sortedProducts3.slice(0, 12).map((item, index) => (
                            <div className='productCard' key={index}>
                                
                                <Content discount={true} item={item} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section id="perfumes-section">
                <div className='branch'>
                    <h2 className="branch-title">Fragrance</h2>
                    <img className='lostfile' loading="lazy" decoding="async" width="800" height="600" src={con2} alt="Fragrances" />
                </div>
                <div className='showcaseheader'>
                        <div className='showcasecontainer'>
                            {sortedProducts5.slice(0, 12).map((item, index) => (
                                <div className='productCard' key={index}>
                                    <Content item={item} />
                                </div>
                            ))}
                        </div>
                    </div>
            </section>

            <section id="household-section">
                <div className='branch'>
                    <h2 className="branch-title">Household care</h2>
                    <img className='lostfile' loading="lazy" decoding="async" width="800" height="600" src={con3} alt="House care" />
                </div>
                <div className='showcaseheader'>
                    <div className='showcasecontainer'>
                        {sortedProducts4.slice(0, 12).map((item, index) => (
                            <div className='productCard' key={index}>
                                <Content discount={true} item={item} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            <section>
                <div></div>
            </section>
        </div>
    );
}

export default GroceriesPage;
