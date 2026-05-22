import React, { memo } from 'react';

/**
 * Performance-optimized image (Vite SPA — no Next.js Image).
 */
function OptimizedImage({
  src,
  alt = '',
  className = '',
  loading = 'lazy',
  fetchPriority,
  sizes,
  width,
  height,
  ...rest
}) {
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      sizes={sizes}
      width={width}
      height={height}
      {...rest}
    />
  );
}

export default memo(OptimizedImage);
