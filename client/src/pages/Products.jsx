import React from 'react';
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import useFetchItems from '../components/pickdatabase';
import Content from '../components/Content.jsx';
import { Error1, Not1 } from '../components/Loading';
import { SkeletonGrid } from '../components/Skeleton';
import { setDescription } from '../components/seo';
import { AdultGate, ADULT_DEPT, ADULT_SUBS, hasAdultAccess } from '../components/adult';


function Products() {
    const location = useLocation();
    const searchParams = new URLSearchParams(location.search);
    const subcat = searchParams.get('subcat');
    const [subcat1, setSub] = useState(searchParams.get('subcat'));
    const { items, loading, error } = useFetchItems();
    const [shuffledItems, setShuffledItems] = useState([]);
    const [discount, setDiscount] = useState(false);
    const [discountVal, setDiscountVal] = useState(0);

    useEffect(() => {
        if (!loading && !error && subcat) {
            let filteredItems = [];

            if (subcat === "clothing") {
                filteredItems = items.filter(item =>
                    item.productCategory === "Clothing and Accessories"
                );
                setSub("Fashion") 
                setDiscount(false)
            }
            else if (subcat === "laptop") {
                filteredItems = items.filter(item =>
                    item.productSubCategory === "Laptops"
                );
                setSub("Computer and Accessories")
                setDiscount(false)
            }
            else if (subcat === "phones") {
                filteredItems = items.filter(item =>
                    item.productSubCategory.toUpperCase() === "CELL PHONES"
                );
                setSub("Mobile phones")
                setDiscount(false)
            }
            else if (subcat === "rating") {
                filteredItems = items.filter(item =>
                    item.productRatings >= 4.2
                );
                setSub("Highest Rated Products")
                setDiscount(false)
            }
            else if (subcat === "electronics") {
                filteredItems = items.filter(item =>
                    item.productCategory === "Electronics and Gadgets"
                );
                setSub("Electronic Devices")
                setDiscount(false)
            }
            else if (subcat === "video") {
                filteredItems = items.filter(item =>
                    item.productSubCategory === "Gaming and Peripherals"
                );
                setDiscount(true)
                setSub("Video games and consoles")
                setDiscountVal(10)
            }
            else if (subcat === "drinks") {
                filteredItems = items.filter(item =>
                    item.productSubCategory.toLowerCase() === "drinks and alcohol"
                );
                setDiscount(true)
                setSub("Drinks and alcohol")
                setDiscountVal(6)
            }
            else if (subcat === "apple") {
                filteredItems = items.filter(item =>
                    item.productBrand.toLowerCase() === "apple"
                );
                setDiscount(true)
                setSub("Apple Products")
                setDiscountVal(2)
            }
            else if (subcat === "adult") {
                filteredItems = items.filter(item => item.productCategory === ADULT_DEPT);
                setSub(ADULT_DEPT)
                setDiscount(false)
            }
            else {
                filteredItems = items.filter(item =>
                    (item.productSubCategory || '').toUpperCase() === subcat.toUpperCase()
                );
                if (!filteredItems.length) {
                    filteredItems = items.filter(item =>
                        (item.productCategory || '').toUpperCase() === subcat.toUpperCase()
                    );
                }
                setSub(subcat)
                setDiscount(false)

            }

            filteredItems.sort((a, b) => b.productRatings - a.productRatings);
            setShuffledItems(filteredItems);
        }
    }, [items, subcat, loading, error]);
    document.title = "Buyverse: " + subcat1 || "Buyverse: Products category";
    useEffect(() => {
        if (subcat1) setDescription(`Shop ${subcat1} at Buyverse by Rizz Store. Compare prices in naira, read reviews and order online.`);
    }, [subcat1]);


    const adultPage = subcat === "adult" || ADULT_SUBS.includes(subcat) || subcat === ADULT_DEPT;
    if (adultPage && !hasAdultAccess()) {
        return (<AdultGate />);
    }

    if (loading) {
        return (<SkeletonGrid count={12} wide title />);
    }

    if (error) {
        return (<Error1/>);
    }

    if (!items[0]) {
        return (<Not1/>);
    }

    if (!shuffledItems.length || subcat === null) {
        return (
            <div className="item-not-found-container">
                <div className="item-not-found-content">
                    <h2>Category does not exist</h2>
                    <p>We couldn't find what you're looking for.</p> <br />
                    <a href="/"><button className='button'>Go Home</button></a>
                </div>
            </div>);
    }


    const Wrap = adultPage ? AdultGate : React.Fragment;
    return (
        <Wrap>
        <div>
            <h1 className="page-title">{subcat1}</h1>
            <p className="page-subtitle">{shuffledItems.length} {shuffledItems.length === 1 ? 'product' : 'products'}</p>
            <div className='showcasecontainer'>
                {shuffledItems.map((item, index) => (
                    <div className='productCard wider-container' key={index}>
                        <Content item={item} discount={discount} discountVal={discountVal} />
                    </div>
                ))}
            </div>
        </div>
        </Wrap>
    );
}

export default Products;