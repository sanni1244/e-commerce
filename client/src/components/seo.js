export const SITE_URL = 'https://rizzstore.vercel.app';
export const DEFAULT_DESCRIPTION = 'Buyverse by Rizz Store: shop fashion, phones, laptops, gaming gear, drinks and groceries online in Nigeria, with prices in naira.';

const setMeta = (attr, key, content) => {
    let tag = document.head.querySelector(`meta[${attr}="${key}"]`);
    if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attr, key);
        document.head.appendChild(tag);
    }
    tag.setAttribute('content', content);
};

export const setCanonical = (path) => {
    let link = document.head.querySelector('link[rel="canonical"]');
    if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', 'canonical');
        document.head.appendChild(link);
    }
    link.setAttribute('href', SITE_URL + path);
    setMeta('property', 'og:url', SITE_URL + path);
};

export const setDescription = (description) => {
    const text = (description || DEFAULT_DESCRIPTION).replace(/\s+/g, ' ').trim().slice(0, 160);
    setMeta('name', 'description', text);
    setMeta('property', 'og:description', text);
    setMeta('name', 'twitter:description', text);
};

export const setSocialTitle = (title) => {
    setMeta('property', 'og:title', title);
    setMeta('name', 'twitter:title', title);
};

export const setSocialImage = (url) => {
    const image = url || `${SITE_URL}/og-image.jpg`;
    setMeta('property', 'og:image', image);
    setMeta('name', 'twitter:image', image);
};

export const setJsonLd = (id, data) => {
    let script = document.getElementById(id);
    if (!data) {
        if (script) script.remove();
        return;
    }
    if (!script) {
        script = document.createElement('script');
        script.type = 'application/ld+json';
        script.id = id;
        document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(data);
};
