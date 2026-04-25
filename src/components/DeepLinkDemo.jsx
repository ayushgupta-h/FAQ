/**
 * DeepLinkDemo Component (Optional)
 * Demonstrates deep-linking functionality with quick links
 * Can be hidden in production, shown for demo purposes
 */

export const DeepLinkDemo = ({ links, onLinkClick }) => {
  const handleClick = (id) => {
    window.location.hash = id;
    if (onLinkClick) {
      onLinkClick(id);
    }
  };

  return (
    <div className="mb-8 p-4 bg-indigo-50 border border-indigo-200 rounded-lg">
      <h3 className="text-sm font-semibold text-indigo-900 mb-3 flex items-center gap-2">
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z" clipRule="evenodd" />
        </svg>
        Try Deep-Linking (Click to jump to FAQ)
      </h3>
      <div className="flex flex-wrap gap-2">
        {links.map(({ id, label }) => (
          <button
            key={id}
            onClick={() => handleClick(id)}
            className="inline-flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-indigo-700 bg-white border border-indigo-300 rounded-md hover:bg-indigo-50 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
            </svg>
            {label}
          </button>
        ))}
      </div>
      <p className="mt-3 text-xs text-indigo-700">
        💡 Tip: Share these URLs with the hash to link directly to specific questions!
      </p>
    </div>
  );
};
