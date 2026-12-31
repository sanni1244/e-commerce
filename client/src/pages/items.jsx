import Recomm from "../components/recomm";
import React, { useState, useEffect } from 'react';
import { FaStar, FaRegStar, FaStarHalfAlt, FaCheck, FaStarOfDavid, FaLock } from "react-icons/fa";
import { FcSalesPerformance, FcCancel } from "react-icons/fc";
import { IoMdChatboxes } from "react-icons/io";
import { TiWarning } from "react-icons/ti";
import { TbTruckDelivery } from "react-icons/tb";
import { Link, useLocation } from 'react-router-dom';
import { GrFormEdit } from "react-icons/gr";
import useFetchItems from '../components/pickdatabase';
import axios from "axios";
import { Error1, Not1 } from "../components/Loading";
import { SkeletonDetail } from "../components/Skeleton";
import { notifyCartChanged } from "../components/session";
import { placeholderFor, realImages } from "../components/placeholder";
import { AdultGate, isAdultItem } from "../components/adult";
import { setDescription, setSocialTitle, setSocialImage, setJsonLd, SITE_URL } from "../components/seo";

const SERVER_URL = process.env.REACT_APP_SERVER_URL || 'http://localhost:4000';

const Items = () => {
    const location = useLocation();
    const searchParams = new URLSearchParams(location.search);
    const itemId = searchParams.get('item')
    const { items, loading, error } = useFetchItems();
    const [alternate, setAlternate] = useState(true);
    const [selectedValue, setSelectedValue] = useState(1);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [rating, setRating] = useState(1);
    const loggedInUser = localStorage.getItem('loggedInUser');
    const [displayedComments, setDisplayedComments] = useState(4);
    const [comment, setComment] = useState('');
    const [ratingMerge, setRatingMerge] = useState(null)
    const [errorMessage, setErrorMessage] = useState('');
    const [errorMessage2, setErrorMessage2] = useState('');
    const [comments, setComments] = useState([]);
    let abc = 0;

    const fetchComments = async () => {
        try {
            const response = await axios.get(`${SERVER_URL}/comments/${itemId}`);
            setComments(response.data);
            let sum = 0;
            response.data.map((d1, index) => {
                sum += d1.rating;
                return null
            })
            let average = sum / response.data.length;

            await axios.put(`${SERVER_URL}/crating`, {
                itemId,
                ratingMerge: average
            });
            setRatingMerge(average)
            setRating(average)
        } catch (error) {
            console.error('Error fetching comments:', error);
        }
    };

    const handleReadMore = () => {
        setDisplayedComments(displayedComments + 5);
    };

    let count = 0;
    useEffect(() => {
        fetchComments();
    }, []);
    useEffect(() => { }, [items]);

    const currentItem = items.find((product) => product.productId === itemId);
    useEffect(() => {
        if (!currentItem) return undefined;
        const images = (currentItem.productImg || []).filter((img) => img);
        document.title = "Buyverse: " + currentItem.productName;
        setDescription(currentItem.productDescription);
        setSocialTitle(currentItem.productName + " | Buyverse");
        setSocialImage(images[0]);
        setJsonLd('product-jsonld', {
            "@context": "https://schema.org",
            "@type": "Product",
            name: currentItem.productName,
            image: images,
            description: currentItem.productDescription,
            sku: currentItem.productId,
            brand: currentItem.productBrand ? { "@type": "Brand", name: currentItem.productBrand } : undefined,
            offers: currentItem.productPrice ? {
                "@type": "Offer",
                url: `${SITE_URL}/items?item=${encodeURIComponent(currentItem.productId)}`,
                priceCurrency: "NGN",
                price: currentItem.productPrice,
                availability: currentItem.productAvailability ? "https://schema.org/InStock" : "https://schema.org/OutOfStock"
            } : undefined
        });
        return () => { setJsonLd('product-jsonld', null); };
    }, [currentItem]);


    if (loading) {
        return (<SkeletonDetail />);
    }

    if (error) {
        return (<Error1 />);
    }

    if (!items[0]) {
        return (<Not1 />);
    }

    const handleComment = async (e) => {
        e.preventDefault();
        if (!loggedInUser) {
            setErrorMessage2('You need to log in to make comments!');
        }
        else {
            try {
                await axios.post(`${SERVER_URL}/comments`, {
                    loggedInUser,
                    itemId,
                    comment,
                    rating
                });

                setErrorMessage2('You made a comment');
                setComment('')
                fetchComments();
            } catch (error) {
                if (error.response.status === 400) { setErrorMessage2('You already made a comment') }
                else {
                    console.error('Error submitting comment:', error.response.data.message);
                    setErrorMessage2(error.response.data.message);
                }
            }
        }
    };

    const handleBuyNowClick = async () => {
        await addContent()
        if (loggedInUser) {
            window.location.href = '/buy';

        } else {
            window.location.href = '/login';
            setErrorMessage('You have to login first!');
        }
    };

    const nextSlide = (item) => {
        setCurrentIndex((prevIndex) => {
            let newIndex = prevIndex === item.productImg.length - 1 ? 0 : prevIndex + 1;
            while (item.productImg[newIndex] === "" && newIndex !== prevIndex) {
                newIndex = newIndex === item.productImg.length - 1 ? 0 : newIndex + 1;
            }
            return newIndex;
        });
    };

    const prevSlide = (item) => {
        setCurrentIndex((prevIndex) => {
            let newIndex = prevIndex === 0 ? item.productImg.length - 1 : prevIndex - 1;
            while (item.productImg[newIndex] === "" && newIndex !== prevIndex) {
                newIndex = newIndex === 0 ? item.productImg.length - 1 : newIndex - 1;
            }
            return newIndex;
        });
    };


    const getDeliveryDate = (item) => {
        let myDate = new Date();
        myDate.setDate(myDate.getDate() + item.deliveryTime);
        const options = { day: 'numeric', month: 'long', year: 'numeric' };
        const formattedDate = myDate.toLocaleDateString('en-US', options);
        return formattedDate
    }

    const options = [];
    for (let i = 1; i <= 10; i++) {
        options.push(<option key={i} value={i}>{i}</option>);
    }

    const addContent = async (e) => {
        setErrorMessage('Adding......');
        let myusername = loggedInUser;
        if (!myusername) {
            window.location.href = "/login"
        }
        else {
            try {
                const response = await axios.post(`${SERVER_URL}/cart/add`, { myusername, itemId, selectedValue })
                console.log(response.data);
                setErrorMessage('Successfully added to cart!');
                setAlternate(!alternate);
                notifyCartChanged();
            }
            catch (error) {
                if (error.response.status === 400) {
                    setErrorMessage('Item already in cart');
                }
                else {
                    console.error('Error logging in:', error);
                    setErrorMessage('Something went wrong!');
                }
            }
        }
    }

    const removeContent = async () => {
        setErrorMessage('Removing......');
        let myusername = loggedInUser;

        if (!myusername) {
            window.location.href = "/login";
            return;
        }

        try {
            const response = await axios.post(`${SERVER_URL}/cart/remove1`, { myusername, itemId });
            console.log(response.data);
            setErrorMessage('Item removed from cart');
            setAlternate(!alternate);
            notifyCartChanged();
        } catch (error) {
            console.error('Error removing item:', error);
            setErrorMessage('Something went wrong!');
        }
    };


    return (
        <div className="viewitems">
            {items.map((item, index) => {
                if (item.productId === itemId) {
                    count++;
                    const Wrap = isAdultItem(item) ? AdultGate : React.Fragment;
                    return (<Wrap key={index}>
                        <div className='bk' key={index}>
                            <div className="grid-items">
                                <div className="slider">
                                    {realImages(item).length > 1 && (<>
                                    <button type="button" className="prev" aria-label="Previous image" onClick={() => prevSlide(item)}>
                                        &#10094;
                                    </button>
                                    <button type="button" className="next" aria-label="Next image" onClick={() => nextSlide(item)}>
                                        &#10095;
                                    </button>
                                    </>)}
                                    {realImages(item).length === 0 && (
                                        <img alt={item.productName} className="slide active2" src={placeholderFor(item)} />
                                    )}
                                    {item.productImg && item.productImg.map((image, index) => (
                                        image !== "" && (
                                            <img key={index} alt={`${item.productName} (${index + 1} of ${item.productImg.filter((img) => img).length})`} className={index === currentIndex ? 'slide active2' : 'slide'} src={image} loading={index === 0 ? 'eager' : 'lazy'} decoding="async" onError={(e) => { e.target.onerror = null; e.target.src = placeholderFor(item); }} />
                                        )
                                    ))}
                                </div>
                                <div className="center-stage">
                                    <div className=""><h1 className="product-title">{item.productName}</h1></div>
                                    {item.suspicious && (
                                        <div className="sus-warning" role="note">
                                            <strong>Our team has flagged this product as suspicious.</strong>
                                            <span>{item.suspiciousNote || 'Our team is reviewing this listing.'} Think twice before you buy it.</span>
                                        </div>
                                    )}
                                    <div>
                                        <small>Brand: <Link to={`/search?query=${item.productBrand}`}>{item.productBrand || "None"}</Link> &nbsp;&nbsp;
                                            {loggedInUser === "admin" ? <Link to={`/edit?myid=${item.productId}`}><GrFormEdit style={{ color: "black" }} /></Link> : ""}</small> &nbsp;&nbsp;&nbsp;
                                    </div>
                                    <div className="fg">
                                        <b>
                                            <div className="hidden">{abc = ratingMerge || item.productRatings}</div>
                                            {[...Array(Math.floor(abc))].map((_, index) => (
                                                <FaStar key={index} className='color-stars' />
                                            ))}
                                            {abc % 1 !== 0 && <FaStarHalfAlt key="half" className='color-stars' />}
                                            {[...Array(5 - Math.ceil(abc))].map((_, index) => (
                                                <FaRegStar key={index} className='color-stars' />
                                            ))} &nbsp;
                                            {abc ? parseFloat(abc).toFixed(1) : "0"} <br />
                                            
                                        </b>
                                        <span>
                                            <IoMdChatboxes /> {comments.length === 1 ? comments.length + " review" : comments.length + " reviews"}
                                        </span>
                                        <span>
                                            <FcSalesPerformance /> {(item.productPrice.toLocaleString()[0] * Math.max(item.shippingFee.toLocaleString()[0], 2) * Math.pow(2, Math.max(comments.length, 2))) || 5}  orders
                                        </span>
                                    </div>
                                    <div className="dfffa">{item.productAvailability ? <span style={{ color: "green" }}><FaCheck /> In Stock</span> : <span style={{ color: "red" }}><FcCancel />Unavailable</span>}</div>
                                    <h3>Description</h3>
                                    <div className="dfffa">
                                        <p>{item.productDescription} <br />
                                            {
                                                item.aboutItem && item.aboutItem !== item.productDescription ?
                                                    <span className="dfffa" dangerouslySetInnerHTML={{ __html: item.aboutItem }} /> : null
                                            }
                                        </p>
                                    </div>
                                </div>
                                <div className="emptiestone"></div>
                                <div className="salesbox">
                                    <p className="myprice">
                                        {item.productPrice ? "₦" + item.productPrice.toLocaleString() : "Unavailable"}
                                        <i className="shadow">Price of item</i>
                                    </p>
                                    <p className="myprice">
                                        {item.shippingFee ? "₦" + item.shippingFee.toLocaleString() : "Free"}
                                        <i className="shadow">Shipping Fee</i>
                                        <i className="shadow">
                                            {
                                                item.shippingFee.toLocaleString()[0] === "0" ? "Domestic Shipping - Nigeria" : item.shippingFee.toLocaleString()[0] === "1" ? "International Shipping - United States" : item.shippingFee.toLocaleString()[0] === "2" ? "International Shipping - China" : item.shippingFee.toLocaleString()[0] === "3" ? "International Shipping - Germany" : item.shippingFee.toLocaleString()[0] === "4" ? "International Shipping - India" :
                                                    item.shippingFee.toLocaleString()[0] === "5" ? "International Shipping - United Kingdom" : item.shippingFee.toLocaleString()[0] === "6" ? "International Shipping - Australia" : item.shippingFee.toLocaleString()[0] === "7" ? "Yet another condition" : item.shippingFee.toLocaleString()[0] === "8" ? "International Shipping - United States" : item.shippingFee.toLocaleString()[0] === "9" ? "International Shipping - India" : "Domestic Shipping - Nigeria"
                                            }
                                        </i>

                                    </p>
                                    <p className="counter" role="group" aria-label="Quantity">
                                        <button type="button" className="decrement" aria-label="Decrease quantity" disabled={selectedValue <= 1} onClick={selectedValue > 1 ? () => setSelectedValue(selectedValue - 1) : null}>-</button>
                                        <span className="value" aria-live="polite">{selectedValue}</span>
                                        <button type="button" className="increment" aria-label="Increase quantity" onClick={() => setSelectedValue(selectedValue + 1)}>+</button>
                                    </p>
                                    <button className={`button ${alternate ? 'add-to-cart' : 'item-added'}`} onClick={alternate ? () => addContent() : () => removeContent()}>{alternate ? "Add to Cart" : "Item added"}</button>
                                    <span className={errorMessage ? 'error-message' : ''} role="status" aria-live="polite">
                                        {errorMessage}
                                    </span>
                                    <br />
                                    <button className="button button-buy" onClick={handleBuyNowClick}>Buy Now</button>
                                    <br />
                                    <div className="purch-info">
                                        <p><TiWarning /> Sales taxes may apply at checkout</p>
                                        <p><TbTruckDelivery /> Expected delivery Date: {getDeliveryDate(item)}</p>
                                        <p><FaStarOfDavid /> Full warranty on all purchases</p>
                                        <p><FaLock /> Secure Payment</p>
                                    </div>
                                    

                                </div>
                            </div>
                            <div className="img-group-padd">
                                {
                                    (() => {
                                        if (item.itemImage && item.itemImage.length > 0) {
                                            let imageElements = [];
                                            for (let i = 0; i < item.itemImage.length; i++) {
                                                imageElements.push(
                                                    <img key={i} className="img-size2" src={item.itemImage[i]} alt="" loading="lazy" decoding="async" />
                                                );
                                            }
                                            return imageElements;
                                        }
                                        else {
                                            return null
                                        }
                                    })()
                                }
                            </div>
                            <section>
                                <div className="cmmt-section">
                                    <center><h2 className="comment-heading">Leave a comment</h2></center>
                                    <form className="comment-form" onSubmit={handleComment}>
                                        <label htmlFor="review-text" className="sr-only">Your review</label>
                                        <textarea className="tx-ar"
                                            id="review-text"
                                            value={comment}
                                            maxLength={850}
                                            required
                                            minLength={15}
                                            onChange={(e) => setComment(e.target.value)}
                                            placeholder="Enter your comment...."
                                        ></textarea>
                                        <div className="rating-container" role="group" aria-label="Rate this item">
                                            <span aria-hidden="true">Rate this item:</span>
                                            {[...Array(5)].map((_, index) => (
                                                <button type="button" key={index}
                                                    className={`rating-star ${index < rating ? 'active' : ''}`}
                                                    aria-label={`${index + 1} star${index ? 's' : ''}`}
                                                    aria-pressed={Math.round(rating) === index + 1}
                                                    onClick={() => setRating(index + 1)}
                                                ><FaStar aria-hidden="true" /></button>
                                            ))}
                                        </div>
                                        <button className="button" type="submit">Submit</button>
                                    </form>

                                    {errorMessage2 && <p className="error-glow">{errorMessage2}</p>}
                                    <div className="cmmt-section">
                                        {comments && comments.length > 0 ? (
                                            <>
                                                <h2>Users Reviews</h2>
                                                <div>
                                                    {comments
                                                        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)) // Sort comments by date
                                                        .slice(0, displayedComments)
                                                        .map((comment, index) => (
                                                            <div key={index}>
                                                                <div className="container-comments">
                                                                    <div className="fl">
                                                                        <p><b>{comment.loggedInUser}</b></p>
                                                                        <b>
                                                                            {[...Array(Math.floor(comment.rating))].map((_, index) => (
                                                                                <FaStar key={index} className='color-stars' />
                                                                            ))}
                                                                            {comment.rating % 1 !== 0 && <FaStarHalfAlt key="half" className='color-stars' />}
                                                                            {[...Array(5 - Math.ceil(comment.rating))].map((_, index) => (
                                                                                <FaRegStar key={index} className='color-stars' />
                                                                            ))} &nbsp;
                                                                        </b>
                                                                    </div>
                                                                    <p>{comment.comment}</p>
                                                                    <p className="small-date">{`${new Date(comment.createdAt).toDateString()}`}</p>
                                                                </div>
                                                                <br />
                                                            </div>
                                                        ))}
                                                </div>
                                                {comments.length > displayedComments && (
                                                    <button className="button spt-btton" onClick={handleReadMore}>More comments</button>
                                                )}
                                            </>
                                        ) : (
                                            <div className="comment-section">
                                                <h2 className="comment-heading">No Reviews yet</h2>
                                                <p className="comment-description">Share your thoughts on this product. Your feedback is valuable!</p>
                                            </div>

                                        )}
                                    </div>
                                </div>
                            </section>
                            <Recomm />
                        </div>
                    </Wrap>)
                }
                else { return null; }
            })}
            {
                count === 0 ? <div className="item-not-found-container">
                    <div className="item-not-found-content">
                        <h2>Item does not exist</h2>
                        <p>We couldn't find the item you're looking for.</p>
                    </div>
                </div> : null
            }

        </div>
    )
}
export default Items
