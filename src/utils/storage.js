/**
 * LocalStorage Utility Module
 * Centralized storage management with versioning and error handling
 */

const STORAGE_VERSION = '1.0.0';
const STORAGE_PREFIX = 'faq_app_';

// Storage keys
export const STORAGE_KEYS = {
  VOTES: `${STORAGE_PREFIX}votes`,
  FAVORITES: `${STORAGE_PREFIX}favorites`,
  RECENT_VIEWS: `${STORAGE_PREFIX}recent_views`,
  ANALYTICS: `${STORAGE_PREFIX}analytics`,
  AB_VARIANT: `${STORAGE_PREFIX}ab_variant`,
  VERSION: `${STORAGE_PREFIX}version`
};

/**
 * Get item from localStorage with error handling
 */
export const getStorageItem = (key, defaultValue = null) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error(`Error reading from localStorage (${key}):`, error);
    return defaultValue;
  }
};

/**
 * Set item in localStorage with error handling
 */
export const setStorageItem = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error(`Error writing to localStorage (${key}):`, error);
    return false;
  }
};

/**
 * Remove item from localStorage
 */
export const removeStorageItem = (key) => {
  try {
    localStorage.removeItem(key);
    return true;
  } catch (error) {
    console.error(`Error removing from localStorage (${key}):`, error);
    return false;
  }
};

/**
 * Clear all app-related storage
 */
export const clearAllStorage = () => {
  try {
    Object.values(STORAGE_KEYS).forEach(key => {
      localStorage.removeItem(key);
    });
    return true;
  } catch (error) {
    console.error('Error clearing localStorage:', error);
    return false;
  }
};

/**
 * Check and migrate storage version if needed
 */
export const checkStorageVersion = () => {
  const currentVersion = getStorageItem(STORAGE_KEYS.VERSION);
  
  if (!currentVersion || currentVersion !== STORAGE_VERSION) {
    console.log('Storage version mismatch, initializing...');
    setStorageItem(STORAGE_KEYS.VERSION, STORAGE_VERSION);
  }
};

// Initialize storage version check
checkStorageVersion();
