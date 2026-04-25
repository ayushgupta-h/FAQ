/**
 * Enhanced Analytics Integration Module
 * Comprehensive tracking for FAQ interactions, votes, searches, and A/B testing
 */

import { getStorageItem, setStorageItem, STORAGE_KEYS } from './storage';

/**
 * Initialize analytics store structure
 */
const initAnalyticsStore = () => {
  const store = getStorageItem(STORAGE_KEYS.ANALYTICS, {
    faqViews: {},
    faqVotes: {},
    searchQueries: {},
    zeroResultQueries: {},
    copyLinkClicks: {},
    shareClicks: {},
    dropOffs: {},
    lastInteraction: null,
    abTestMetrics: {
      variantA: { opens: 0, votes: 0, copyClicks: 0 },
      variantB: { opens: 0, votes: 0, copyClicks: 0 }
    }
  });
  return store;
};

/**
 * Save analytics store to localStorage
 */
const saveAnalyticsStore = (store) => {
  setStorageItem(STORAGE_KEYS.ANALYTICS, store);
};

/**
 * Track FAQ view/open
 */
export const trackFAQView = (faqId, variant = null) => {
  const store = initAnalyticsStore();
  store.faqViews[faqId] = (store.faqViews[faqId] || 0) + 1;
  store.lastInteraction = { faqId, timestamp: Date.now(), action: 'view' };
  
  // Track A/B variant metrics
  if (variant) {
    store.abTestMetrics[variant].opens += 1;
  }
  
  saveAnalyticsStore(store);
  console.log('📊 FAQ View:', faqId, 'Total:', store.faqViews[faqId]);
};

/**
 * Track FAQ vote (helpful/not helpful)
 */
export const trackFAQVote = (faqId, voteType, variant = null) => {
  const store = initAnalyticsStore();
  if (!store.faqVotes[faqId]) {
    store.faqVotes[faqId] = { helpful: 0, notHelpful: 0 };
  }
  store.faqVotes[faqId][voteType] += 1;
  store.lastInteraction = { faqId, timestamp: Date.now(), action: 'vote' };
  
  // Track A/B variant metrics
  if (variant) {
    store.abTestMetrics[variant].votes += 1;
  }
  
  saveAnalyticsStore(store);
  console.log('📊 FAQ Vote:', faqId, voteType);
};

/**
 * Track search query
 */
export const trackSearch = (query, resultCount) => {
  if (!query || query.length < 2) return;
  
  const store = initAnalyticsStore();
  const normalizedQuery = query.toLowerCase().trim();
  
  if (resultCount === 0) {
    store.zeroResultQueries[normalizedQuery] = (store.zeroResultQueries[normalizedQuery] || 0) + 1;
  } else {
    store.searchQueries[normalizedQuery] = (store.searchQueries[normalizedQuery] || 0) + 1;
  }
  
  store.lastInteraction = { query: normalizedQuery, timestamp: Date.now(), action: 'search' };
  saveAnalyticsStore(store);
  console.log('📊 Search:', normalizedQuery, 'Results:', resultCount);
};

/**
 * Track copy link click
 */
export const trackCopyLink = (faqId, variant = null) => {
  const store = initAnalyticsStore();
  store.copyLinkClicks[faqId] = (store.copyLinkClicks[faqId] || 0) + 1;
  store.lastInteraction = { faqId, timestamp: Date.now(), action: 'copy_link' };
  
  // Track A/B variant metrics
  if (variant) {
    store.abTestMetrics[variant].copyClicks += 1;
  }
  
  saveAnalyticsStore(store);
  console.log('📊 Copy Link:', faqId);
};

/**
 * Track share click
 */
export const trackShare = (faqId, method) => {
  const store = initAnalyticsStore();
  store.shareClicks[faqId] = (store.shareClicks[faqId] || 0) + 1;
  store.lastInteraction = { faqId, timestamp: Date.now(), action: 'share', method };
  saveAnalyticsStore(store);
  console.log('📊 Share:', faqId, 'Method:', method);
};

/**
 * Track drop-off (user stops interacting)
 */
export const trackDropOff = (faqId) => {
  const store = initAnalyticsStore();
  store.dropOffs[faqId] = (store.dropOffs[faqId] || 0) + 1;
  saveAnalyticsStore(store);
  console.log('📊 Drop-off:', faqId);
};

/**
 * Track bookmark action
 */
export const trackBookmark = (faqId, action) => {
  console.log('📊 Bookmark:', action, faqId);
};

/**
 * Get analytics metrics
 */
export const getAnalyticsMetrics = () => {
  return initAnalyticsStore();
};

/**
 * Get top viewed FAQs
 */
export const getTopViewedFAQs = (limit = 5) => {
  const store = initAnalyticsStore();
  return Object.entries(store.faqViews)
    .sort(([, a], [, b]) => b - a)
    .slice(0, limit)
    .map(([id, count]) => ({ id, count }));
};

/**
 * Get top searched keywords
 */
export const getTopSearches = (limit = 5) => {
  const store = initAnalyticsStore();
  return Object.entries(store.searchQueries)
    .sort(([, a], [, b]) => b - a)
    .slice(0, limit)
    .map(([query, count]) => ({ query, count }));
};

/**
 * Get zero-result searches
 */
export const getZeroResultSearches = (limit = 5) => {
  const store = initAnalyticsStore();
  return Object.entries(store.zeroResultQueries)
    .sort(([, a], [, b]) => b - a)
    .slice(0, limit)
    .map(([query, count]) => ({ query, count }));
};

/**
 * Get top drop-off FAQs
 */
export const getTopDropOffs = (limit = 5) => {
  const store = initAnalyticsStore();
  return Object.entries(store.dropOffs)
    .sort(([, a], [, b]) => b - a)
    .slice(0, limit)
    .map(([id, count]) => ({ id, count }));
};

/**
 * Calculate CTR for FAQ
 */
export const calculateCTR = (faqId) => {
  const store = initAnalyticsStore();
  const views = store.faqViews[faqId] || 0;
  const copyClicks = store.copyLinkClicks[faqId] || 0;
  const shareClicks = store.shareClicks[faqId] || 0;
  
  return {
    copyLinkCTR: views > 0 ? ((copyClicks / views) * 100).toFixed(2) : 0,
    shareCTR: views > 0 ? ((shareClicks / views) * 100).toFixed(2) : 0,
    totalClicks: copyClicks + shareClicks
  };
};

/**
 * Track FAQ interaction (legacy compatibility)
 */
export const trackFAQInteraction = (action, questionId, additionalData = {}) => {
  console.log('📊 FAQ Interaction:', action, questionId, additionalData);
};

/**
 * Drop-off detection timer
 */
let dropOffTimer = null;
const DROP_OFF_DELAY = 30000; // 30 seconds

export const resetDropOffTimer = (faqId) => {
  if (dropOffTimer) {
    clearTimeout(dropOffTimer);
  }
  
  dropOffTimer = setTimeout(() => {
    if (faqId) {
      trackDropOff(faqId);
    }
  }, DROP_OFF_DELAY);
};

// Track page unload as potential drop-off
if (typeof window !== 'undefined') {
  window.addEventListener('beforeunload', () => {
    const store = initAnalyticsStore();
    if (store.lastInteraction && store.lastInteraction.faqId) {
      trackDropOff(store.lastInteraction.faqId);
    }
  });
}
