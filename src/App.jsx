/**
 * Main App Component
 * Enterprise-level FAQ application with comprehensive features:
 * - Deep-linking, search, category filters
 * - Votes, favorites, recent views
 * - Related questions, expand/collapse all
 * - Analytics dashboard with A/B testing
 */

import { FAQList, AnalyticsDashboard } from './components';
import { faqData } from './data/faqData';
import { getStorageItem, STORAGE_KEYS } from './utils/storage';

export default function App() {
  const abVariant = getStorageItem(STORAGE_KEYS.AB_VARIANT, 'variantA');

  return (
    <div className="min-h-screen bg-[#2a2a2a]">
      {/* Main Content */}
      <main className="py-12 px-4 sm:px-6 lg:px-8">
        <FAQList
          enableDeepLinking={true}
          enableSearch={true}
          enableSchema={true}
        />
      </main>

      {/* Analytics Dashboard */}
      <AnalyticsDashboard faqData={faqData} abVariant={abVariant} />
    </div>
  );
}
