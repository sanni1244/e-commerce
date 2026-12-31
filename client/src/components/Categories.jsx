import React, { useState } from 'react';
import { Cat1 } from "../resources/categories";
import { Link } from 'react-router-dom';
import { hasAdultAccess, ADULT_DEPT } from './adult';

const Categories = () => {
    const [activeIndex, setActiveIndex] = useState(null);

    const toggleSubcategories = (index) => {
        setActiveIndex((prevIndex) => (prevIndex === index ? null : index));
    };

    return (
        <div className='CategoryContainer'>
            <div className='ffs'>
                {Cat1.filter((category) => category.Department !== ADULT_DEPT || hasAdultAccess()).map((category, index) => (
                    <div key={category.Department} className={`category ${activeIndex === index ? 'active' : ''}`}>
                        <h3>
                            <button type="button" className="cat-toggle"
                                aria-expanded={activeIndex === index}
                                aria-controls={`cat-sub-${index}`}
                                onClick={() => toggleSubcategories(index)}>
                                {category.Department}
                            </button>
                        </h3>
                        <ul id={`cat-sub-${index}`} className={`sub-menu ${activeIndex === index ? 'active' : ''}`}>
                            {category.SubCategories.map((subCategory, subIndex) => (
                                <li className='sublinkclass' key={subIndex}>
                                    <Link to={`/products?subcat=${encodeURIComponent(subCategory)}`}
                                        tabIndex={activeIndex === index ? 0 : -1}>
                                        {subCategory}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Categories;
