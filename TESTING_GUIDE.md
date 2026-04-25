# Testing Guide for FAQ Component

This guide outlines how to manually test all features and demonstrates what automated tests would cover.

## 🧪 Manual Testing Checklist

### 1. Basic Accordion Functionality

#### Test Case 1.1: Click to Expand
- [ ] Click on any FAQ question
- [ ] ✅ Expected: Question expands with smooth animation
- [ ] ✅ Expected: Answer text becomes visible
- [ ] ✅ Expected: Chevron icon rotates 180°

#### Test Case 1.2: Click to Collapse
- [ ] Click on an open FAQ question
- [ ] ✅ Expected: Question collapses smoothly
- [ ] ✅ Expected: Answer text fades out
- [ ] ✅ Expected: Chevron icon rotates back

#### Test Case 1.3: Exclusive Accordion Behavior
- [ ] Open FAQ #1
- [ ] Open FAQ #2
- [ ] ✅ Expected: FAQ #1 automatically closes
- [ ] ✅ Expected: Only FAQ #2 remains open
- [ ] 📊 Analytics: Check console for "expand" and "collapse" events

---

### 2. Deep-Linking Features

#### Test Case 2.1: Direct URL Navigation
- [ ] Navigate to: `/#what-is-react`
- [ ] ✅ Expected: Page loads with "What is React?" expanded
- [ ] ✅ Expected: Smooth scroll to the question
- [ ] ✅ Expected: URL hash remains in address bar
- [ ] 📊 Analytics: Check for "deep_link" event in console

#### Test Case 2.2: Quick Link Buttons
- [ ] Click "React Hooks" button in demo section
- [ ] ✅ Expected: URL updates to `/#react-hooks`
- [ ] ✅ Expected: "React Hooks" question opens
- [ ] ✅ Expected: Smooth scroll animation
- [ ] ✅ Expected: Previous question closes

#### Test Case 2.3: Browser Back/Forward
- [ ] Click multiple FAQ items
- [ ] Press browser back button
- [ ] ✅ Expected: Previous FAQ reopens
- [ ] ✅ Expected: Current FAQ closes
- [ ] Press forward button
- [ ] ✅ Expected: Next FAQ reopens

#### Test Case 2.4: Invalid Hash
- [ ] Navigate to: `/#invalid-question-id`
- [ ] ✅ Expected: Page loads normally
- [ ] ✅ Expected: No FAQ is expanded
- [ ] ✅ Expected: No error in console

---

### 3. Search Functionality

#### Test Case 3.1: Real-Time Filtering
- [ ] Type "react" in search bar
- [ ] ✅ Expected: FAQ list filters in real-time
- [ ] ✅ Expected: Result count updates
- [ ] ✅ Expected: Non-matching items disappear
- [ ] 📊 Analytics: Check "search" event after 3+ characters

#### Test Case 3.2: Search by Question
- [ ] Search for: "state management"
- [ ] ✅ Expected: Shows "What are the best practices for state management?"
- [ ] ✅ Expected: Shows correct result count

#### Test Case 3.3: Search by Answer Content
- [ ] Search for: "virtual dom"
- [ ] ✅ Expected: Shows "What is React?" (contains "virtual DOM" in answer)
- [ ] ✅ Expected: Content-based search works

#### Test Case 3.4: Search by Category
- [ ] Search for: "hooks"
- [ ] ✅ Expected: Shows all questions in "Hooks" category
- [ ] ✅ Expected: Category badges visible

#### Test Case 3.5: No Results
- [ ] Search for: "xyz123notfound"
- [ ] ✅ Expected: Shows "No questions found" message
- [ ] ✅ Expected: Shows clear search button
- [ ] ✅ Expected: Result count shows 0

#### Test Case 3.6: Clear Search
- [ ] Type any search term
- [ ] Click X button (clear)
- [ ] ✅ Expected: Search input clears
- [ ] ✅ Expected: All FAQs reappear
- [ ] ✅ Expected: Focus returns to search input

---

### 4. Keyboard Accessibility

#### Test Case 4.1: Tab Navigation
- [ ] Press Tab repeatedly
- [ ] ✅ Expected: Focus moves through interactive elements
- [ ] ✅ Expected: Visible focus indicator on each element
- [ ] ✅ Expected: Focus order is logical (top to bottom)

#### Test Case 4.2: Enter Key to Toggle
- [ ] Tab to a FAQ item
- [ ] Press Enter
- [ ] ✅ Expected: FAQ expands
- [ ] Press Enter again
- [ ] ✅ Expected: FAQ collapses

#### Test Case 4.3: Space Key to Toggle
- [ ] Tab to a FAQ item
- [ ] Press Space
- [ ] ✅ Expected: FAQ expands (same as Enter)
- [ ] Press Space again
- [ ] ✅ Expected: FAQ collapses

#### Test Case 4.4: Search Keyboard Shortcut
- [ ] Press Cmd+K (Mac) or Ctrl+K (Windows)
- [ ] ✅ Expected: Search input receives focus
- [ ] ✅ Expected: Works from anywhere on page
- [ ] ✅ Expected: Can start typing immediately

#### Test Case 4.5: Focus Management on Deep-Link
- [ ] Navigate to `/#performance-optimization`
- [ ] ✅ Expected: Page loads
- [ ] ✅ Expected: FAQ item receives focus (after animation)
- [ ] ✅ Expected: Can immediately use keyboard

---

### 5. Screen Reader Testing

#### Test Case 5.1: ARIA Attributes (Inspect Element)
- [ ] Inspect any FAQ button
- [ ] ✅ Expected: Has `aria-expanded="true"` when open
- [ ] ✅ Expected: Has `aria-expanded="false"` when closed
- [ ] ✅ Expected: Has `aria-controls` pointing to content ID

#### Test Case 5.2: Content Region
- [ ] Inspect expanded FAQ content
- [ ] ✅ Expected: Has `role="region"`
- [ ] ✅ Expected: Has `aria-labelledby` pointing to question

#### Test Case 5.3: Search Announcements
- [ ] Inspect search results count
- [ ] ✅ Expected: Has `role="status"`
- [ ] ✅ Expected: Has `aria-live="polite"`
- [ ] 🔊 Screen Reader: Should announce result count changes

---

### 6. SEO Verification

#### Test Case 6.1: JSON-LD Schema
- [ ] Open browser DevTools
- [ ] Go to Elements tab
- [ ] Find `<head>` section
- [ ] ✅ Expected: Contains `<script type="application/ld+json">`
- [ ] ✅ Expected: Schema contains "@type": "FAQPage"
- [ ] ✅ Expected: All FAQ questions are in mainEntity array

#### Test Case 6.2: Meta Tags
- [ ] Inspect `<head>`
- [ ] ✅ Expected: Has description meta tag
- [ ] ✅ Expected: Has keywords meta tag
- [ ] ✅ Expected: Title is descriptive

#### Test Case 6.3: Semantic HTML
- [ ] Inspect FAQ structure
- [ ] ✅ Expected: Uses `<h3>` for questions
- [ ] ✅ Expected: Uses `<button>` for clickable elements
- [ ] ✅ Expected: Proper heading hierarchy

---

### 7. Analytics Verification

#### Test Case 7.1: FAQ Expand Event
- [ ] Open browser console
- [ ] Click any FAQ item
- [ ] ✅ Expected: Console shows "📊 Analytics Event:"
- [ ] ✅ Expected: eventName: "faq_interaction"
- [ ] ✅ Expected: action: "expand"
- [ ] ✅ Expected: eventLabel contains FAQ ID

#### Test Case 7.2: FAQ Collapse Event
- [ ] Click open FAQ to close it
- [ ] ✅ Expected: Console shows analytics event
- [ ] ✅ Expected: action: "collapse"
- [ ] ✅ Expected: Contains previousId

#### Test Case 7.3: Search Event
- [ ] Type 4+ characters in search
- [ ] ✅ Expected: Console shows search event
- [ ] ✅ Expected: Contains query text
- [ ] ✅ Expected: Contains resultCount

#### Test Case 7.4: Deep-Link Event
- [ ] Navigate to `/#mern-stack`
- [ ] ✅ Expected: Console shows deep_link event
- [ ] ✅ Expected: Contains source: "url_hash"

---

### 8. Responsive Design

#### Test Case 8.1: Mobile View (375px)
- [ ] Resize browser to 375px width
- [ ] ✅ Expected: Layout adapts smoothly
- [ ] ✅ Expected: Text remains readable
- [ ] ✅ Expected: Buttons are tappable (44px min)
- [ ] ✅ Expected: Category badges may hide (check sm: breakpoint)

#### Test Case 8.2: Tablet View (768px)
- [ ] Resize to 768px width
- [ ] ✅ Expected: Optimal layout
- [ ] ✅ Expected: Proper padding and spacing

#### Test Case 8.3: Desktop View (1440px)
- [ ] Resize to 1440px width
- [ ] ✅ Expected: Content centered (max-w-4xl)
- [ ] ✅ Expected: No horizontal overflow

---

### 9. Performance Testing

#### Test Case 9.1: Initial Load
- [ ] Hard refresh page (Cmd+Shift+R)
- [ ] ✅ Expected: Page loads quickly (<2s)
- [ ] ✅ Expected: No layout shift
- [ ] ✅ Expected: Smooth animations

#### Test Case 9.2: Search Performance
- [ ] Type rapidly in search box
- [ ] ✅ Expected: No lag or delay
- [ ] ✅ Expected: Smooth filtering
- [ ] ✅ Expected: No console errors

#### Test Case 9.3: Rapid Clicking
- [ ] Click FAQ items rapidly
- [ ] ✅ Expected: Animations complete smoothly
- [ ] ✅ Expected: No visual glitches
- [ ] ✅ Expected: State remains consistent

---

### 10. Edge Cases

#### Test Case 10.1: Empty Search Result
- [ ] Search for non-existent term
- [ ] ✅ Expected: Shows helpful empty state
- [ ] ✅ Expected: Offers to clear search
- [ ] ✅ Expected: No console errors

#### Test Case 10.2: Long FAQ Content
- [ ] Open FAQ with long answer
- [ ] ✅ Expected: Content expands fully
- [ ] ✅ Expected: max-h-96 applies for very long content
- [ ] ✅ Expected: Content is readable

#### Test Case 10.3: Special Characters in Search
- [ ] Search for: "React & Redux?"
- [ ] ✅ Expected: Search works correctly
- [ ] ✅ Expected: No errors with special chars

---

## 🔬 Automated Testing Examples

### Unit Tests (Jest + React Testing Library)

```typescript
// useFAQ.test.ts
describe('useFAQ Hook', () => {
  it('should open FAQ item when toggled', () => {
    const { result } = renderHook(() => useFAQ({ faqData }));
    
    act(() => {
      result.current.toggleFAQ('what-is-react');
    });
    
    expect(result.current.openId).toBe('what-is-react');
  });

  it('should close previously open item when opening new one', () => {
    const { result } = renderHook(() => useFAQ({ faqData }));
    
    act(() => {
      result.current.toggleFAQ('item-1');
      result.current.toggleFAQ('item-2');
    });
    
    expect(result.current.openId).toBe('item-2');
  });

  it('should filter FAQs based on search query', () => {
    const { result } = renderHook(() => useFAQ({ faqData }));
    
    act(() => {
      result.current.setSearchQuery('react');
    });
    
    expect(result.current.filteredFAQs.length).toBeLessThan(faqData.length);
  });
});
```

### Component Tests

```typescript
// FAQItem.test.tsx
describe('FAQItem Component', () => {
  it('should render question text', () => {
    render(
      <FAQItem
        faq={mockFAQ}
        isOpen={false}
        onToggle={jest.fn()}
        isInitialLoad={false}
      />
    );
    
    expect(screen.getByText(mockFAQ.question)).toBeInTheDocument();
  });

  it('should call onToggle when clicked', () => {
    const onToggle = jest.fn();
    render(
      <FAQItem
        faq={mockFAQ}
        isOpen={false}
        onToggle={onToggle}
        isInitialLoad={false}
      />
    );
    
    fireEvent.click(screen.getByText(mockFAQ.question));
    expect(onToggle).toHaveBeenCalledWith(mockFAQ.id);
  });

  it('should show answer when isOpen is true', () => {
    render(
      <FAQItem
        faq={mockFAQ}
        isOpen={true}
        onToggle={jest.fn()}
        isInitialLoad={false}
      />
    );
    
    expect(screen.getByText(mockFAQ.answer)).toBeVisible();
  });
});
```

### Accessibility Tests

```typescript
// Accessibility.test.tsx
describe('Accessibility', () => {
  it('should have no accessibility violations', async () => {
    const { container } = render(<FAQList />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('should support keyboard navigation', () => {
    render(<FAQList />);
    const firstButton = screen.getAllByRole('button')[0];
    
    firstButton.focus();
    fireEvent.keyDown(firstButton, { key: 'Enter' });
    
    expect(firstButton).toHaveAttribute('aria-expanded', 'true');
  });
});
```

### Integration Tests

```typescript
// FAQList.integration.test.tsx
describe('FAQ List Integration', () => {
  it('should filter items when searching', () => {
    render(<FAQList />);
    
    const searchInput = screen.getByPlaceholderText(/search/i);
    fireEvent.change(searchInput, { target: { value: 'react' } });
    
    const faqItems = screen.getAllByRole('button');
    expect(faqItems.length).toBeLessThan(10);
  });

  it('should open FAQ from deep link', () => {
    window.location.hash = '#what-is-react';
    render(<FAQList />);
    
    const faqButton = screen.getByText(/what is react/i);
    expect(faqButton).toHaveAttribute('aria-expanded', 'true');
  });
});
```

### E2E Tests (Cypress/Playwright)

```typescript
// e2e/faq.spec.ts
describe('FAQ E2E Tests', () => {
  it('should navigate using deep links', () => {
    cy.visit('/#react-hooks');
    cy.get('[aria-expanded="true"]').should('contain', 'React Hooks');
    cy.url().should('include', '#react-hooks');
  });

  it('should search and filter FAQs', () => {
    cy.visit('/');
    cy.get('input[placeholder*="Search"]').type('performance');
    cy.get('[role="button"]').should('have.length.lessThan', 10);
  });

  it('should track analytics events', () => {
    cy.visit('/');
    cy.window().then((win) => {
      cy.spy(console, 'log');
    });
    cy.get('[role="button"]').first().click();
    cy.get('@console.log').should('be.calledWith', '📊 Analytics Event:');
  });
});
```

---

## 📊 Test Coverage Goals

- **Unit Tests**: >80% code coverage
- **Integration Tests**: All user flows covered
- **E2E Tests**: Critical paths tested
- **Accessibility Tests**: WCAG 2.1 AA compliance
- **Performance Tests**: Load time <2s, interaction <100ms

---

## 🚀 Quick Test Commands

```bash
# Run all tests
npm test

# Run tests with coverage
npm test -- --coverage

# Run E2E tests
npm run test:e2e

# Run accessibility audit
npm run test:a11y

# Run performance tests
npm run test:performance
```

---

## ✅ Pre-Production Checklist

Before deploying, ensure:
- [ ] All manual tests pass
- [ ] Unit test coverage >80%
- [ ] No accessibility violations
- [ ] Performance metrics met
- [ ] Analytics events fire correctly
- [ ] SEO schema validates
- [ ] Cross-browser testing complete
- [ ] Mobile responsiveness verified

---

**Happy Testing! 🧪**
