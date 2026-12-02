import React, { useState, useEffect } from 'react';
import { FALLBACK_IMG } from '../data/mockData';

export default function SafeImage({
  src,
  alt = 'Sport rasmi',
  className = 'w-full h-44 object-cover rounded-xl',
  fallback = FALLBACK_IMG,
}) {
  const [imgSrc, setImgSrc] = useState(src || fallback);

  useEffect(() => {
    setImgSrc(src || fallback);
  }, [src, fallback]);

  return (
    <img
      src={imgSrc}
      alt={alt}
      loading="lazy"
      onError={() => {
        if (imgSrc !== fallback) {
          setImgSrc(fallback);
        }
      }}
      className={className}
    />
  );
}
