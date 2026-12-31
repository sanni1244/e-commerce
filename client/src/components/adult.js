import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export const ADULT_DEPT = 'Adults Only (18+)';
export const ADULT_SUBS = ['Adult toys', 'Lingerie and costumes', 'Sexual wellness', 'Couples games'];
const KEY = 'adultConsent';

export const isAdultItem = (item) => !!item && (item.adultOnly || item.productCategory === ADULT_DEPT);
export const hasAdultConsent = () => {
    try { return localStorage.getItem(KEY) === 'yes'; } catch (e) { return false; }
};
export const withoutAdult = (list) => (list || []).filter((item) => !isAdultItem(item));

export const AdultGate = ({ children }) => {
    const [ok, setOk] = useState(hasAdultConsent());
    if (ok) return children;
    return (
        <div className="adult-gate" role="dialog" aria-labelledby="adult-gate-title">
            <div className="adult-gate-card">
                <p className="adult-gate-badge">18+</p>
                <h1 id="adult-gate-title">This section is for adults</h1>
                <p>It lists adult toys, lingerie and sexual wellness products. You need to be 18 or older to view it.</p>
                <div className="adult-gate-actions">
                    <button type="button" className="button" onClick={() => {
                        try { localStorage.setItem(KEY, 'yes'); } catch (e) { /* storage unavailable */ }
                        setOk(true);
                    }}>I'm 18 or older</button>
                    <Link to="/" className="adult-gate-leave">Take me back</Link>
                </div>
            </div>
        </div>
    );
};
