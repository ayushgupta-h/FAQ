/**
 * Analytics Dashboard Component
 * Displays comprehensive FAQ analytics and insights
 */

import { useState, useEffect } from 'react';
import {
  getTopViewedFAQs,
  getTopSearches,
  getZeroResultSearches,
  getTopDropOffs,
  calculateCTR,
  getAnalyticsMetrics
} from '../utils/analytics';

export const AnalyticsDashboard = ({ faqData, abVariant }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [metrics, setMetrics] = useState({
    topViewed: [],
    topSearches: [],
    zeroResults: [],
    topDropOffs: [],
    abMetrics: null
  });

  // Refresh metrics
  const refreshMetrics = () => {
    const analytics = getAnalyticsMetrics();
    setMetrics({
      topViewed: getTopViewedFAQs(5),
      topSearches: getTopSearches(5),
      zeroResults: getZeroResultSearches(5),
      topDropOffs: getTopDropOffs(5),
      abMetrics: analytics.abTestMetrics
    });
  };

  useEffect(() => {
    refreshMetrics();
    
    // Auto-refresh every 5 seconds when expanded
    if (isExpanded) {
      const interval = setInterval(refreshMetrics, 5000);
      return () => clearInterval(interval);
    }
  }, [isExpanded]);

  const getFAQTitle = (id) => {
    const faq = faqData.find(f => f.id === id);
    return faq ? faq.question : id;
  };

  if (!isExpanded) {
    return (
      <div className="fixed bottom-4 right-4 z-50">
        <button
          onClick={() => setIsExpanded(true)}
          className="flex items-center gap-2 px-4 py-3 bg-[#333333] text-white rounded-2xl shadow-lg border border-slate-700 hover:bg-[#3a3a3a] transition-colors"
          aria-label="Open analytics dashboard"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          <span className="font-medium">Analytics</span>
        </button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 w-96 max-h-[80vh] overflow-y-auto bg-[#2a2a2a] rounded-2xl shadow-2xl border border-slate-700">
      {/* Header */}
      <div className="sticky top-0 bg-[#333333] px-4 py-3 border-b border-slate-700 flex items-center justify-between rounded-t-2xl">
        <div className="flex items-center gap-2">
          <svg className="w-5 h-5 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          <h3 className="font-semibold text-white">Analytics Dashboard</h3>
        </div>
        <button
          onClick={() => setIsExpanded(false)}
          className="text-slate-400 hover:text-white transition-colors"
          aria-label="Close dashboard"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div className="p-4 space-y-4">
        {/* A/B Test Variant */}
        <div className="bg-[#333333] rounded-xl p-3 border border-slate-700">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-slate-300">A/B Test Variant</span>
            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
              abVariant === 'variantA' ? 'bg-blue-500/20 text-blue-300' : 'bg-purple-500/20 text-purple-300'
            }`}>
              {abVariant === 'variantA' ? 'A (Original)' : 'B (Optimized)'}
            </span>
          </div>
          {metrics.abMetrics && (
            <div className="grid grid-cols-3 gap-2 text-xs">
              <div className="text-center">
                <div className="text-slate-400">Opens</div>
                <div className="text-white font-semibold">{metrics.abMetrics[abVariant].opens}</div>
              </div>
              <div className="text-center">
                <div className="text-slate-400">Votes</div>
                <div className="text-white font-semibold">{metrics.abMetrics[abVariant].votes}</div>
              </div>
              <div className="text-center">
                <div className="text-slate-400">Copies</div>
                <div className="text-white font-semibold">{metrics.abMetrics[abVariant].copyClicks}</div>
              </div>
            </div>
          )}
        </div>

        {/* Top Viewed FAQs */}
        <MetricSection
          title="Most Viewed FAQs"
          icon="👁️"
          items={metrics.topViewed}
          renderItem={(item) => (
            <div className="flex justify-between items-start">
              <span className="text-sm text-slate-300 flex-1 line-clamp-2">
                {getFAQTitle(item.id)}
              </span>
              <span className="text-xs font-semibold text-white ml-2">{item.count}</span>
            </div>
          )}
          emptyMessage="No views yet"
        />

        {/* Top Searches */}
        <MetricSection
          title="Top Searches"
          icon="🔍"
          items={metrics.topSearches}
          renderItem={(item) => (
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-300">"{item.query}"</span>
              <span className="text-xs font-semibold text-white">{item.count}</span>
            </div>
          )}
          emptyMessage="No searches yet"
        />

        {/* Zero Result Searches */}
        <MetricSection
          title="Zero-Result Searches"
          icon="⚠️"
          items={metrics.zeroResults}
          renderItem={(item) => (
            <div className="flex justify-between items-center">
              <span className="text-sm text-amber-300">"{item.query}"</span>
              <span className="text-xs font-semibold text-white">{item.count}</span>
            </div>
          )}
          emptyMessage="No zero-result searches"
          variant="warning"
        />

        {/* Top Drop-offs */}
        <MetricSection
          title="Top Drop-off Points"
          icon="📉"
          items={metrics.topDropOffs}
          renderItem={(item) => (
            <div className="flex justify-between items-start">
              <span className="text-sm text-slate-300 flex-1 line-clamp-2">
                {getFAQTitle(item.id)}
              </span>
              <span className="text-xs font-semibold text-white ml-2">{item.count}</span>
            </div>
          )}
          emptyMessage="No drop-offs tracked"
        />

        {/* CTR Metrics */}
        <div className="bg-[#333333] rounded-xl p-3 border border-slate-700">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-lg">📊</span>
            <h4 className="text-sm font-semibold text-white">CTR Metrics</h4>
          </div>
          <div className="space-y-2">
            {metrics.topViewed.slice(0, 3).map(item => {
              const ctr = calculateCTR(item.id);
              return (
                <div key={item.id} className="text-xs">
                  <div className="text-slate-400 mb-1 line-clamp-1">
                    {getFAQTitle(item.id)}
                  </div>
                  <div className="flex gap-3">
                    <span className="text-slate-300">
                      Copy: <span className="text-white font-semibold">{ctr.copyLinkCTR}%</span>
                    </span>
                    <span className="text-slate-300">
                      Share: <span className="text-white font-semibold">{ctr.shareCTR}%</span>
                    </span>
                  </div>
                </div>
              );
            })}
            {metrics.topViewed.length === 0 && (
              <p className="text-xs text-slate-500 text-center py-2">No CTR data yet</p>
            )}
          </div>
        </div>

        {/* Refresh Button */}
        <button
          onClick={refreshMetrics}
          className="w-full py-2 px-4 bg-[#3a3a3a] hover:bg-[#404040] text-slate-300 rounded-xl text-sm font-medium transition-colors border border-slate-700"
        >
          Refresh Metrics
        </button>
      </div>
    </div>
  );
};

/**
 * Reusable Metric Section Component
 */
const MetricSection = ({ title, icon, items, renderItem, emptyMessage, variant = 'default' }) => {
  const bgColor = variant === 'warning' ? 'bg-amber-500/10' : 'bg-[#333333]';
  const borderColor = variant === 'warning' ? 'border-amber-500/30' : 'border-slate-700';

  return (
    <div className={`${bgColor} rounded-xl p-3 border ${borderColor}`}>
      <div className="flex items-center gap-2 mb-2">
        <span className="text-lg">{icon}</span>
        <h4 className="text-sm font-semibold text-white">{title}</h4>
      </div>
      <div className="space-y-2">
        {items.length > 0 ? (
          items.map((item, index) => (
            <div key={index}>
              {renderItem(item)}
            </div>
          ))
        ) : (
          <p className="text-xs text-slate-500 text-center py-2">{emptyMessage}</p>
        )}
      </div>
    </div>
  );
};
