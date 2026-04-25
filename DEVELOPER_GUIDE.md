# Developer Guide - FAQ Application

## 🏗️ Architecture Overview

```
src/
├── components/
│   ├── FAQList.jsx           # Main container with filters & sections
│   ├── FAQItem.jsx           # Individual FAQ with votes, bookmarks, related
│   ├── SearchBar.jsx         # Search input component
│   ├── FAQSchema.jsx         # SEO schema markup
│   ├── AnalyticsDashboard.jsx # Analytics dashboard panel
│   └── index.js              # Component exports
├── hooks/
│   └── useFAQ.js             # Main state management hook
├── utils/
│   ├── analytics.js          # Analytics tracking functions
│   └── storage.js            # LocalStorage utilities
├── data/
│   └── faqData.js            # FAQ content data
├── App.jsx                   # Root component
└── main.jsx                  # Entry point
```

---

## 🔧 Key Components

### **1. useFAQ Hook** (`src/hooks/useFAQ.js`)

**Purpose:** Centralized state management for all FAQ features

**State Managed:**
- `openIds` - Set of currently open FAQ IDs
- `searchQuery` - Current search text
- `selectedCategory` - Active category filter
- `votes` - User votes (localStorage)
- `favorites` - Bookmarked FAQs (localStorage)
- `recentViews` - Recently viewed FAQs (localStorage)
- `expandAllMode` - Multi-open mode flag
- `abVariant` - A/B test variant assignment

**Key Functions:**
```javascript
toggleFAQ(id)              // Open/close FAQ
expandAll()                // Open all visible FAQs
collapseAll()              // Close all FAQs
voteFAQ(id, type)          // Vote helpful/not helpful
toggleFavorite(id)         // Bookmark/unbookmark
getRelatedFAQs(id, limit)  // Get related questions
```

**Returns:**
```javascript
{
  // State
  openIds, searchQuery, selectedCategory, filteredFAQs,
  votes, favorites, recentViews, abVariant,
  
  // Actions
  toggleFAQ, expandAll, collapseAll, voteFAQ, toggleFavorite,
  setSearchQuery, setSelectedCategory,
  
  // Computed
  categories, categoryCounts, favoriteFAQs, recentViewFAQs,
  getRelatedFAQs
}
```

---

### **2. Analytics Module** (`src/utils/analytics.js`)

**Purpose:** Track all user interactions and metrics

**Key Functions:**
```javascript
// Tracking
trackFAQView(faqId, variant)
trackFAQVote(faqId, voteType, variant)
trackSearch(query, resultCount)
trackCopyLink(faqId, variant)
trackShare(faqId, method)
trackDropOff(faqId)
trackBookmark(faqId, action)

// Retrieval
getTopViewedFAQs(limit)
getTopSearches(limit)
getZeroResultSearches(limit)
getTopDropOffs(limit)
calculateCTR(faqId)
getAnalyticsMetrics()
```

**Data Structure:**
```javascript
{
  faqViews: { [faqId]: count },
  faqVotes: { [faqId]: { helpful, notHelpful } },
  searchQueries: { [query]: count },
  zeroResultQueries: { [query]: count },
  copyLinkClicks: { [faqId]: count },
  shareClicks: { [faqId]: count },
  dropOffs: { [faqId]: count },
  lastInteraction: { faqId, timestamp, action },
  abTestMetrics: {
    variantA: { opens, votes, copyClicks },
    variantB: { opens, votes, copyClicks }
  }
}
```

---

### **3. Storage Module** (`src/utils/storage.js`)

**Purpose:** Centralized localStorage management with error handling

**Key Functions:**
```javascript
getStorageItem(key, defaultValue)
setStorageItem(key, value)
removeStorageItem(key)
clearAllStorage()
checkStorageVersion()
```

**Storage Keys:**
```javascript
STORAGE_KEYS = {
  VOTES: 'faq_app_votes',
  FAVORITES: 'faq_app_favorites',
  RECENT_VIEWS: 'faq_app_recent_views',
  ANALYTICS: 'faq_app_analytics',
  AB_VARIANT: 'faq_app_ab_variant',
  VERSION: 'faq_app_version'
}
```

---

## 🎨 Component Props

### **FAQList**
```javascript
<FAQList
  enableDeepLinking={true}  // Enable URL hash navigation
  enableSearch={true}       // Show search bar
  enableSchema={true}       // Include SEO schema
/>
```

### **FAQItem**
```javascript
<FAQItem
  faq={faqObject}           // FAQ data object
  isOpen={boolean}          // Is FAQ expanded
  onToggle={function}       // Toggle handler
  isInitialLoad={boolean}   // First load flag
  userVote={string}         // 'helpful' | 'notHelpful' | undefined
  onVote={function}         // Vote handler
  isFavorite={boolean}      // Is bookmarked
  onToggleFavorite={function} // Bookmark handler
  relatedFAQs={array}       // Related FAQ objects
  onRelatedClick={function} // Related click handler
  abVariant={string}        // 'variantA' | 'variantB'
/>
```

### **AnalyticsDashboard**
```javascript
<AnalyticsDashboard
  faqData={array}           // All FAQ data
  abVariant={string}        // Current A/B variant
/>
```

---

## 🔄 Data Flow

### **Opening an FAQ:**
```
User clicks FAQ
  ↓
toggleFAQ(id) called
  ↓
openIds updated (Set)
  ↓
trackFAQView(id, variant)
  ↓
addToRecentViews(id)
  ↓
resetDropOffTimer(id)
  ↓
URL hash updated
  ↓
Component re-renders
```

### **Voting:**
```
User clicks vote button
  ↓
voteFAQ(id, type) called
  ↓
votes state updated
  ↓
localStorage updated
  ↓
trackFAQVote(id, type, variant)
  ↓
Component re-renders with visual feedback
```

### **Search:**
```
User types in search
  ↓
setSearchQuery(query) called
  ↓
filteredFAQs computed (useMemo)
  ↓
categoryCounts updated (useMemo)
  ↓
trackSearch(query, resultCount) (debounced)
  ↓
List re-renders with filtered results
```

---

## 🧪 Testing Utilities

### **Clear All Data:**
```javascript
import { clearAllStorage } from './utils/storage';
clearAllStorage();
```

### **Inspect Analytics:**
```javascript
import { getAnalyticsMetrics } from './utils/analytics';
console.log(getAnalyticsMetrics());
```

### **Force A/B Variant:**
```javascript
import { setStorageItem, STORAGE_KEYS } from './utils/storage';
setStorageItem(STORAGE_KEYS.AB_VARIANT, 'variantB');
// Refresh page
```

### **Simulate Drop-off:**
```javascript
import { trackDropOff } from './utils/analytics';
trackDropOff('faq-id');
```

---

## 🎯 Adding New Features

### **Example: Add a "Print FAQ" Feature**

**1. Add tracking function** (`src/utils/analytics.js`):
```javascript
export const trackPrint = (faqId) => {
  const store = initAnalyticsStore();
  store.printClicks = store.printClicks || {};
  store.printClicks[faqId] = (store.printClicks[faqId] || 0) + 1;
  saveAnalyticsStore(store);
};
```

**2. Add button to FAQItem** (`src/components/FAQItem.jsx`):
```javascript
const handlePrint = () => {
  window.print();
  trackPrint(faq.id);
};

// In JSX:
<button onClick={handlePrint}>
  Print FAQ
</button>
```

**3. Add to dashboard** (`src/components/AnalyticsDashboard.jsx`):
```javascript
const getPrintStats = () => {
  const store = getAnalyticsMetrics();
  return Object.entries(store.printClicks || {})
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5);
};
```

---

## 🔍 Debugging Tips

### **Check State:**
```javascript
// In useFAQ hook, add:
useEffect(() => {
  console.log('State:', {
    openIds: Array.from(openIds),
    searchQuery,
    selectedCategory,
    votes,
    favorites
  });
}, [openIds, searchQuery, selectedCategory, votes, favorites]);
```

### **Track Renders:**
```javascript
// In any component:
useEffect(() => {
  console.log('Component rendered');
});
```

### **Inspect LocalStorage:**
```javascript
// Browser console:
Object.keys(localStorage)
  .filter(key => key.startsWith('faq_app_'))
  .forEach(key => {
    console.log(key, JSON.parse(localStorage.getItem(key)));
  });
```

---

## ⚡ Performance Optimization

### **Current Optimizations:**
1. **useMemo** for expensive computations:
   - `filteredFAQs` - Filtering logic
   - `categoryCounts` - Category counting
   - `favoriteFAQs` - Favorite filtering
   - `recentViewFAQs` - Recent view mapping

2. **useCallback** for stable references:
   - `toggleFAQ` - Prevent child re-renders
   - `voteFAQ` - Stable vote handler
   - `toggleFavorite` - Stable bookmark handler
   - `getRelatedFAQs` - Stable related lookup

3. **Set-based state** for `openIds`:
   - O(1) lookup instead of O(n) array search
   - Efficient add/remove operations

### **Further Optimizations (if needed):**
```javascript
// Virtualize long FAQ lists
import { FixedSizeList } from 'react-window';

// Lazy load analytics dashboard
const AnalyticsDashboard = lazy(() => 
  import('./components/AnalyticsDashboard')
);

// Debounce search
const debouncedSearch = useDebounce(searchQuery, 300);
```

---

## 🔐 Security Considerations

### **Current Security:**
- ✅ No eval() or dangerous HTML injection
- ✅ LocalStorage only (no cookies)
- ✅ No external API calls
- ✅ No user authentication (no passwords)
- ✅ XSS protection via React's escaping

### **If Adding Backend:**
- Sanitize all user inputs
- Use HTTPS only
- Implement rate limiting
- Add CSRF protection
- Validate all data server-side

---

## 📦 Dependencies

### **Core:**
- `react` - UI library
- `react-dom` - DOM rendering

### **Build:**
- `vite` - Build tool
- `@vitejs/plugin-react` - React plugin
- `tailwindcss` - CSS framework

### **No External State Management:**
- Pure React hooks (useState, useEffect, useMemo, useCallback)
- No Redux, Zustand, or other libraries needed

---

## 🚀 Deployment

### **Build for Production:**
```bash
npm run build
```

### **Output:**
- `dist/index.html` - Single HTML file with inlined assets
- Gzipped: ~92 KB

### **Deploy to:**
- Netlify: Drag & drop `dist` folder
- Vercel: Connect GitHub repo
- GitHub Pages: Push `dist` to gh-pages branch
- Any static host: Upload `dist/index.html`

---

## 🔄 State Management Patterns

### **Pattern 1: Derived State**
```javascript
// ❌ Don't store derived state
const [filteredFAQs, setFilteredFAQs] = useState([]);

// ✅ Compute derived state
const filteredFAQs = useMemo(() => {
  return faqData.filter(/* ... */);
}, [faqData, searchQuery]);
```

### **Pattern 2: Stable Callbacks**
```javascript
// ❌ Inline function (new reference every render)
<button onClick={() => handleClick(id)}>

// ✅ Stable callback
const handleClick = useCallback((id) => {
  // ...
}, [dependencies]);
<button onClick={() => handleClick(id)}>
```

### **Pattern 3: LocalStorage Sync**
```javascript
// Initialize from localStorage
const [state, setState] = useState(() => 
  getStorageItem(KEY, defaultValue)
);

// Sync to localStorage on change
useEffect(() => {
  setStorageItem(KEY, state);
}, [state]);
```

---

## 📊 Analytics Integration

### **Replace Console Logs with Real Analytics:**

**Google Analytics 4:**
```javascript
export const trackFAQView = (faqId, variant) => {
  // ... existing code ...
  
  // Add GA4 tracking
  if (window.gtag) {
    gtag('event', 'faq_view', {
      faq_id: faqId,
      ab_variant: variant
    });
  }
};
```

**Mixpanel:**
```javascript
export const trackFAQView = (faqId, variant) => {
  // ... existing code ...
  
  // Add Mixpanel tracking
  if (window.mixpanel) {
    mixpanel.track('FAQ View', {
      faq_id: faqId,
      ab_variant: variant
    });
  }
};
```

---

## 🧩 Extending FAQ Data

### **Add Custom Fields:**
```javascript
// src/data/faqData.js
{
  id: "faq-id",
  question: "Question text",
  answer: "Answer text",
  category: "Category",
  
  // New fields:
  tags: ["tag1", "tag2"],
  difficulty: "beginner",
  lastUpdated: "2024-01-01",
  author: "John Doe",
  relatedLinks: [
    { title: "Link", url: "https://..." }
  ]
}
```

### **Use Custom Fields:**
```javascript
// In FAQItem.jsx
{faq.tags && (
  <div className="flex gap-2">
    {faq.tags.map(tag => (
      <span key={tag} className="tag">{tag}</span>
    ))}
  </div>
)}
```

---

## 🎓 Learning Resources

### **React Patterns Used:**
- Custom hooks
- Compound components
- Render props (SearchBar)
- Controlled components
- Memoization
- Effect cleanup

### **Advanced Concepts:**
- Set-based state management
- LocalStorage persistence
- A/B testing implementation
- Analytics tracking
- Deep linking
- Accessibility (ARIA)

---

## 📝 Code Style Guide

### **Naming Conventions:**
- Components: PascalCase (`FAQList`)
- Hooks: camelCase with 'use' prefix (`useFAQ`)
- Functions: camelCase (`toggleFAQ`)
- Constants: UPPER_SNAKE_CASE (`STORAGE_KEYS`)
- Props: camelCase (`isOpen`, `onToggle`)

### **File Organization:**
- One component per file
- Co-locate related utilities
- Barrel exports in index.js
- Keep components under 300 lines

### **Comment Style:**
```javascript
/**
 * Multi-line JSDoc for functions
 * @param {string} id - Parameter description
 * @returns {Object} Return value description
 */

// Single-line comments for inline explanations

/* Multi-line comments for
   complex logic explanations */
```

---

## 🐛 Common Issues & Solutions

### **Issue: State not updating**
```javascript
// ❌ Mutating state
votes[faqId] = 'helpful';
setVotes(votes);

// ✅ Creating new object
setVotes({ ...votes, [faqId]: 'helpful' });
```

### **Issue: Infinite re-renders**
```javascript
// ❌ Missing dependency
useEffect(() => {
  doSomething(value);
}, []); // value not in deps

// ✅ Include all dependencies
useEffect(() => {
  doSomething(value);
}, [value]);
```

### **Issue: LocalStorage quota exceeded**
```javascript
// Clear old analytics data periodically
const clearOldAnalytics = () => {
  const store = getAnalyticsMetrics();
  // Keep only last 30 days of data
  // ... cleanup logic ...
  saveAnalyticsStore(store);
};
```

---

**Happy coding! 🚀**

For user-facing documentation, see `FEATURES_GUIDE.md`
For implementation details, see `IMPLEMENTATION_SUMMARY.md`
