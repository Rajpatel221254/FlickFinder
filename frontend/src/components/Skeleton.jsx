import React from 'react';
import './Skeleton.css';

export const MovieCardSkeleton = () => {
  return (
    <div className="skeleton-card">
      <div className="skeleton-image"></div>
      <div className="skeleton-text skeleton-title"></div>
      <div className="skeleton-text skeleton-meta"></div>
    </div>
  );
};

export const MovieRowSkeleton = () => {
  return (
    <div className="skeleton-row-container">
      <div className="skeleton-text skeleton-row-title"></div>
      <div className="skeleton-row">
        {[...Array(5)].map((_, i) => (
          <MovieCardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
};
