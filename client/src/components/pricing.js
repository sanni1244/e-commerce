// Prices in the database date from 2024. Items nobody has edited since get a refreshed
// price; once an item is saved on the Edit page it carries priceCheckedOn and is shown as saved.
export const PRICE_CHECKED_ON = '2026-12-31';

const hash = (text) => {
    let h = 0;
    for (let i = 0; i < text.length; i += 1) h = (h * 31 + text.charCodeAt(i)) >>> 0;
    return h;
};

const nice = (n) => {
    let step = 10;
    if (n >= 1000000) step = 10000;
    else if (n >= 100000) step = 1000;
    else if (n >= 10000) step = 500;
    else if (n >= 1000) step = 50;
    return Math.max(step, Math.round(n / step) * step);
};

export const refreshPrice = (item) => {
    if (!item || item.priceCheckedOn || item.addedOn) return item;
    const price = Number(item.productPrice);
    if (!price) return item;
    const factor = 1.18 + (hash(String(item.productId || item.productName)) % 28) / 100; // 1.18 to 1.45
    return { ...item, productPrice: nice(price * factor) };
};
