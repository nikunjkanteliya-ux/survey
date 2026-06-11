import { lazy, Suspense } from 'react';
import { CircularProgress, Box } from '@mui/material';

/**
 * Performance Optimization Utilities
 */

/**
 * Lazy load component with loading fallback
 * @param {Function} importFunc - Dynamic import function
 * @param {Component} fallback - Loading fallback component
 * @returns {Component} - Lazy loaded component
 */
export function lazyLoad(importFunc, fallback = null) {
  const LazyComponent = lazy(importFunc);
  
  const LoadingFallback = fallback || (
    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}>
      <CircularProgress />
    </Box>
  );

  return (props) => (
    <Suspense fallback={LoadingFallback}>
      <LazyComponent {...props} />
    </Suspense>
  );
}

/**
 * Debounce function
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in ms
 * @returns {Function} - Debounced function
 */
export function debounce(func, wait = 300) {
  let timeout;
  
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

/**
 * Throttle function
 * @param {Function} func - Function to throttle
 * @param {number} limit - Time limit in ms
 * @returns {Function} - Throttled function
 */
export function throttle(func, limit = 300) {
  let inThrottle;
  
  return function executedFunction(...args) {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

/**
 * Memoize function results
 * @param {Function} func - Function to memoize
 * @returns {Function} - Memoized function
 */
export function memoize(func) {
  const cache = new Map();
  
  return function memoized(...args) {
    const key = JSON.stringify(args);
    
    if (cache.has(key)) {
      return cache.get(key);
    }
    
    const result = func(...args);
    cache.set(key, result);
    
    return result;
  };
}

/**
 * Batch multiple function calls
 * @param {Function} func - Function to batch
 * @param {number} wait - Wait time in ms
 * @returns {Function} - Batched function
 */
export function batchCalls(func, wait = 100) {
  let queue = [];
  let timeout;

  return function batched(item) {
    queue.push(item);

    clearTimeout(timeout);
    timeout = setTimeout(() => {
      func(queue);
      queue = [];
    }, wait);
  };
}

/**
 * Preload image
 * @param {string} src - Image source
 * @returns {Promise} - Promise that resolves when image is loaded
 */
export function preloadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

/**
 * Preload multiple images
 * @param {Array} sources - Array of image sources
 * @returns {Promise} - Promise that resolves when all images are loaded
 */
export function preloadImages(sources) {
  return Promise.all(sources.map(preloadImage));
}

/**
 * Compress image
 * @param {File} file - Image file
 * @param {Object} options - Compression options
 * @returns {Promise} - Promise that resolves with compressed blob
 */
export function compressImage(file, options = {}) {
  const {
    maxWidth = 1920,
    maxHeight = 1080,
    quality = 0.8,
    type = 'image/jpeg'
  } = options;

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      const img = new Image();
      
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let { width, height } = img;

        // Calculate new dimensions
        if (width > maxWidth) {
          height = (height * maxWidth) / width;
          width = maxWidth;
        }
        
        if (height > maxHeight) {
          width = (width * maxHeight) / height;
          height = maxHeight;
        }

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        canvas.toBlob(resolve, type, quality);
      };

      img.onerror = reject;
      img.src = e.target.result;
    };

    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/**
 * Virtual scroll configuration
 * @param {number} itemHeight - Height of each item
 * @param {number} containerHeight - Height of container
 * @returns {Object} - Virtual scroll config
 */
export function getVirtualScrollConfig(itemHeight, containerHeight) {
  const visibleItems = Math.ceil(containerHeight / itemHeight);
  const bufferItems = 5;

  return {
    itemHeight,
    visibleItems,
    bufferItems,
    totalVisible: visibleItems + (bufferItems * 2)
  };
}

/**
 * Calculate visible items for virtual scrolling
 * @param {number} scrollTop - Current scroll position
 * @param {Object} config - Virtual scroll config
 * @returns {Object} - Start and end indices
 */
export function getVisibleRange(scrollTop, config) {
  const { itemHeight, bufferItems, totalVisible } = config;
  
  const startIndex = Math.max(0, Math.floor(scrollTop / itemHeight) - bufferItems);
  const endIndex = startIndex + totalVisible;

  return { startIndex, endIndex };
}

/**
 * Request idle callback wrapper
 * @param {Function} callback - Callback function
 * @param {Object} options - Options
 * @returns {number} - Request ID
 */
export function requestIdleCallback(callback, options = {}) {
  if ('requestIdleCallback' in window) {
    return window.requestIdleCallback(callback, options);
  }
  
  // Fallback for browsers that don't support requestIdleCallback
  return setTimeout(() => {
    const start = Date.now();
    callback({
      didTimeout: false,
      timeRemaining: () => Math.max(0, 50 - (Date.now() - start))
    });
  }, 1);
}

/**
 * Cancel idle callback
 * @param {number} id - Request ID
 */
export function cancelIdleCallback(id) {
  if ('cancelIdleCallback' in window) {
    window.cancelIdleCallback(id);
  } else {
    clearTimeout(id);
  }
}

/**
 * Measure component render time
 * @param {string} componentName - Component name
 * @param {Function} callback - Callback after measurement
 */
export function measureRenderTime(componentName, callback) {
  const startTime = performance.now();
  
  return () => {
    const endTime = performance.now();
    const renderTime = endTime - startTime;
    
    console.log(`${componentName} render time: ${renderTime.toFixed(2)}ms`);
    
    if (callback) {
      callback(renderTime);
    }
  };
}

/**
 * Check if element is in viewport
 * @param {HTMLElement} element - Element to check
 * @param {number} threshold - Threshold percentage (0-1)
 * @returns {boolean} - True if in viewport
 */
export function isInViewport(element, threshold = 0) {
  const rect = element.getBoundingClientRect();
  const windowHeight = window.innerHeight || document.documentElement.clientHeight;
  const windowWidth = window.innerWidth || document.documentElement.clientWidth;

  const vertInView = (rect.top <= windowHeight) && ((rect.top + rect.height) >= 0);
  const horInView = (rect.left <= windowWidth) && ((rect.left + rect.width) >= 0);

  return vertInView && horInView;
}

/**
 * Intersection Observer wrapper for lazy loading
 * @param {Function} callback - Callback when element is visible
 * @param {Object} options - Observer options
 * @returns {IntersectionObserver} - Observer instance
 */
export function createLazyLoadObserver(callback, options = {}) {
  const defaultOptions = {
    root: null,
    rootMargin: '50px',
    threshold: 0.01,
    ...options
  };

  return new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        callback(entry.target);
      }
    });
  }, defaultOptions);
}

/**
 * Web Worker wrapper
 * @param {Function} workerFunction - Function to run in worker
 * @returns {Object} - Worker interface
 */
export function createWebWorker(workerFunction) {
  const blob = new Blob([`(${workerFunction.toString()})()`], { type: 'application/javascript' });
  const workerUrl = URL.createObjectURL(blob);
  const worker = new Worker(workerUrl);

  return {
    postMessage: (data) => worker.postMessage(data),
    onMessage: (callback) => {
      worker.onmessage = (e) => callback(e.data);
    },
    terminate: () => {
      worker.terminate();
      URL.revokeObjectURL(workerUrl);
    }
  };
}

/**
 * Cache API wrapper
 */
export const CacheManager = {
  /**
   * Store data in cache
   * @param {string} key - Cache key
   * @param {any} data - Data to cache
   * @param {number} ttl - Time to live in ms
   */
  set(key, data, ttl = 3600000) {
    const item = {
      data,
      expiry: Date.now() + ttl
    };
    
    try {
      localStorage.setItem(`cache_${key}`, JSON.stringify(item));
    } catch (error) {
      console.warn('Cache set failed:', error);
    }
  },

  /**
   * Get data from cache
   * @param {string} key - Cache key
   * @returns {any} - Cached data or null
   */
  get(key) {
    try {
      const item = localStorage.getItem(`cache_${key}`);
      
      if (!item) return null;

      const parsed = JSON.parse(item);
      
      if (Date.now() > parsed.expiry) {
        this.remove(key);
        return null;
      }

      return parsed.data;
    } catch (error) {
      console.warn('Cache get failed:', error);
      return null;
    }
  },

  /**
   * Remove data from cache
   * @param {string} key - Cache key
   */
  remove(key) {
    try {
      localStorage.removeItem(`cache_${key}`);
    } catch (error) {
      console.warn('Cache remove failed:', error);
    }
  },

  /**
   * Clear all cache
   */
  clear() {
    try {
      Object.keys(localStorage)
        .filter(key => key.startsWith('cache_'))
        .forEach(key => localStorage.removeItem(key));
    } catch (error) {
      console.warn('Cache clear failed:', error);
    }
  }
};

/**
 * Performance monitoring
 */
export const PerformanceMonitor = {
  marks: new Map(),

  /**
   * Start performance mark
   * @param {string} name - Mark name
   */
  start(name) {
    this.marks.set(name, performance.now());
  },

  /**
   * End performance mark and log duration
   * @param {string} name - Mark name
   * @returns {number} - Duration in ms
   */
  end(name) {
    const startTime = this.marks.get(name);
    
    if (!startTime) {
      console.warn(`No start mark found for: ${name}`);
      return 0;
    }

    const duration = performance.now() - startTime;
    console.log(`${name}: ${duration.toFixed(2)}ms`);
    
    this.marks.delete(name);
    return duration;
  },

  /**
   * Get memory usage (if available)
   * @returns {Object} - Memory info
   */
  getMemoryUsage() {
    if (performance.memory) {
      return {
        usedJSHeapSize: (performance.memory.usedJSHeapSize / 1048576).toFixed(2) + ' MB',
        totalJSHeapSize: (performance.memory.totalJSHeapSize / 1048576).toFixed(2) + ' MB',
        jsHeapSizeLimit: (performance.memory.jsHeapSizeLimit / 1048576).toFixed(2) + ' MB'
      };
    }
    return null;
  }
};
