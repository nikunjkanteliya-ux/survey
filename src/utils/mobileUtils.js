import { useEffect, useState } from 'react';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';

/**
 * Mobile Detection and Responsive Utilities
 */

/**
 * Hook to detect if device is mobile
 * @returns {boolean} - True if mobile device
 */
export function useIsMobile() {
  const theme = useTheme();
  return useMediaQuery(theme.breakpoints.down('sm'));
}

/**
 * Hook to detect if device is tablet
 * @returns {boolean} - True if tablet device
 */
export function useIsTablet() {
  const theme = useTheme();
  return useMediaQuery(theme.breakpoints.between('sm', 'md'));
}

/**
 * Hook to detect device type
 * @returns {string} - 'mobile', 'tablet', or 'desktop'
 */
export function useDeviceType() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));
  
  if (isMobile) return 'mobile';
  if (isTablet) return 'tablet';
  return 'desktop';
}

/**
 * Hook to detect screen orientation
 * @returns {string} - 'portrait' or 'landscape'
 */
export function useOrientation() {
  const [orientation, setOrientation] = useState(
    window.innerHeight > window.innerWidth ? 'portrait' : 'landscape'
  );

  useEffect(() => {
    const handleResize = () => {
      setOrientation(
        window.innerHeight > window.innerWidth ? 'portrait' : 'landscape'
      );
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return orientation;
}

/**
 * Hook to detect if device supports touch
 * @returns {boolean} - True if touch is supported
 */
export function useIsTouchDevice() {
  return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
}

/**
 * Hook to get viewport dimensions
 * @returns {Object} - { width, height }
 */
export function useViewport() {
  const [viewport, setViewport] = useState({
    width: window.innerWidth,
    height: window.innerHeight
  });

  useEffect(() => {
    const handleResize = () => {
      setViewport({
        width: window.innerWidth,
        height: window.innerHeight
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return viewport;
}

/**
 * Get responsive spacing based on device type
 * @param {string} deviceType - Device type
 * @returns {number} - Spacing value
 */
export function getResponsiveSpacing(deviceType) {
  const spacingMap = {
    mobile: 2,
    tablet: 3,
    desktop: 4
  };
  return spacingMap[deviceType] || 3;
}

/**
 * Get responsive font size based on device type
 * @param {string} variant - Typography variant
 * @param {string} deviceType - Device type
 * @returns {string} - Font size
 */
export function getResponsiveFontSize(variant, deviceType) {
  const fontSizeMap = {
    h1: { mobile: '2rem', tablet: '2.5rem', desktop: '3rem' },
    h2: { mobile: '1.75rem', tablet: '2rem', desktop: '2.5rem' },
    h3: { mobile: '1.5rem', tablet: '1.75rem', desktop: '2rem' },
    h4: { mobile: '1.25rem', tablet: '1.5rem', desktop: '1.75rem' },
    h5: { mobile: '1.125rem', tablet: '1.25rem', desktop: '1.5rem' },
    h6: { mobile: '1rem', tablet: '1.125rem', desktop: '1.25rem' },
    body1: { mobile: '0.875rem', tablet: '1rem', desktop: '1rem' },
    body2: { mobile: '0.75rem', tablet: '0.875rem', desktop: '0.875rem' }
  };

  return fontSizeMap[variant]?.[deviceType] || '1rem';
}

/**
 * Check if device is in standalone mode (PWA)
 * @returns {boolean} - True if standalone
 */
export function isStandalone() {
  return window.matchMedia('(display-mode: standalone)').matches ||
         window.navigator.standalone === true;
}

/**
 * Get safe area insets for notched devices
 * @returns {Object} - { top, right, bottom, left }
 */
export function getSafeAreaInsets() {
  const style = getComputedStyle(document.documentElement);
  
  return {
    top: parseInt(style.getPropertyValue('--sat') || '0'),
    right: parseInt(style.getPropertyValue('--sar') || '0'),
    bottom: parseInt(style.getPropertyValue('--sab') || '0'),
    left: parseInt(style.getPropertyValue('--sal') || '0')
  };
}

/**
 * Detect if device has notch
 * @returns {boolean} - True if device has notch
 */
export function hasNotch() {
  const insets = getSafeAreaInsets();
  return insets.top > 20 || insets.bottom > 20;
}

/**
 * Mobile-optimized table configuration
 * @param {boolean} isMobile - Is mobile device
 * @returns {Object} - Table configuration
 */
export function getMobileTableConfig(isMobile) {
  return {
    enableColumnResizing: !isMobile,
    enableColumnOrdering: !isMobile,
    enablePinning: !isMobile,
    enableRowVirtualization: isMobile,
    muiTableBodyCellProps: {
      sx: {
        fontSize: isMobile ? '0.75rem' : '0.875rem',
        padding: isMobile ? '8px' : '16px'
      }
    },
    muiTableHeadCellProps: {
      sx: {
        fontSize: isMobile ? '0.75rem' : '0.875rem',
        padding: isMobile ? '8px' : '16px'
      }
    }
  };
}

/**
 * Request fullscreen mode
 * @param {HTMLElement} element - Element to make fullscreen
 */
export function requestFullscreen(element = document.documentElement) {
  if (element.requestFullscreen) {
    element.requestFullscreen();
  } else if (element.webkitRequestFullscreen) {
    element.webkitRequestFullscreen();
  } else if (element.mozRequestFullScreen) {
    element.mozRequestFullScreen();
  } else if (element.msRequestFullscreen) {
    element.msRequestFullscreen();
  }
}

/**
 * Exit fullscreen mode
 */
export function exitFullscreen() {
  if (document.exitFullscreen) {
    document.exitFullscreen();
  } else if (document.webkitExitFullscreen) {
    document.webkitExitFullscreen();
  } else if (document.mozCancelFullScreen) {
    document.mozCancelFullScreen();
  } else if (document.msExitFullscreen) {
    document.msExitFullscreen();
  }
}

/**
 * Vibrate device (mobile only)
 * @param {number|Array} pattern - Vibration pattern in ms
 */
export function vibrate(pattern = 200) {
  if ('vibrate' in navigator) {
    navigator.vibrate(pattern);
  }
}

/**
 * Lock screen orientation (mobile only)
 * @param {string} orientation - 'portrait' or 'landscape'
 */
export async function lockOrientation(orientation) {
  if (screen.orientation && screen.orientation.lock) {
    try {
      await screen.orientation.lock(orientation);
    } catch (error) {
      console.warn('Orientation lock failed:', error);
    }
  }
}

/**
 * Unlock screen orientation
 */
export function unlockOrientation() {
  if (screen.orientation && screen.orientation.unlock) {
    screen.orientation.unlock();
  }
}

/**
 * Prevent zoom on mobile
 */
export function preventZoom() {
  document.addEventListener('gesturestart', (e) => e.preventDefault());
  document.addEventListener('touchmove', (e) => {
    if (e.scale !== 1) {
      e.preventDefault();
    }
  }, { passive: false });
}

/**
 * Enable pull-to-refresh
 * @param {Function} onRefresh - Refresh callback
 */
export function enablePullToRefresh(onRefresh) {
  let startY = 0;
  let currentY = 0;
  let pulling = false;

  const handleTouchStart = (e) => {
    if (window.scrollY === 0) {
      startY = e.touches[0].pageY;
      pulling = true;
    }
  };

  const handleTouchMove = (e) => {
    if (!pulling) return;
    currentY = e.touches[0].pageY;
    
    if (currentY - startY > 100) {
      pulling = false;
      onRefresh();
    }
  };

  const handleTouchEnd = () => {
    pulling = false;
  };

  document.addEventListener('touchstart', handleTouchStart);
  document.addEventListener('touchmove', handleTouchMove);
  document.addEventListener('touchend', handleTouchEnd);

  return () => {
    document.removeEventListener('touchstart', handleTouchStart);
    document.removeEventListener('touchmove', handleTouchMove);
    document.removeEventListener('touchend', handleTouchEnd);
  };
}
