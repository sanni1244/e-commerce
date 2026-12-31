import { useState, useEffect } from 'react';
import axios from 'axios';

const SERVER_URL = process.env.REACT_APP_SERVER_URL || 'http://localhost:4000';
export const CART_EVENT = 'cart-updated';

// Checks the saved login once per page load; bcryptjs is only downloaded when someone is logged in.
let sessionChecked = false;
export const verifySession = (username, hash) => {
    if (!username || sessionChecked) return;
    sessionChecked = true;
    import('bcryptjs').then((mod) => {
        const bcrypt = mod.default || mod;
        bcrypt.compare(username, hash, (err, result) => {
            if (err) {
                console.error('Error comparing passwords:', err);
            } else if (!result) {
                window.location.href = '/login';
            }
        });
    });
};

export const notifyCartChanged = () => {
    window.dispatchEvent(new Event(CART_EVENT));
};

// Loads the cart once, then again only when the page changes or the cart is updated.
export const useCart = (username, refreshKey) => {
    const [cart, setCart] = useState([]);

    useEffect(() => {
        if (!username) {
            setCart([]);
            return undefined;
        }
        let active = true;
        const getCart = async () => {
            try {
                const response = await axios.get(`${SERVER_URL}/cart/buy`, { params: { myusername: username } });
                if (active) setCart(response.data);
            } catch (error) {
                console.error('Error fetching cart:', error);
            }
        };
        getCart();
        window.addEventListener(CART_EVENT, getCart);
        return () => {
            active = false;
            window.removeEventListener(CART_EVENT, getCart);
        };
    }, [username, refreshKey]);

    return cart;
};
