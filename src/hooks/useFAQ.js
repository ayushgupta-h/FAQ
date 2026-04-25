/**
 * Custom Hook: useFAQ
 * Comprehensive FAQ state management with all enterprise features
 * - Deep-linking, search, category filters
 * - Votes, favorites, recent views
 * - Expand/collapse all, related questions
 * - A/B testing support
 */

import { useState, useEffect, useCallback, useMemo } from 'react';
import { 
  trackFAQView, 
  trackSearch, 
  resetDropOffTimer,
  trackFAQVote,
  trackBookmark
} from '../utils/analytics';
import { getStorageItem, setStorageItem, STORAGE_KEYS } from '../utils/storage';

/**
 * Get or assign A/B test variant
 */
const getABVariant = () => {
  let variant = getStorageItem(STORAGE_KEYS.AB_VARIANT);
  if (!variant) {
    variant = Math.random() < 0.5 ? 'variantA' : 'variantB';
    setStorageItem(STORAGE_KEYS.AB_VARIANT, variant);
  }
  return variant;
};

/**
 * Main useFAQ Hook
 */
export const useFAQ = ({ faqData, enableDeepLinking = true }) => {
  // Core state
  const [openIds, setOpenIds] = useState(new Set());
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const [expandAllMode, setExpandAllMode] = useState(false);
  
  // Votes state
  const [votes, setVotes] = useState(() => 
    getStorageItem(STORAGE_KEYS.VOTES, {})
  );
  
  // Favorites state
  const [favorites, setFavorites] = useState(() => 
    getStorageItem(STORAGE_KEYS.FAVORITES, [])
  );
  
  // Recent views state
  const [recentViews, setRecentViews] = useState(() => 
    getStorageItem(STORAGE_KEYS.RECENT_VIEWS, [])
  );
  
  // A/B variant
  const [abVariant] = useState(getABVariant);
  
  /**
   * Apply A/B test variant to FAQ data
   */
  const processedFAQData = useMemo(() => {
    if (abVariant === 'variantB') {
      // Variant B: Sort by most viewed + alternate headlines
      const analytics = getStorageItem(STORAGE_KEYS.ANALYTICS, { faqViews: {} });
      return [...faqData]
        .sort((a, b) => {
          const viewsA = analytics.faqViews[a.id] || 0;
          const viewsB = analytics.faqViews[b.id] || 0;
          return viewsB - viewsA;
        })
        .map(faq => ({
          ...faq,
          question: faq.question.replace('?', ' - Quick Answer')
        }));
    }
    return faqData; // Variant A: original
  }, [faqData, abVariant]);
  
  /**
   * Get all unique categories
   */
  const categories = useMemo(() => {
    const cats = ['All', ...new Set(processedFAQData.map(faq => faq.category).filter(Boolean))];
    return cats;
  }, [processedFAQData]);
  
  /**
   * Filter FAQs by search and category
   */
  const filteredFAQs = useMemo(() => {
    let results = processedFAQData;
    
    // Category filter
    if (selectedCategory !== 'All') {
      results = results.filter(faq => faq.category === selectedCategory);
    }
    
    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      results = results.filter(faq => 
        faq.question.toLowerCase().includes(query) ||
        faq.answer.toLowerCase().includes(query) ||
        faq.category?.toLowerCase().includes(query)
      );
    }
    
    return results;
  }, [processedFAQData, searchQuery, selectedCategory]);
  
  /**
   * Get category counts based on current search
   */
  const categoryCounts = useMemo(() => {
    const counts = { All: processedFAQData.length };
    
    let searchFiltered = processedFAQData;
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      searchFiltered = processedFAQData.filter(faq => 
        faq.question.toLowerCase().includes(query) ||
        faq.answer.toLowerCase().includes(query) ||
        faq.category?.toLowerCase().includes(query)
      );
      counts.All = searchFiltered.length;
    }
    
    categories.forEach(cat => {
      if (cat !== 'All') {
        counts[cat] = searchFiltered.filter(faq => faq.category === cat).length;
      }
    });
    
    return counts;
  }, [processedFAQData, searchQuery, categories]);
  
  /**
   * Get related FAQs for a given FAQ
   */
  const getRelatedFAQs = useCallback((faqId, limit = 3) => {
    const currentFAQ = processedFAQData.find(f => f.id === faqId);
    if (!currentFAQ) return [];
    
    // First: same category
    let related = processedFAQData.filter(f => 
      f.id !== faqId && f.category === currentFAQ.category
    );
    
    // If not enough, add by keyword overlap
    if (related.length < limit) {
      const keywords = currentFAQ.question.toLowerCase().split(' ')
        .filter(w => w.length > 4);
      
      const byKeyword = processedFAQData.filter(f => {
        if (f.id === faqId || related.find(r => r.id === f.id)) return false;
        const faqWords = f.question.toLowerCase();
        return keywords.some(kw => faqWords.includes(kw));
      });
      
      related = [...related, ...byKeyword];
    }
    
    return related.slice(0, limit);
  }, [processedFAQData]);
  
  /**
   * Deep-linking: Handle URL hash
   */
  useEffect(() => {
    if (!enableDeepLinking) return;

    const handleHashChange = () => {
      const hash = window.location.hash.slice(1);
      
      if (hash) {
        const faqExists = processedFAQData.some(faq => faq.id === hash);
        
        if (faqExists) {
          setTimeout(() => {
            const element = document.getElementById(hash);
            if (element) {
              element.scrollIntoView({ behavior: 'smooth', block: 'center' });
              
              setTimeout(() => {
                setOpenIds(new Set([hash]));
                setIsInitialLoad(false);
                trackFAQView(hash, abVariant);
                addToRecentViews(hash);
                resetDropOffTimer(hash);
              }, 800);
            }
          }, 100);
        }
      } else {
        setIsInitialLoad(false);
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [processedFAQData, enableDeepLinking, abVariant]);
  
  /**
   * Toggle single FAQ (exclusive or multi-open based on expandAllMode)
   */
  const toggleFAQ = useCallback((id) => {
    setOpenIds(prev => {
      const newSet = new Set(prev);
      
      if (newSet.has(id)) {
        newSet.delete(id);
        window.history.pushState(null, '', window.location.pathname);
      } else {
        if (!expandAllMode) {
          newSet.clear(); // Exclusive mode
        }
        newSet.add(id);
        window.history.pushState(null, '', `#${id}`);
        trackFAQView(id, abVariant);
        addToRecentViews(id);
        resetDropOffTimer(id);
      }
      
      return newSet;
    });
  }, [expandAllMode, abVariant]);
  
  /**
   * Expand all visible FAQs
   */
  const expandAll = useCallback(() => {
    setExpandAllMode(true);
    const allIds = new Set(filteredFAQs.map(faq => faq.id));
    setOpenIds(allIds);
  }, [filteredFAQs]);
  
  /**
   * Collapse all FAQs
   */
  const collapseAll = useCallback(() => {
    setExpandAllMode(false);
    setOpenIds(new Set());
    window.history.pushState(null, '', window.location.pathname);
  }, []);
  
  /**
   * Handle search with analytics
   */
  const handleSetSearchQuery = useCallback((query) => {
    setSearchQuery(query);
    
    if (query.length > 2) {
      const resultCount = processedFAQData.filter(faq => 
        faq.question.toLowerCase().includes(query.toLowerCase()) ||
        faq.answer.toLowerCase().includes(query.toLowerCase())
      ).length;
      
      trackSearch(query, resultCount);
    }
    
    // Reset expand mode when searching
    if (query.trim()) {
      setExpandAllMode(false);
    }
  }, [processedFAQData]);
  
  /**
   * Vote on FAQ
   */
  const voteFAQ = useCallback((faqId, voteType) => {
    setVotes(prev => {
      const newVotes = { ...prev };
      const currentVote = newVotes[faqId];
      
      if (currentVote === voteType) {
        // Remove vote
        delete newVotes[faqId];
      } else {
        // Add or change vote
        newVotes[faqId] = voteType;
      }
      
      setStorageItem(STORAGE_KEYS.VOTES, newVotes);
      trackFAQVote(faqId, voteType, abVariant);
      return newVotes;
    });
  }, [abVariant]);
  
  /**
   * Get vote counts for FAQ
   */
  const getVoteCounts = useCallback((faqId) => {
    const allVotes = getStorageItem(STORAGE_KEYS.VOTES, {});
    const helpful = Object.values(allVotes).filter(v => v === 'helpful').length;
    const notHelpful = Object.values(allVotes).filter(v => v === 'notHelpful').length;
    
    return { helpful, notHelpful };
  }, []);
  
  /**
   * Toggle favorite
   */
  const toggleFavorite = useCallback((faqId) => {
    setFavorites(prev => {
      const newFavorites = prev.includes(faqId)
        ? prev.filter(id => id !== faqId)
        : [...prev, faqId];
      
      setStorageItem(STORAGE_KEYS.FAVORITES, newFavorites);
      trackBookmark(faqId, newFavorites.includes(faqId) ? 'add' : 'remove');
      return newFavorites;
    });
  }, []);
  
  /**
   * Add to recent views
   */
  const addToRecentViews = useCallback((faqId) => {
    setRecentViews(prev => {
      const filtered = prev.filter(id => id !== faqId);
      const newRecent = [faqId, ...filtered].slice(0, 5);
      setStorageItem(STORAGE_KEYS.RECENT_VIEWS, newRecent);
      return newRecent;
    });
  }, []);
  
  /**
   * Get favorite FAQs
   */
  const favoriteFAQs = useMemo(() => {
    return processedFAQData.filter(faq => favorites.includes(faq.id));
  }, [processedFAQData, favorites]);
  
  /**
   * Get recent view FAQs
   */
  const recentViewFAQs = useMemo(() => {
    return recentViews
      .map(id => processedFAQData.find(faq => faq.id === id))
      .filter(Boolean);
  }, [processedFAQData, recentViews]);
  
  return {
    // Core state
    openIds,
    searchQuery,
    selectedCategory,
    filteredFAQs,
    isInitialLoad,
    expandAllMode,
    
    // Actions
    toggleFAQ,
    setSearchQuery: handleSetSearchQuery,
    setSelectedCategory,
    expandAll,
    collapseAll,
    
    // Categories
    categories,
    categoryCounts,
    
    // Votes
    votes,
    voteFAQ,
    getVoteCounts,
    
    // Favorites
    favorites,
    toggleFavorite,
    favoriteFAQs,
    
    // Recent views
    recentViews,
    recentViewFAQs,
    
    // Related
    getRelatedFAQs,
    
    // A/B testing
    abVariant
  };
};

/**
 * Debounce hook
 */
export const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
};
