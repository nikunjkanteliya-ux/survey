import { useEffect, useRef, useCallback, useState } from 'react';

/**
 * useAutosave Hook
 * 
 * Provides real-time autosave functionality with debouncing
 * 
 * @param {Function} saveFunction - Async function to save data
 * @param {any} data - Data to save
 * @param {Object} options - Configuration options
 * @param {number} options.delay - Debounce delay in ms (default: 2000)
 * @param {boolean} options.enabled - Enable/disable autosave (default: true)
 * @param {Array} options.dependencies - Additional dependencies to trigger save
 * 
 * @returns {Object} - { isSaving, lastSaved, error, forceSave }
 */
export default function useAutosave(saveFunction, data, options = {}) {
  const {
    delay = 2000,
    enabled = true,
    dependencies = []
  } = options;

  const [isSaving, setIsSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState(null);
  const [error, setError] = useState(null);
  
  const timeoutRef = useRef(null);
  const previousDataRef = useRef(data);
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const performSave = useCallback(async () => {
    if (!enabled || !saveFunction) return;

    try {
      setIsSaving(true);
      setError(null);
      
      await saveFunction(data);
      
      if (isMountedRef.current) {
        setLastSaved(new Date());
        previousDataRef.current = data;
      }
    } catch (err) {
      console.error('Autosave error:', err);
      if (isMountedRef.current) {
        setError(err.message || 'Failed to save');
      }
    } finally {
      if (isMountedRef.current) {
        setIsSaving(false);
      }
    }
  }, [data, enabled, saveFunction]);

  const forceSave = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    performSave();
  }, [performSave]);

  useEffect(() => {
    if (!enabled) return;

    // Check if data has changed
    const hasChanged = JSON.stringify(data) !== JSON.stringify(previousDataRef.current);
    
    if (!hasChanged) return;

    // Clear existing timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    // Set new timeout for autosave
    timeoutRef.current = setTimeout(() => {
      performSave();
    }, delay);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [data, delay, enabled, performSave, ...dependencies]);

  return {
    isSaving,
    lastSaved,
    error,
    forceSave
  };
}
