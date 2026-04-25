/**
 * FAQItem Component
 * Individual FAQ accordion item with full accessibility support
 * Features: votes, bookmarks, related questions, share functionality
 */

import { useRef, useEffect, useState } from 'react';
import { trackCopyLink, trackShare } from '../utils/analytics';

export const FAQItem = ({ 
  faq, 
  isOpen, 
  onToggle, 
  isInitialLoad,
  userVote,
  onVote,
  isFavorite,
  onToggleFavorite,
  relatedFAQs = [],
  onRelatedClick,
  abVariant
}) => {
  const contentRef = useRef(null);
  const buttonRef = useRef(null);
  const [copied, setCopied] = useState(false);
  const [isHighlighted, setIsHighlighted] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);

  /**
   * Auto-focus on deep-linked item after initial load
   * Improves accessibility and user experience
   */
  useEffect(() => {
    if (isOpen && !isInitialLoad && buttonRef.current) {
      // Focus the button for keyboard accessibility
      buttonRef.current.focus();
    }
  }, [isOpen, isInitialLoad]);

  /**
   * Highlight animation when question is opened via deep-link
   */
  useEffect(() => {
    if (isOpen) {
      setIsHighlighted(true);
      const timer = setTimeout(() => {
        setIsHighlighted(false);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  /**
   * Copy direct link to this FAQ
   */
  const handleCopyLink = (e) => {
    e.stopPropagation();
    const url = `${window.location.origin}${window.location.pathname}#${faq.id}`;
    
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      trackCopyLink(faq.id, abVariant);
      setTimeout(() => setCopied(false), 2000);
    }).catch(err => {
      console.error('Failed to copy:', err);
    });
  };

  /**
   * Handle share action
   */
  const handleShare = async (method) => {
    const url = `${window.location.origin}${window.location.pathname}#${faq.id}`;
    const text = `Check out this FAQ: ${faq.question}`;
    
    trackShare(faq.id, method);
    
    if (method === 'native' && navigator.share) {
      try {
        await navigator.share({ title: faq.question, text, url });
      } catch (err) {
        console.log('Share cancelled');
      }
    } else if (method === 'email') {
      window.location.href = `mailto:?subject=${encodeURIComponent(faq.question)}&body=${encodeURIComponent(text + '\n\n' + url)}`;
    }
    
    setShowShareMenu(false);
  };

  /**
   * Handle vote
   */
  const handleVote = (voteType) => {
    onVote(faq.id, voteType);
  };

  /**
   * Handle bookmark toggle
   */
  const handleBookmarkToggle = (e) => {
    e.stopPropagation();
    onToggleFavorite(faq.id);
  };

  /**
   * Keyboard event handler
   * Supports Enter and Space keys for accessibility
   */
  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onToggle(faq.id);
    }
  };

  return (
    <div
      id={faq.id}
      className={`border-b border-slate-700 last:border-b-0 scroll-mt-24 transition-all duration-500 ${
        isHighlighted ? 'bg-[#3a3a3a] ring-2 ring-slate-600' : ''
      }`}
    >
      <h3>
        <button
          ref={buttonRef}
          onClick={() => onToggle(faq.id)}
          onKeyDown={handleKeyDown}
          aria-expanded={isOpen}
          aria-controls={`faq-content-${faq.id}`}
          className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 hover:bg-[#3a3a3a] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-slate-600 group"
        >
          <span className="flex-1 font-medium text-white group-hover:text-slate-200 transition-colors duration-200">
            {faq.question}
          </span>
          
          <div className="flex items-center gap-2">
            {/* Bookmark Button */}
            <button
              onClick={handleBookmarkToggle}
              className="p-1.5 rounded-lg hover:bg-[#404040] transition-colors"
              aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
              title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            >
              <svg 
                className={`w-5 h-5 ${isFavorite ? 'text-yellow-400 fill-current' : 'text-slate-400'}`}
                fill={isFavorite ? 'currentColor' : 'none'}
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
              </svg>
            </button>

            {/* Category Badge */}
            {faq.category && (
              <span className="text-xs font-medium px-3 py-1.5 rounded-full bg-[#3a3a3a] text-slate-300 hidden sm:inline-block">
                {faq.category}
              </span>
            )}

            {/* Animated Icon */}
            <svg
              className={`w-5 h-5 text-slate-400 transition-transform duration-300 ease-in-out flex-shrink-0 ${
                isOpen ? 'rotate-180' : ''
              }`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </div>
        </button>
      </h3>

      {/* Collapsible Content */}
      <div
        id={`faq-content-${faq.id}`}
        role="region"
        aria-labelledby={faq.id}
        className={`overflow-hidden transition-all duration-500 ease-out ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
        style={{
          maxHeight: isOpen && contentRef.current 
            ? `${contentRef.current.scrollHeight}px` 
            : '0',
          transitionProperty: 'max-height, opacity',
          transitionDuration: '500ms, 400ms'
        }}
      >
        <div 
          ref={contentRef}
          className={`px-6 pb-5 pt-1 ${isOpen ? 'animate-fadeIn' : ''}`}
        >
          <p className="text-slate-300 leading-relaxed">
            {faq.answer}
          </p>
          
          {/* Voting Section */}
          <div className="mt-4 pt-4 border-t border-slate-700">
            <p className="text-sm text-slate-400 mb-2">Was this answer helpful?</p>
            <div className="flex items-center gap-3">
              <button
                onClick={() => handleVote('helpful')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  userVote === 'helpful'
                    ? 'bg-green-500/20 text-green-300 border-2 border-green-500/50'
                    : 'bg-[#3a3a3a] text-slate-300 hover:bg-[#404040] border border-slate-700'
                }`}
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                </svg>
                <span>Helpful</span>
              </button>
              
              <button
                onClick={() => handleVote('notHelpful')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  userVote === 'notHelpful'
                    ? 'bg-red-500/20 text-red-300 border-2 border-red-500/50'
                    : 'bg-[#3a3a3a] text-slate-300 hover:bg-[#404040] border border-slate-700'
                }`}
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14H5.236a2 2 0 01-1.789-2.894l3.5-7A2 2 0 018.736 3h4.018a2 2 0 01.485.06l3.76.94m-7 10v5a2 2 0 002 2h.096c.5 0 .905-.405.905-.904 0-.715.211-1.413.608-2.008L17 13V4m-7 10h2m5-10h2a2 2 0 012 2v6a2 2 0 01-2 2h-2.5" />
                </svg>
                <span>Not Helpful</span>
              </button>
            </div>
          </div>

          {/* Share & Copy Link Section */}
          <div className="mt-4 pt-4 border-t border-slate-700">
            <div className="flex items-center gap-2">
              <button
                onClick={handleCopyLink}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-300 bg-[#3a3a3a] hover:bg-[#404040] rounded-2xl transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-slate-600"
              >
                {copied ? (
                  <>
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>Link Copied!</span>
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                    <span>Copy Link</span>
                  </>
                )}
              </button>

              {/* Share Button */}
              <div className="relative">
                <button
                  onClick={() => setShowShareMenu(!showShareMenu)}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-300 bg-[#3a3a3a] hover:bg-[#404040] rounded-2xl transition-colors duration-200"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                  </svg>
                  <span>Share</span>
                </button>

                {/* Share Menu */}
                {showShareMenu && (
                  <div className="absolute bottom-full mb-2 left-0 bg-[#333333] border border-slate-700 rounded-xl shadow-lg py-1 min-w-[150px] z-10">
                    {navigator.share && (
                      <button
                        onClick={() => handleShare('native')}
                        className="w-full px-4 py-2 text-left text-sm text-slate-300 hover:bg-[#3a3a3a] transition-colors"
                      >
                        Share...
                      </button>
                    )}
                    <button
                      onClick={() => handleShare('email')}
                      className="w-full px-4 py-2 text-left text-sm text-slate-300 hover:bg-[#3a3a3a] transition-colors"
                    >
                      Email
                    </button>
                  </div>
                )}
              </div>
            </div>
            <p className="mt-2 text-xs text-slate-500">
              Share this direct link to jump straight to this question
            </p>
          </div>

          {/* Related Questions */}
          {relatedFAQs.length > 0 && (
            <div className="mt-4 pt-4 border-t border-slate-700">
              <h4 className="text-sm font-semibold text-slate-300 mb-3">Related Questions</h4>
              <div className="space-y-2">
                {relatedFAQs.map(related => (
                  <button
                    key={related.id}
                    onClick={() => onRelatedClick(related.id)}
                    className="w-full text-left px-3 py-2 bg-[#3a3a3a] hover:bg-[#404040] rounded-xl transition-colors text-sm text-slate-300 border border-slate-700"
                  >
                    <div className="flex items-start gap-2">
                      <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                      <span className="line-clamp-2">{related.question}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/**
 * FAQItemSkeleton Component
 * Loading placeholder for better UX
 */
export const FAQItemSkeleton = () => {
  return (
    <div className="border-b border-slate-200 last:border-b-0">
      <div className="px-6 py-5 animate-pulse">
        <div className="flex items-center justify-between gap-4">
          <div className="flex-1 h-5 bg-slate-200 rounded"></div>
          <div className="w-5 h-5 bg-slate-200 rounded"></div>
        </div>
      </div>
    </div>
  );
};
