// Draws a simple picture for products that have no photo, so every card has an image.
const cache = new Map();

const hash = (text) => {
    let h = 0;
    for (let i = 0; i < text.length; i += 1) h = (h * 31 + text.charCodeAt(i)) >>> 0;
    return h;
};

const escapeXml = (text) => String(text)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const placeholderFor = (item = {}) => {
    const key = item.productId || item.productName || 'item';
    if (cache.has(key)) return cache.get(key);
    const hue = hash(key) % 360;
    const words = String(item.productName || 'Buyverse').replace(/[^A-Za-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
    const initials = ((words[0] || 'B')[0] + ((words[1] || '')[0] || '')).toUpperCase();
    const label = escapeXml((item.productSubCategory || 'Buyverse').slice(0, 28));
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">`
        + `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">`
        + `<stop offset="0" stop-color="hsl(${hue},70%,92%)"/><stop offset="1" stop-color="hsl(${(hue + 40) % 360},65%,82%)"/>`
        + `</linearGradient></defs>`
        + `<rect width="400" height="400" fill="url(#g)"/>`
        + `<circle cx="200" cy="175" r="92" fill="hsl(${hue},45%,98%)" opacity="0.9"/>`
        + `<text x="200" y="205" text-anchor="middle" font-family="Arial, sans-serif" font-size="88" font-weight="700" fill="hsl(${hue},45%,32%)">${escapeXml(initials)}</text>`
        + `<text x="200" y="330" text-anchor="middle" font-family="Arial, sans-serif" font-size="24" font-weight="600" fill="hsl(${hue},40%,28%)">${label}</text>`
        + `</svg>`;
    const uri = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
    cache.set(key, uri);
    return uri;
};

export const realImages = (item = {}) => (item.productImg || []).filter((img) => img && String(img).trim());
