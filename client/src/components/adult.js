import React from 'react';
import { Link } from 'react-router-dom';

export const ADULT_DEPT = 'Adults Only (18+)';
export const ADULT_SUBS = ['Adult toys', 'Lingerie and costumes', 'Sexual wellness', 'Couples games'];

const keyFor = (user) => `adultEnabled:${user}`;
const currentUser = () => {
    try { return localStorage.getItem('loggedInUser'); } catch (e) { return null; }
};

export const isAdultItem = (item) => !!item && (item.adultOnly || item.productCategory === ADULT_DEPT);

// Adult products show only for a signed-in user who turned them on in Settings.
export const hasAdultAccess = () => {
    const user = currentUser();
    if (!user) return false;
    try { return localStorage.getItem(keyFor(user)) === 'yes'; } catch (e) { return false; }
};

export const setAdultAccess = (on) => {
    const user = currentUser();
    if (!user) return;
    try {
        if (on) localStorage.setItem(keyFor(user), 'yes');
        else localStorage.removeItem(keyFor(user));
    } catch (e) { /* storage unavailable */ }
};

export const withoutAdult = (list) => (list || []).filter((item) => !isAdultItem(item));

export const AdultGate = ({ children }) => {
    if (hasAdultAccess()) return children || null;
    const signedIn = !!currentUser();
    return (
        <div className="adult-gate">
            <div className="adult-gate-card">
                <p className="adult-gate-badge">18+</p>
                <h1>This section is for adults</h1>
                {signedIn
                    ? <p>Turn on “Show adult (18+) products” in your profile Settings to see this section.</p>
                    : <p>Sign in, then turn on “Show adult (18+) products” in your profile Settings to see this section.</p>}
                <div className="adult-gate-actions">
                    <Link to={signedIn ? '/profile' : '/login'} className="button">{signedIn ? 'Open Settings' : 'Sign in'}</Link>
                    <Link to="/" className="adult-gate-leave">Take me back</Link>
                </div>
            </div>
        </div>
    );
};
