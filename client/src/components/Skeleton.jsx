import React from 'react';

export const SkeletonCard = ({ wide }) => (
    <div className={`productCard sk-card${wide ? ' wider-container' : ''}`} aria-hidden="true">
        <div className="sk sk-img" />
        <div className="sk-body">
            <div className="sk sk-line" />
            <div className="sk sk-line sk-short" />
            <div className="sk-row">
                <div className="sk sk-line sk-stars" />
                <div className="sk sk-line sk-price" />
            </div>
        </div>
    </div>
);

export const SkeletonGrid = ({ count = 8, wide = false, title = false }) => (
    <div className="sk-wrap" role="status" aria-live="polite">
        <span className="sr-only">Loading products…</span>
        {title && <div className="sk sk-title" aria-hidden="true" />}
        <div className="showcasecontainer">
            {Array.from({ length: count }).map((_, i) => <SkeletonCard key={i} wide={wide} />)}
        </div>
    </div>
);

export const SkeletonDetail = () => (
    <div className="sk-detail" role="status" aria-live="polite">
        <span className="sr-only">Loading product…</span>
        <div className="sk sk-detail-img" aria-hidden="true" />
        <div className="sk-detail-info" aria-hidden="true">
            <div className="sk sk-title" />
            <div className="sk sk-line sk-short" />
            <div className="sk sk-line" />
            <div className="sk sk-line" />
            <div className="sk sk-line sk-short" />
            <div className="sk sk-block" />
        </div>
    </div>
);

export const SkeletonList = ({ count = 3 }) => (
    <div className="sk-list" role="status" aria-live="polite">
        <span className="sr-only">Loading…</span>
        {Array.from({ length: count }).map((_, i) => (
            <div className="sk-list-row" key={i} aria-hidden="true">
                <div className="sk sk-thumb" />
                <div className="sk-list-text">
                    <div className="sk sk-line" />
                    <div className="sk sk-line sk-short" />
                </div>
            </div>
        ))}
    </div>
);

export const SkeletonPage = () => (
    <div className="sk-page">
        <SkeletonGrid count={8} title />
    </div>
);
