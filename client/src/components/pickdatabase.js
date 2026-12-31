import { useState, useEffect } from 'react';
import axios from 'axios';
import { refreshPrice } from './pricing';
import { hasAdultAccess, isAdultItem } from './adult';
const loggedInUser = localStorage.getItem('loggedInUser');

const SERVER_URL = process.env.REACT_APP_SERVER_URL || 'http://localhost:4000';

// One catalogue request per page load, shared by every section that needs it.
let itemsCache = null;
let itemsRequest = null;
const loadItems = () => {
    if (!itemsRequest) {
        const extra = import('../resources/catalogExtra.json')
            .then((mod) => mod.default || mod)
            .then((list) => (hasAdultAccess() ? list : list.filter((item) => !isAdultItem(item))))
            .catch(() => []);
        itemsRequest = Promise.all([axios.post(`${SERVER_URL}/paste`), extra])
            .then(([response, extraItems]) => {
                const rawItems = Array.isArray(response.data) ? response.data : [];
                // A database record with the same id replaces a built-in item; hidden records remove it.
                const ids = new Set(rawItems.map((item) => item.productId));
                const dbItems = rawItems.filter((item) => !item.hidden).map(refreshPrice);
                const merged = dbItems.concat(extraItems.filter((item) => !ids.has(item.productId)));
                itemsCache = merged;
                return merged;
            })
            .catch((error) => {
                itemsRequest = null;
                throw error;
            });
    }
    return itemsRequest;
};

// Sections that mount together share one user request instead of sending one each.
let userRequest = null;
const loadUser = () => {
    if (!userRequest) {
        userRequest = axios.get(`${SERVER_URL}/cart/buy?myusername=${loggedInUser}`);
        userRequest.then(() => { userRequest = null; }, () => { userRequest = null; });
    }
    return userRequest;
};

export const reloadItems = () => {
    itemsCache = null;
    itemsRequest = null;
    return loadItems();
};

const useFetchItems = () => {
    const [items, setItems] = useState(itemsCache || []);
    const [loading, setLoading] = useState(!itemsCache);
    const [error, setError] = useState(null);
    const [user, setUserDetails] = useState([]);

    useEffect(() => {
        let active = true;
        const fetchData = async () => {
            try {
                const data = await loadItems();
                if (!active) return;
                setItems(data);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching items:', error);
                if (!active) return;
                setError(error);
                setLoading(false);
            }
        };

        const getUser = async () => {
            if(loggedInUser){
                try {
                    const response = await loadUser();
                    if (!active) return;
                    setUserDetails(response.data);
                }
                catch (error) {
                    console.log(error)
                    if (!active) return;
                    setError(error);
                    setLoading(false);
                }
            }
        }
        getUser()

        fetchData();
        return () => { active = false; };
    }, []);

    return { items, loading, error, user };
};

export default useFetchItems;
