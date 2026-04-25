/**
 * SearchBar Component
 * Real-time search input with accessibility features
 */

import { useRef, useEffect } from 'react';

export const SearchBar = ({ value, onChange, resultCount, totalCount }) => {
  const inputRef = useRef(null);

  /**
   * Keyboard shortcut: Cmd/Ctrl + K to focus search
   */
  useEffect(() => {
    const handleKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key === 'k') {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleClear = () => {
    onChange('');
    inputRef.current?.focus();
  };

  return (
    <div className="space-y-2">
      <div className="relative">
        {/* Search Icon */}
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <svg
            className="h-5 w-5 text-slate-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>

        {/* Search Input */}
        <input
          ref={inputRef}
          type="text"
          placeholder="Search FAQs... (⌘K)"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-label="Search frequently asked questions"
          aria-describedby="search-results-count"
          className="w-full pl-12 pr-12 py-3.5 text-white placeholder:text-slate-500 bg-[#333333] border border-slate-700 rounded-2xl focus:outline-none focus:ring-2 focus:ring-slate-600 focus:border-transparent transition-all duration-200 shadow-sm"
        />

        {/* Clear Button */}
        {value && (
          <button
            onClick={handleClear}
            className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-500 hover:text-slate-300 transition-colors duration-200"
            aria-label="Clear search"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        )}
      </div>

      {/* Search Results Count */}
      {value && (
        <p
          id="search-results-count"
          className="text-sm text-slate-400 px-1"
          role="status"
          aria-live="polite"
        >
          {resultCount === 0 ? (
            <span className="text-amber-400">No results found for "{value}"</span>
          ) : resultCount === totalCount ? (
            <span>Showing all {totalCount} questions</span>
          ) : (
            <span>
              Found {resultCount} of {totalCount} questions
            </span>
          )}
        </p>
      )}
    </div>
  );
};
