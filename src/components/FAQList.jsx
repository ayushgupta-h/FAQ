/**
 * FAQList Component
 * Container component with category filters, sections, and expand/collapse all
 */

import { faqData } from '../data/faqData';
import { useFAQ } from '../hooks/useFAQ';
import { FAQItem } from './FAQItem';
import { SearchBar } from './SearchBar';
import { FAQSchema } from './FAQSchema';

export const FAQList = ({ 
  enableDeepLinking = true, 
  enableSearch = true, 
  enableSchema = true 
}) => {
  const {
    openIds,
    searchQuery,
    selectedCategory,
    filteredFAQs,
    toggleFAQ,
    setSearchQuery,
    setSelectedCategory,
    isInitialLoad,
    expandAllMode,
    expandAll,
    collapseAll,
    categories,
    categoryCounts,
    votes,
    voteFAQ,
    favorites,
    toggleFavorite,
    favoriteFAQs,
    recentViewFAQs,
    getRelatedFAQs,
    abVariant
  } = useFAQ({ faqData, enableDeepLinking });

  /**
   * Handle related question click
   */
  const handleRelatedClick = (faqId) => {
    // Scroll to FAQ
    const element = document.getElementById(faqId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => {
        toggleFAQ(faqId);
      }, 500);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* SEO Schema Markup */}
      {enableSchema && <FAQSchema faqs={faqData} />}

      {/* Header Section */}
      <div className="text-center mb-8 px-4">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-3xl bg-[#3a3a3a] shadow-lg shadow-black/20 mb-4">
          <svg
            className="w-8 h-8 text-slate-300"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
        
        <h1 className="text-4xl font-bold text-white mb-3">
          Frequently Asked Questions
        </h1>
        <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-3">
          Find answers to common questions about React, hooks, state management, and the MERN stack.
        </p>
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#3a3a3a] border border-slate-700 rounded-2xl text-sm text-slate-300">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z" clipRule="evenodd" />
          </svg>
          <span>💡 Click any question to expand, then use "Copy Link" to share that specific answer</span>
        </div>
      </div>

      {/* Search Bar */}
      {enableSearch && (
        <div className="mb-6 px-4">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            resultCount={filteredFAQs.length}
            totalCount={faqData.length}
          />
        </div>
      )}

      {/* Category Filters */}
      <div className="mb-6 px-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-slate-300">Filter by Category</h3>
          
          {/* Expand/Collapse All Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={expandAll}
              disabled={filteredFAQs.length === 0}
              className="text-xs px-3 py-1.5 bg-[#3a3a3a] hover:bg-[#404040] text-slate-300 rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed border border-slate-700"
            >
              Expand All
            </button>
            <button
              onClick={collapseAll}
              disabled={openIds.size === 0}
              className="text-xs px-3 py-1.5 bg-[#3a3a3a] hover:bg-[#404040] text-slate-300 rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed border border-slate-700"
            >
              Collapse All
            </button>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-2xl text-sm font-medium transition-all border ${
                selectedCategory === category
                  ? 'bg-slate-600 text-white border-slate-500'
                  : 'bg-[#3a3a3a] text-slate-300 hover:bg-[#404040] border-slate-700'
              }`}
              aria-pressed={selectedCategory === category}
            >
              {category}
              <span className="ml-2 text-xs opacity-75">
                ({categoryCounts[category] || 0})
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Recently Viewed Section */}
      {recentViewFAQs.length > 0 && (
        <div className="mb-6 px-4">
          <h3 className="text-sm font-semibold text-slate-300 mb-3">Recently Viewed</h3>
          <div className="bg-[#333333] rounded-2xl border border-slate-700 p-3">
            <div className="flex flex-wrap gap-2">
              {recentViewFAQs.map(faq => (
                <button
                  key={faq.id}
                  onClick={() => handleRelatedClick(faq.id)}
                  className="text-xs px-3 py-1.5 bg-[#3a3a3a] hover:bg-[#404040] text-slate-300 rounded-xl transition-colors border border-slate-700 line-clamp-1"
                >
                  {faq.question}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Favorites Section */}
      {favoriteFAQs.length > 0 && (
        <div className="mb-6 px-4">
          <h3 className="text-sm font-semibold text-slate-300 mb-3 flex items-center gap-2">
            <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
            </svg>
            Favorites
          </h3>
          <div className="bg-[#333333] rounded-2xl border border-slate-700 overflow-hidden">
            {favoriteFAQs.map((faq, index) => (
              <button
                key={faq.id}
                onClick={() => handleRelatedClick(faq.id)}
                className={`w-full text-left px-4 py-3 hover:bg-[#3a3a3a] transition-colors text-sm text-slate-300 ${
                  index !== favoriteFAQs.length - 1 ? 'border-b border-slate-700' : ''
                }`}
              >
                <div className="flex items-start gap-2">
                  <svg className="w-4 h-4 mt-0.5 flex-shrink-0 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  <span>{faq.question}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* FAQ Items Container */}
      <div className="bg-[#333333] rounded-3xl shadow-lg border border-slate-700 overflow-hidden">
        {filteredFAQs.length > 0 ? (
          <div role="list" aria-label="Frequently asked questions">
            {filteredFAQs.map((faq) => (
              <FAQItem
                key={faq.id}
                faq={faq}
                isOpen={openIds.has(faq.id)}
                onToggle={toggleFAQ}
                isInitialLoad={isInitialLoad}
                userVote={votes[faq.id]}
                onVote={voteFAQ}
                isFavorite={favorites.includes(faq.id)}
                onToggleFavorite={toggleFavorite}
                relatedFAQs={getRelatedFAQs(faq.id)}
                onRelatedClick={handleRelatedClick}
                abVariant={abVariant}
              />
            ))}
          </div>
        ) : (
          <div className="px-6 py-12 text-center">
            <svg
              className="mx-auto h-12 w-12 text-slate-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <h3 className="mt-4 text-lg font-medium text-white">
              No questions found
            </h3>
            <p className="mt-2 text-slate-400">
              Try adjusting your search query or{' '}
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="text-slate-300 hover:text-white font-medium underline"
              >
                clear all filters
              </button>
            </p>
          </div>
        )}
      </div>

      {/* Footer Info */}
      <div className="mt-8 text-center px-4">
        <p className="text-sm text-slate-400">
          Can't find what you're looking for?{' '}
          <a
            href="mailto:support@example.com"
            className="text-slate-300 hover:text-white font-medium underline"
          >
            Contact our support team
          </a>
        </p>
      </div>
    </div>
  );
};
