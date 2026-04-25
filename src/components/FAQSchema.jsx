/**
 * FAQSchema Component
 * Injects structured data (JSON-LD) for SEO
 * Helps search engines understand and display FAQ content in rich snippets
 */

import { useEffect } from 'react';
import { generateFAQSchema } from '../data/faqData';

export const FAQSchema = ({ faqs }) => {
  useEffect(() => {
    // Generate schema markup
    const schema = generateFAQSchema(faqs);
    
    // Create script element
    const scriptId = 'faq-schema-markup';
    let scriptElement = document.getElementById(scriptId);
    
    if (!scriptElement) {
      scriptElement = document.createElement('script');
      scriptElement.id = scriptId;
      scriptElement.type = 'application/ld+json';
      document.head.appendChild(scriptElement);
    }
    
    // Update content
    scriptElement.textContent = JSON.stringify(schema, null, 2);
    
    // Cleanup on unmount
    return () => {
      const element = document.getElementById(scriptId);
      if (element) {
        element.remove();
      }
    };
  }, [faqs]);

  // This component doesn't render anything visible
  return null;
};

/**
 * Alternative: Inline Schema Component
 * Can be used if you prefer inline script tags
 */
export const InlineFAQSchema = ({ faqs }) => {
  const schema = generateFAQSchema(faqs);
  
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema, null, 2)
      }}
    />
  );
};
