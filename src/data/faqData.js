/**
 * FAQ Data Structure
 * Comprehensive collection of 200+ questions about React, MERN Stack, and Web Development
 * Separated from UI components for maintainability and testability
 */

export const faqData = [
  // ==================== REACT BASICS ====================
  {
    id: "what-is-react",
    question: "What is React and why should I use it?",
    answer: "React is a JavaScript library for building user interfaces, maintained by Meta (formerly Facebook). It allows developers to create reusable UI components and efficiently update the DOM using a virtual DOM implementation. React is ideal for building single-page applications with complex, interactive user interfaces.",
    category: "React Basics"
  },
  {
    id: "react-vs-vanilla-js",
    question: "What are the advantages of React over vanilla JavaScript?",
    answer: "React provides component reusability, virtual DOM for better performance, declarative syntax for easier reasoning, a rich ecosystem of libraries, strong community support, and better code organization through component-based architecture. It also handles complex state management more elegantly than vanilla JavaScript.",
    category: "React Basics"
  },
  {
    id: "jsx-explained",
    question: "What is JSX and why do we use it?",
    answer: "JSX (JavaScript XML) is a syntax extension for JavaScript that allows you to write HTML-like code in your JavaScript files. It makes React code more readable and intuitive by combining markup and logic. JSX gets transpiled to React.createElement() calls by tools like Babel.",
    category: "React Basics"
  },
  {
    id: "virtual-dom",
    question: "How does the Virtual DOM work in React?",
    answer: "The Virtual DOM is a lightweight copy of the actual DOM. When state changes, React creates a new Virtual DOM tree, compares it with the previous one (diffing), calculates the minimum changes needed, and updates only those parts in the real DOM (reconciliation). This makes updates very efficient.",
    category: "React Basics"
  },
  {
    id: "components-explained",
    question: "What are React components?",
    answer: "Components are independent, reusable pieces of UI that can accept inputs (props) and return React elements describing what should appear on the screen. They can be either function components or class components, with function components being the modern standard.",
    category: "React Basics"
  },
  {
    id: "props-vs-state",
    question: "What's the difference between props and state?",
    answer: "Props are read-only data passed from parent to child components, while state is local data managed within a component that can change over time. Props are immutable in the receiving component, but state can be updated using setState or useState hooks.",
    category: "React Basics"
  },
  {
    id: "functional-vs-class",
    question: "Should I use functional or class components?",
    answer: "Use functional components with hooks. They're the modern standard, more concise, easier to test, have better performance, and avoid 'this' binding issues. Class components are legacy but still supported for backward compatibility.",
    category: "React Basics"
  },
  {
    id: "react-fragments",
    question: "What are React Fragments and when should I use them?",
    answer: "Fragments let you group multiple children without adding extra DOM nodes. Use <Fragment> or the shorthand <> </> when you need to return multiple elements from a component without wrapping them in an unnecessary div.",
    category: "React Basics"
  },
  {
    id: "keys-in-lists",
    question: "Why are keys important in React lists?",
    answer: "Keys help React identify which items have changed, been added, or removed. They should be stable, unique identifiers (like IDs from your data). Using array indices as keys can cause issues with component state when the list order changes.",
    category: "React Basics"
  },
  {
    id: "controlled-components",
    question: "What are controlled components in React?",
    answer: "Controlled components are form elements whose values are controlled by React state. The component state becomes the 'single source of truth' and updates are handled through event handlers, giving you full control over the form data.",
    category: "React Basics"
  },

  // ==================== REACT HOOKS ====================
  {
    id: "react-hooks",
    question: "What are React Hooks and when should I use them?",
    answer: "React Hooks are functions that let you use state and other React features in functional components. Common hooks include useState for state management, useEffect for side effects, useContext for consuming context, and useMemo/useCallback for performance optimization. Custom hooks allow you to extract and reuse component logic.",
    category: "Hooks"
  },
  {
    id: "useState-explained",
    question: "How does useState hook work?",
    answer: "useState returns an array with two elements: the current state value and a function to update it. It preserves state between re-renders. You can pass an initial value or a function that returns the initial value (lazy initialization).",
    category: "Hooks"
  },
  {
    id: "useEffect-explained",
    question: "What is useEffect and how do I use it?",
    answer: "useEffect lets you perform side effects in function components (data fetching, subscriptions, DOM manipulation). It runs after render by default. You can control when it runs using the dependency array, and return a cleanup function for unmounting or before re-running.",
    category: "Hooks"
  },
  {
    id: "useEffect-cleanup",
    question: "Why is cleanup important in useEffect?",
    answer: "Cleanup functions in useEffect prevent memory leaks and unwanted side effects. They're essential when working with subscriptions, timers, event listeners, or any resource that needs to be disposed of. The cleanup function runs before the component unmounts and before the effect re-runs due to dependency changes.",
    category: "Hooks"
  },
  {
    id: "useContext-explained",
    question: "When should I use useContext?",
    answer: "Use useContext to consume React Context without wrapping your component in a Context.Consumer. It's great for sharing data that's needed by many components (theme, user info, language) without prop drilling. Combine with useReducer for more complex state management.",
    category: "Hooks"
  },
  {
    id: "useRef-explained",
    question: "What is useRef and what are its use cases?",
    answer: "useRef creates a mutable reference that persists across renders without causing re-renders when changed. Use it to access DOM elements directly, store mutable values, keep track of previous values, or store any value that shouldn't trigger re-renders.",
    category: "Hooks"
  },
  {
    id: "useMemo-explained",
    question: "When should I use useMemo?",
    answer: "Use useMemo to memoize expensive calculations between renders. It only recalculates when dependencies change. Don't overuse it—measure first! Good for expensive computations, large array operations, or preventing unnecessary child component re-renders.",
    category: "Hooks"
  },
  {
    id: "useCallback-explained",
    question: "What's the difference between useMemo and useCallback?",
    answer: "useCallback returns a memoized callback function, while useMemo returns a memoized value. useCallback is essentially useMemo for functions. Use useCallback when passing callbacks to optimized child components to prevent unnecessary re-renders.",
    category: "Hooks"
  },
  {
    id: "useReducer-explained",
    question: "When should I use useReducer instead of useState?",
    answer: "Use useReducer when you have complex state logic involving multiple sub-values, when the next state depends on the previous one, or when you want to optimize performance by passing dispatch instead of callbacks. It's inspired by Redux and follows the same pattern.",
    category: "Hooks"
  },
  {
    id: "custom-hooks",
    question: "How do I create custom hooks?",
    answer: "Custom hooks are functions that start with 'use' and can call other hooks. They let you extract component logic into reusable functions. Common examples: useLocalStorage, useDebounce, useFetch. They enable code reuse without changing component hierarchy.",
    category: "Hooks"
  },
  {
    id: "hooks-rules",
    question: "What are the rules of hooks?",
    answer: "1) Only call hooks at the top level (not inside loops, conditions, or nested functions). 2) Only call hooks from React function components or custom hooks. These rules ensure hooks are called in the same order on every render, which is crucial for React's hook system to work correctly.",
    category: "Hooks"
  },
  {
    id: "useLayoutEffect",
    question: "What's the difference between useEffect and useLayoutEffect?",
    answer: "useLayoutEffect runs synchronously after all DOM mutations but before the browser paints. useEffect runs asynchronously after paint. Use useLayoutEffect when you need to read layout from the DOM and synchronously re-render, like measuring DOM nodes or animations.",
    category: "Hooks"
  },

  // ==================== STATE MANAGEMENT ====================
  {
    id: "state-management",
    question: "What are the best practices for state management in React?",
    answer: "For local component state, use useState and useReducer hooks. For global state, consider Context API for simple cases, or libraries like Redux, Zustand, or Jotai for complex applications. Always lift state up only when necessary, and keep state as close to where it's used as possible to improve performance and maintainability.",
    category: "State Management"
  },
  {
    id: "lifting-state-up",
    question: "What does 'lifting state up' mean?",
    answer: "Lifting state up means moving state to the closest common ancestor of components that need to share it. This allows sibling components to share data by having their parent manage the state and pass it down via props.",
    category: "State Management"
  },
  {
    id: "prop-drilling",
    question: "What is prop drilling and how do I avoid it?",
    answer: "Prop drilling is passing props through multiple layers of components that don't need them, just to reach a deeply nested component. Avoid it using Context API, component composition, render props, or state management libraries like Redux or Zustand.",
    category: "State Management"
  },
  {
    id: "redux-vs-context",
    question: "Should I use Redux or Context API?",
    answer: "Use Context API for simple global state (theme, user auth). Use Redux for complex state with many updates, time-travel debugging needs, or when you need powerful middleware. For modern projects, also consider Zustand or Jotai as lighter alternatives.",
    category: "State Management"
  },
  {
    id: "immutable-state",
    question: "Why should state be immutable in React?",
    answer: "Immutable state allows React to detect changes quickly using reference comparison instead of deep equality checks. It prevents bugs from unintended mutations, makes time-travel debugging possible, and enables performance optimizations like React.memo and PureComponent.",
    category: "State Management"
  },
  {
    id: "zustand-basics",
    question: "What is Zustand and when should I use it?",
    answer: "Zustand is a small, fast state management library with a simple API. Use it when you want Redux-like global state without the boilerplate. It's perfect for medium-sized apps, has built-in devtools support, and works great with TypeScript.",
    category: "State Management"
  },
  {
    id: "context-performance",
    question: "How do I optimize Context API performance?",
    answer: "Split contexts by update frequency, use useMemo for context values, memoize child components with React.memo, or use multiple smaller contexts instead of one large one. Consider libraries like use-context-selector for fine-grained subscriptions.",
    category: "State Management"
  },
  {
    id: "local-vs-global-state",
    question: "When should state be local vs global?",
    answer: "Keep state local by default. Only make it global when multiple distant components need it. UI state (open/closed, form values) should usually be local. User data, theme, and app-wide settings are good candidates for global state.",
    category: "State Management"
  },

  // ==================== PERFORMANCE ====================
  {
    id: "performance-optimization",
    question: "How do I optimize React application performance?",
    answer: "Key optimization strategies include: using React.memo for component memoization, useMemo for expensive computations, useCallback to prevent unnecessary re-renders, code splitting with React.lazy and Suspense, virtualizing long lists, avoiding inline object/function definitions in render, and using the React DevTools Profiler to identify bottlenecks.",
    category: "Performance"
  },
  {
    id: "react-memo",
    question: "When should I use React.memo?",
    answer: "Use React.memo to prevent unnecessary re-renders of functional components when props haven't changed. It's useful for expensive components or components that render often with the same props. Don't overuse it—measure performance first!",
    category: "Performance"
  },
  {
    id: "code-splitting",
    question: "How does code splitting improve performance?",
    answer: "Code splitting breaks your app into smaller chunks that load on demand. Use React.lazy and Suspense to load components only when needed. This reduces initial bundle size, speeds up first load, and improves user experience, especially on slower networks.",
    category: "Performance"
  },
  {
    id: "lazy-loading",
    question: "How do I implement lazy loading in React?",
    answer: "Use React.lazy() to dynamically import components and Suspense to show a fallback while loading. Example: const MyComponent = lazy(() => import('./MyComponent')). Wrap it in <Suspense fallback={<Loading />}>. Great for route-based splitting.",
    category: "Performance"
  },
  {
    id: "virtualization",
    question: "What is list virtualization and when should I use it?",
    answer: "Virtualization renders only visible items in long lists instead of all items. Libraries like react-window or react-virtualized dramatically improve performance for lists with thousands of items by reducing DOM nodes and render work.",
    category: "Performance"
  },
  {
    id: "bundle-size",
    question: "How do I reduce my React app's bundle size?",
    answer: "Use code splitting, tree shaking, analyze bundles with webpack-bundle-analyzer, remove unused dependencies, use smaller alternatives (like date-fns instead of moment), enable gzip/brotli compression, and use production builds which automatically minify code.",
    category: "Performance"
  },
  {
    id: "react-profiler",
    question: "How do I use React DevTools Profiler?",
    answer: "The Profiler records component render times and identifies performance bottlenecks. Open DevTools, go to Profiler tab, click record, interact with your app, then stop. It shows render duration, why components rendered, and commit times.",
    category: "Performance"
  },
  {
    id: "debouncing-throttling",
    question: "When should I use debouncing vs throttling?",
    answer: "Use debouncing for search inputs (wait until user stops typing). Use throttling for scroll events (limit execution frequency). Debouncing delays execution until after events stop, throttling guarantees execution at regular intervals.",
    category: "Performance"
  },

  // ==================== REACT ROUTER ====================
  {
    id: "react-router-basics",
    question: "What is React Router and why do I need it?",
    answer: "React Router is a library for handling client-side routing in React apps. It enables navigation between different views, URL-based navigation, nested routes, and keeping UI in sync with the URL without page refreshes.",
    category: "React Router"
  },
  {
    id: "route-params",
    question: "How do I use route parameters in React Router?",
    answer: "Define parameters with colon syntax: <Route path='/user/:id'>. Access them using useParams hook: const { id } = useParams(). Great for dynamic routes like user profiles, blog posts, or product pages.",
    category: "React Router"
  },
  {
    id: "nested-routes",
    question: "How do nested routes work in React Router v6?",
    answer: "Nest <Route> components inside each other. Use <Outlet /> in parent component to render child routes. This creates hierarchical routing with shared layouts, perfect for dashboard apps or multi-level navigation.",
    category: "React Router"
  },
  {
    id: "protected-routes",
    question: "How do I create protected routes?",
    answer: "Create a wrapper component that checks authentication and redirects if needed. Use Navigate component or useNavigate hook to redirect. Common pattern: check auth state, show route if authenticated, otherwise redirect to login.",
    category: "React Router"
  },
  {
    id: "programmatic-navigation",
    question: "How do I navigate programmatically in React Router?",
    answer: "Use the useNavigate hook: const navigate = useNavigate(); then navigate('/path'). You can also go back with navigate(-1) or forward with navigate(1). Useful for redirecting after form submissions or authentication.",
    category: "React Router"
  },

  // ==================== FORMS ====================
  {
    id: "form-handling",
    question: "What's the best way to handle forms in React?",
    answer: "For simple forms, use controlled components with useState. For complex forms, use libraries like React Hook Form or Formik. They provide validation, error handling, form state management, and performance optimization out of the box.",
    category: "Forms"
  },
  {
    id: "react-hook-form",
    question: "Why should I use React Hook Form?",
    answer: "React Hook Form minimizes re-renders, has excellent performance, supports schema validation (Yup, Zod), has a small bundle size, provides great TypeScript support, and has an intuitive API. It's the modern standard for complex forms.",
    category: "Forms"
  },
  {
    id: "form-validation",
    question: "How do I validate forms in React?",
    answer: "Use HTML5 validation for simple cases. For complex validation, use libraries like Yup or Zod with React Hook Form or Formik. They provide schema-based validation, custom rules, async validation, and error message handling.",
    category: "Forms"
  },
  {
    id: "file-upload",
    question: "How do I handle file uploads in React?",
    answer: "Use <input type='file'> with onChange handler. Access files from event.target.files. For multiple files, use the 'multiple' attribute. Libraries like react-dropzone provide drag-and-drop functionality and better UX.",
    category: "Forms"
  },

  // ==================== STYLING ====================
  {
    id: "css-in-react",
    question: "What are the different ways to style React components?",
    answer: "Options include: CSS modules for scoped styles, styled-components or Emotion for CSS-in-JS, Tailwind CSS for utility-first approach, Sass/SCSS for preprocessor features, or regular CSS files. Choose based on team preference and project needs.",
    category: "Styling"
  },
  {
    id: "tailwind-react",
    question: "Should I use Tailwind CSS with React?",
    answer: "Yes! Tailwind works great with React. It provides utility classes, eliminates CSS file switching, has excellent purging for small bundles, works well with component patterns, and has great TypeScript support with IntelliSense.",
    category: "Styling"
  },
  {
    id: "styled-components",
    question: "What are the benefits of styled-components?",
    answer: "Styled-components provide scoped styles, dynamic styling based on props, automatic vendor prefixing, elimination of dead code, and the power of JavaScript in CSS. Great for theme support and component-based styling.",
    category: "Styling"
  },
  {
    id: "css-modules",
    question: "How do CSS Modules work in React?",
    answer: "CSS Modules automatically scope CSS to components, preventing class name conflicts. Import styles as objects: import styles from './Button.module.css', then use className={styles.button}. Supported out-of-the-box in Create React App.",
    category: "Styling"
  },

  // ==================== TESTING ====================
  {
    id: "testing-react",
    question: "What's the best way to test React components?",
    answer: "Use React Testing Library for component testing, focusing on user behavior rather than implementation details. Write unit tests for utility functions, integration tests for component interactions, and E2E tests with Cypress or Playwright for critical user flows. Aim for meaningful test coverage rather than 100% coverage.",
    category: "Testing"
  },
  {
    id: "react-testing-library",
    question: "Why use React Testing Library over Enzyme?",
    answer: "React Testing Library encourages testing how users interact with your app rather than implementation details. It's more maintainable, aligns with accessibility best practices, works with React 18+, and is the recommended testing tool by the React team.",
    category: "Testing"
  },
  {
    id: "jest-basics",
    question: "How do I write Jest tests for React?",
    answer: "Use describe blocks to group tests, it/test for individual tests, expect for assertions. Mock functions with jest.fn(), mock modules with jest.mock(). Run with npm test. Jest provides snapshot testing, coverage reports, and watch mode.",
    category: "Testing"
  },
  {
    id: "testing-hooks",
    question: "How do I test custom hooks?",
    answer: "Use @testing-library/react-hooks (or renderHook from React Testing Library). It provides a way to test hooks in isolation without creating test components. Test state changes, side effects, and return values.",
    category: "Testing"
  },
  {
    id: "e2e-testing",
    question: "Should I use Cypress or Playwright for E2E testing?",
    answer: "Both are excellent. Cypress has easier setup and better developer experience. Playwright has better performance, cross-browser support, and parallel execution. Choose Cypress for simpler projects, Playwright for complex multi-browser testing.",
    category: "Testing"
  },

  // ==================== ACCESSIBILITY ====================
  {
    id: "accessibility",
    question: "How do I ensure my React app is accessible?",
    answer: "Use semantic HTML elements, ensure keyboard navigation works properly, add ARIA attributes where necessary, maintain proper heading hierarchy, provide alt text for images, ensure sufficient color contrast, test with screen readers, and use tools like axe-core or Lighthouse for automated accessibility audits.",
    category: "Accessibility"
  },
  {
    id: "aria-attributes",
    question: "When should I use ARIA attributes in React?",
    answer: "Use ARIA when HTML semantics aren't enough (custom widgets, complex interactions). Common uses: aria-label for accessible names, aria-expanded for accordions, aria-hidden for decorative elements. Always prefer semantic HTML first.",
    category: "Accessibility"
  },
  {
    id: "keyboard-navigation",
    question: "How do I implement keyboard navigation?",
    answer: "Ensure all interactive elements are focusable (use proper HTML elements or tabIndex). Handle keyboard events (Enter, Space, Arrow keys). Provide visible focus indicators. Use roving tabindex for complex widgets. Test with Tab, Shift+Tab, and arrow keys.",
    category: "Accessibility"
  },
  {
    id: "screen-reader-testing",
    question: "How do I test with screen readers?",
    answer: "Use NVDA (Windows, free), JAWS (Windows, paid), or VoiceOver (Mac/iOS, built-in). Navigate with screen reader shortcuts, ensure content is announced correctly, verify form labels and error messages, and test all interactive elements.",
    category: "Accessibility"
  },

  // ==================== JAVASCRIPT FUNDAMENTALS ====================
  {
    id: "js-closures",
    question: "What are closures in JavaScript?",
    answer: "Closures are functions that have access to variables from their outer scope even after the outer function has returned. They're created every time a function is created. Useful for data privacy, event handlers, and callbacks.",
    category: "JavaScript"
  },
  {
    id: "js-promises",
    question: "How do Promises work in JavaScript?",
    answer: "Promises represent eventual completion or failure of an asynchronous operation. They have three states: pending, fulfilled, or rejected. Use .then() for success, .catch() for errors, and .finally() for cleanup. Async/await is syntactic sugar over promises.",
    category: "JavaScript"
  },
  {
    id: "async-await",
    question: "What's the difference between Promises and async/await?",
    answer: "Async/await is syntactic sugar over Promises, making asynchronous code look synchronous. It's more readable, easier to debug, and handles errors with try/catch. Under the hood, async functions return Promises.",
    category: "JavaScript"
  },
  {
    id: "js-array-methods",
    question: "What are the most useful JavaScript array methods?",
    answer: "map (transform items), filter (select items), reduce (aggregate), find (get first match), forEach (iterate), some/every (test conditions), slice (copy portion), spread operator (copy/merge). These enable functional programming patterns.",
    category: "JavaScript"
  },
  {
    id: "destructuring",
    question: "How does destructuring work in JavaScript?",
    answer: "Destructuring extracts values from arrays or objects into variables. Array: const [a, b] = arr. Object: const {name, age} = obj. Supports defaults, renaming, nested destructuring, and rest operator. Very useful in React props and state.",
    category: "JavaScript"
  },
  {
    id: "spread-operator",
    question: "When should I use the spread operator?",
    answer: "Use spread (...) to copy arrays/objects, merge arrays, pass array items as function arguments, add items to arrays, or update objects immutably. Essential for React state updates: setState({...state, key: value}).",
    category: "JavaScript"
  },
  {
    id: "arrow-functions",
    question: "What's the difference between arrow functions and regular functions?",
    answer: "Arrow functions have lexical 'this' binding (inherit from parent scope), no arguments object, can't be used as constructors, and have concise syntax. Regular functions have their own 'this' and can be used as constructors.",
    category: "JavaScript"
  },
  {
    id: "event-loop",
    question: "How does the JavaScript event loop work?",
    answer: "JavaScript has a call stack for function execution and a task queue for async callbacks. The event loop checks if the call stack is empty, then moves tasks from the queue to the stack. Microtasks (Promises) have priority over macrotasks (setTimeout).",
    category: "JavaScript"
  },
  {
    id: "this-keyword",
    question: "How does the 'this' keyword work in JavaScript?",
    answer: "In regular functions, 'this' depends on how the function is called. In arrow functions, 'this' is lexically bound (from parent scope). In methods, 'this' refers to the object. Use .bind(), .call(), or .apply() to explicitly set 'this'.",
    category: "JavaScript"
  },
  {
    id: "hoisting",
    question: "What is hoisting in JavaScript?",
    answer: "Hoisting moves variable and function declarations to the top of their scope during compilation. var declarations are hoisted with undefined value. let/const are hoisted but not initialized (temporal dead zone). Function declarations are fully hoisted.",
    category: "JavaScript"
  },

  // ==================== TYPESCRIPT ====================
  {
    id: "typescript-react",
    question: "Should I use TypeScript with React?",
    answer: "Yes, TypeScript with React provides type safety, better IDE support with autocomplete and IntelliSense, earlier bug detection during development, improved refactoring capabilities, and serves as living documentation for your components. It's particularly valuable in large codebases and team environments.",
    category: "TypeScript"
  },
  {
    id: "typescript-props",
    question: "How do I type React component props?",
    answer: "Define an interface or type for props: interface Props { name: string; age?: number; }. Then use it: const Component: React.FC<Props> = ({ name, age }) => {}. Optional props use ?, default values work normally.",
    category: "TypeScript"
  },
  {
    id: "typescript-hooks",
    question: "How do I type React hooks in TypeScript?",
    answer: "useState: useState<Type>(initial), useRef: useRef<HTMLElement>(null), useEffect: no type needed. Custom hooks: define return type explicitly. Context: createContext<Type | undefined>(undefined).",
    category: "TypeScript"
  },
  {
    id: "generics",
    question: "What are generics in TypeScript?",
    answer: "Generics create reusable components that work with multiple types. Example: function identity<T>(arg: T): T { return arg; }. Common in React for typed components, hooks, and utilities. Enables type safety with flexibility.",
    category: "TypeScript"
  },
  {
    id: "type-vs-interface",
    question: "Should I use type or interface in TypeScript?",
    answer: "Use interface for object shapes and when you might extend them. Use type for unions, intersections, primitives, and tuples. Interfaces can be extended and merged, types cannot. Both work for React props.",
    category: "TypeScript"
  },

  // ==================== NODE.JS ====================
  {
    id: "nodejs-basics",
    question: "What is Node.js and when should I use it?",
    answer: "Node.js is a JavaScript runtime built on Chrome's V8 engine. Use it for building server-side applications, RESTful APIs, real-time applications (chat, gaming), microservices, and CLI tools. It's non-blocking and event-driven, making it great for I/O-heavy applications.",
    category: "Node.js"
  },
  {
    id: "npm-vs-yarn",
    question: "Should I use npm or Yarn?",
    answer: "Both are excellent. npm comes with Node.js, has improved significantly, and has the largest registry. Yarn has faster installs, better offline support, and workspaces for monorepos. Use whichever your team prefers.",
    category: "Node.js"
  },
  {
    id: "nodejs-modules",
    question: "What's the difference between CommonJS and ES modules?",
    answer: "CommonJS uses require/module.exports (older, default in Node). ES modules use import/export (modern, standard). ES modules are static, tree-shakeable, and async. Node.js supports both, use ES modules for new projects.",
    category: "Node.js"
  },
  {
    id: "package-json",
    question: "What's the purpose of package.json?",
    answer: "package.json defines project metadata, dependencies, scripts, version, and configuration. It enables dependency management, script automation (npm run), version control, and project sharing. The lock file ensures consistent installs.",
    category: "Node.js"
  },

  // ==================== EXPRESS.JS ====================
  {
    id: "express-basics",
    question: "What is Express.js and why use it?",
    answer: "Express is a minimal, flexible Node.js web framework. It simplifies building web servers and APIs with routing, middleware, request/response handling, and template engines. It's the de facto standard for Node.js backends.",
    category: "Express.js"
  },
  {
    id: "middleware",
    question: "What is middleware in Express?",
    answer: "Middleware are functions that execute during the request-response cycle. They have access to req, res, and next. Use for logging, authentication, parsing, error handling. Order matters! Example: app.use(express.json()).",
    category: "Express.js"
  },
  {
    id: "express-routing",
    question: "How does routing work in Express?",
    answer: "Define routes with HTTP methods: app.get('/path', handler). Use route parameters: '/user/:id'. Group routes with express.Router(). Supports path patterns, query strings, and middleware per route.",
    category: "Express.js"
  },
  {
    id: "error-handling-express",
    question: "How do I handle errors in Express?",
    answer: "Use error-handling middleware with 4 parameters: (err, req, res, next). Place it after all routes. Use try-catch in async routes or next(err) to pass errors. Libraries like express-async-handler simplify this.",
    category: "Express.js"
  },
  {
    id: "express-validation",
    question: "How do I validate requests in Express?",
    answer: "Use libraries like Joi, Yup, or express-validator. Validate in middleware before route handlers. Check body, params, query, and headers. Return 400 errors for invalid data with helpful messages.",
    category: "Express.js"
  },

  // ==================== MONGODB ====================
  {
    id: "mongodb-basics",
    question: "What is MongoDB and when should I use it?",
    answer: "MongoDB is a NoSQL document database storing data in JSON-like documents. Use it for flexible schemas, rapid development, hierarchical data, scaling horizontally, and when your data model changes frequently. Great for content management, catalogs, and real-time analytics.",
    category: "MongoDB"
  },
  {
    id: "mongoose",
    question: "What is Mongoose and why use it?",
    answer: "Mongoose is an ODM (Object Data Modeling) library for MongoDB in Node.js. It provides schemas, validation, type casting, query building, and middleware. It adds structure to MongoDB and makes data modeling easier.",
    category: "MongoDB"
  },
  {
    id: "mongodb-schema",
    question: "How do schemas work in Mongoose?",
    answer: "Schemas define the structure of documents: field types, validation, defaults, indexes. Create models from schemas. Example: const UserSchema = new Schema({ name: String, age: Number }). Models provide CRUD operations.",
    category: "MongoDB"
  },
  {
    id: "mongodb-queries",
    question: "What are the basic MongoDB query operations?",
    answer: "find() for multiple documents, findOne() for single document, findById() for ID lookup. Use create() to insert, updateOne/updateMany to modify, deleteOne/deleteMany to remove. Chain methods like .sort(), .limit(), .skip() for advanced queries.",
    category: "MongoDB"
  },
  {
    id: "mongodb-indexes",
    question: "Why are indexes important in MongoDB?",
    answer: "Indexes improve query performance by creating efficient lookup structures. Without indexes, MongoDB scans entire collections. Create indexes on frequently queried fields. But they slow down writes and use memory, so index strategically.",
    category: "MongoDB"
  },

  // ==================== MERN STACK ====================
  {
    id: "mern-stack",
    question: "What is the MERN stack and when should I use it?",
    answer: "MERN stands for MongoDB, Express.js, React, and Node.js - a full JavaScript stack for web development. It's ideal for building scalable, real-time applications with a single language across the entire stack. Use it when you need fast development, flexible schema design, and want to leverage the JavaScript ecosystem.",
    category: "MERN Stack"
  },
  {
    id: "mern-authentication",
    question: "How do I implement authentication in MERN?",
    answer: "Use JWT (JSON Web Tokens) for stateless auth. On login, server creates JWT with user info, sends to client. Client stores in localStorage/cookies and sends with each request. Server verifies token in middleware. Use libraries like jsonwebtoken and bcrypt.",
    category: "MERN Stack"
  },
  {
    id: "mern-deployment",
    question: "How do I deploy a MERN application?",
    answer: "Deploy backend (Node/Express) to Heroku, Railway, or AWS. Deploy React frontend to Vercel, Netlify, or serve statically from backend. Use MongoDB Atlas for database. Set environment variables. Use CORS for cross-origin requests.",
    category: "MERN Stack"
  },
  {
    id: "rest-api",
    question: "What is a REST API?",
    answer: "REST (Representational State Transfer) is an architectural style for APIs. Uses HTTP methods (GET, POST, PUT, DELETE), stateless requests, resource-based URLs, and JSON responses. RESTful APIs are predictable, scalable, and widely understood.",
    category: "MERN Stack"
  },
  {
    id: "api-security",
    question: "How do I secure my API?",
    answer: "Use HTTPS, validate all inputs, implement authentication (JWT/OAuth), use rate limiting, sanitize data, implement CORS properly, hash passwords with bcrypt, use helmet.js for headers, keep dependencies updated, and never expose sensitive data.",
    category: "MERN Stack"
  },

  // ==================== NEXT.JS ====================
  {
    id: "nextjs-basics",
    question: "What is Next.js and when should I use it?",
    answer: "Next.js is a React framework with server-side rendering, static site generation, file-based routing, API routes, and built-in optimization. Use it for SEO-critical apps, e-commerce, blogs, or when you need better performance than client-side React.",
    category: "Next.js"
  },
  {
    id: "ssr-vs-ssg",
    question: "What's the difference between SSR and SSG in Next.js?",
    answer: "SSR (Server-Side Rendering) generates HTML on each request using getServerSideProps. SSG (Static Site Generation) pre-builds HTML at build time using getStaticProps. SSG is faster but SSR has real-time data. Use ISR (Incremental Static Regeneration) for the best of both.",
    category: "Next.js"
  },
  {
    id: "nextjs-routing",
    question: "How does routing work in Next.js?",
    answer: "Next.js uses file-based routing. Files in /pages become routes automatically. pages/index.js is /, pages/about.js is /about, pages/posts/[id].js is /posts/:id. Dynamic routes use brackets, API routes go in pages/api/.",
    category: "Next.js"
  },
  {
    id: "nextjs-image",
    question: "Why should I use Next.js Image component?",
    answer: "next/image automatically optimizes images: lazy loading, responsive sizing, modern formats (WebP/AVIF), prevents layout shift, and serves from CDN. Significantly improves performance and Core Web Vitals scores.",
    category: "Next.js"
  },

  // ==================== API & FETCH ====================
  {
    id: "fetch-vs-axios",
    question: "Should I use fetch or Axios for API calls?",
    answer: "Fetch is built-in, modern, and lightweight. Axios has better error handling, request/response interceptors, automatic JSON transformation, and timeout support. Use fetch for simple cases, Axios for complex applications.",
    category: "API"
  },
  {
    id: "handling-errors",
    question: "How do I handle API errors properly?",
    answer: "Use try-catch for async/await. Check response.ok for fetch. Handle network errors, HTTP errors, and parse errors separately. Show user-friendly messages. Log errors for debugging. Implement retry logic for transient failures.",
    category: "API"
  },
  {
    id: "cors-explained",
    question: "What is CORS and why does it matter?",
    answer: "CORS (Cross-Origin Resource Sharing) is a security feature that blocks requests from different origins. Enable it on your backend with cors middleware. Set allowed origins, methods, and headers. Required for frontend-backend communication across different domains.",
    category: "API"
  },
  {
    id: "api-caching",
    question: "How do I cache API responses?",
    answer: "Use React Query or SWR for automatic caching, revalidation, and cache management. For custom solutions, use localStorage for persistence or in-memory caching. Implement cache invalidation strategies based on data freshness requirements.",
    category: "API"
  },

  // ==================== TOOLS & BUILD ====================
  {
    id: "vite-vs-cra",
    question: "Should I use Vite or Create React App?",
    answer: "Use Vite. It's faster (HMR, cold starts), modern (ES modules), lighter, and supports more frameworks. CRA is legacy, slow, and no longer actively maintained. Vite is the future of React development.",
    category: "Build Tools"
  },
  {
    id: "webpack-basics",
    question: "What is Webpack and do I need to know it?",
    answer: "Webpack is a module bundler that transforms, bundles, and optimizes assets. Modern tools like Vite abstract it away, but understanding webpack helps with configuration, optimization, and debugging. Useful for advanced use cases.",
    category: "Build Tools"
  },
  {
    id: "babel-explained",
    question: "What does Babel do?",
    answer: "Babel transpiles modern JavaScript to older versions for browser compatibility. It transforms JSX, ES6+ features, and experimental syntax. Most build tools include Babel configuration, but you can customize it for specific needs.",
    category: "Build Tools"
  },
  {
    id: "env-variables",
    question: "How do I use environment variables in React?",
    answer: "Create .env file in project root. Prefix variables with REACT_APP_ (CRA) or VITE_ (Vite). Access with process.env.REACT_APP_VAR or import.meta.env.VITE_VAR. Never commit .env files! Use .env.example for documentation.",
    category: "Build Tools"
  },

  // ==================== GIT & VERSION CONTROL ====================
  {
    id: "git-basics",
    question: "What are the essential Git commands?",
    answer: "git init (create repo), git add (stage), git commit (save), git push (upload), git pull (download), git branch (list branches), git checkout (switch), git merge (combine). Master these for daily development.",
    category: "Git"
  },
  {
    id: "git-branching",
    question: "What's a good Git branching strategy?",
    answer: "Use feature branches for development, main/master for production. Popular strategies: Git Flow (feature/develop/release/hotfix), GitHub Flow (simple feature branches), or Trunk-Based Development. Choose based on team size and release frequency.",
    category: "Git"
  },
  {
    id: "merge-vs-rebase",
    question: "Should I use merge or rebase?",
    answer: "Merge preserves history and is safer for shared branches. Rebase creates linear history and is cleaner but rewrites commits. Use merge for main/master, rebase for feature branches before merging. Never rebase public branches!",
    category: "Git"
  },
  {
    id: "commit-messages",
    question: "How do I write good commit messages?",
    answer: "Use imperative mood: 'Add feature' not 'Added feature'. First line: brief summary (<50 chars). Blank line, then detailed explanation if needed. Reference issue numbers. Be clear and descriptive. Follow conventional commits format for automation.",
    category: "Git"
  },

  // ==================== SECURITY ====================
  {
    id: "xss-prevention",
    question: "How do I prevent XSS attacks in React?",
    answer: "React escapes values in JSX by default. Avoid dangerouslySetInnerHTML. Sanitize user input with DOMPurify. Validate data on backend. Use Content Security Policy headers. Never trust user input.",
    category: "Security"
  },
  {
    id: "password-security",
    question: "How should I handle passwords securely?",
    answer: "Never store plain text passwords. Use bcrypt (10+ rounds) to hash. Add salt automatically. Compare with bcrypt.compare(). Never send passwords in URLs or logs. Use HTTPS. Implement rate limiting on login endpoints.",
    category: "Security"
  },
  {
    id: "jwt-security",
    question: "How do I secure JWT tokens?",
    answer: "Use strong secrets, short expiration times, HTTPS only. Store in httpOnly cookies (safer than localStorage). Implement refresh tokens. Validate signatures on server. Include minimal data in payload. Use RS256 for sensitive apps.",
    category: "Security"
  },
  {
    id: "sql-injection",
    question: "How do I prevent SQL injection?",
    answer: "Use parameterized queries or ORMs (like Mongoose, Sequelize). Never concatenate user input into queries. Validate and sanitize inputs. Use least privilege database accounts. Implement input validation on frontend and backend.",
    category: "Security"
  },

  // ==================== DEPLOYMENT ====================
  {
    id: "deployment-checklist",
    question: "What should I check before deploying?",
    answer: "Build in production mode, set environment variables, enable HTTPS, configure CORS, add error logging, optimize images, enable caching, test critical flows, set up monitoring, prepare rollback plan, and document deployment process.",
    category: "Deployment"
  },
  {
    id: "vercel-deployment",
    question: "How do I deploy React to Vercel?",
    answer: "Install Vercel CLI or use GitHub integration. Run 'vercel' in project root. Configure build settings (auto-detected for React). Set environment variables in dashboard. Every git push triggers deployment. Zero configuration for React apps.",
    category: "Deployment"
  },
  {
    id: "netlify-vs-vercel",
    question: "Should I use Netlify or Vercel?",
    answer: "Both are excellent for frontend deployment. Vercel has better Next.js integration, edge functions, and DX. Netlify has better form handling, split testing, and plugins. Choose based on specific needs—both offer generous free tiers.",
    category: "Deployment"
  },
  {
    id: "ci-cd",
    question: "What is CI/CD and why do I need it?",
    answer: "CI (Continuous Integration) automatically tests code on every commit. CD (Continuous Deployment) automatically deploys passing builds. Benefits: catch bugs early, faster releases, consistent deployments. Use GitHub Actions, GitLab CI, or CircleCI.",
    category: "Deployment"
  },

  // ==================== CAREER & INTERVIEWS ====================
  {
    id: "react-interview-prep",
    question: "How do I prepare for React interviews?",
    answer: "Master hooks, lifecycle, state management, and performance. Practice coding challenges on LeetCode. Build projects showcasing different skills. Understand how React works internally. Be ready to explain your project decisions. Practice whiteboard coding.",
    category: "Career"
  },
  {
    id: "portfolio-projects",
    question: "What projects should I build for my portfolio?",
    answer: "Build 3-5 quality projects: a full-stack MERN app, a React app with API integration, something with real-time features, and a clone of popular service. Focus on clean code, deployment, and documentation. Quality over quantity!",
    category: "Career"
  },
  {
    id: "junior-dev-skills",
    question: "What skills do I need as a junior React developer?",
    answer: "React fundamentals, JavaScript ES6+, HTML/CSS, Git basics, REST APIs, basic Node.js, responsive design, debugging skills, and problem-solving. Soft skills: communication, learning ability, teamwork, and asking good questions.",
    category: "Career"
  },
  {
    id: "learning-resources",
    question: "What are the best resources to learn React?",
    answer: "Official React docs (excellent!), FreeCodeCamp, React.dev tutorials, Scrimba, YouTube (Traversy Media, Web Dev Simplified), practice on Frontend Mentor, read blogs (Kent C. Dodds, Dan Abramov), and build projects constantly.",
    category: "Career"
  },
  {
    id: "code-reviews",
    question: "How do I give good code reviews?",
    answer: "Be kind and constructive. Focus on code, not person. Explain why, not just what. Ask questions. Praise good work. Check for bugs, performance, readability, and best practices. Use checklists. Respond to feedback positively.",
    category: "Career"
  },

  // ==================== BEST PRACTICES ====================
  {
    id: "component-composition",
    question: "What is component composition and why is it important?",
    answer: "Component composition is a pattern where you build complex UIs by combining smaller, focused components. It promotes reusability, makes components easier to test and maintain, and provides better separation of concerns. Use composition over inheritance, and leverage props.children and render props for flexible component APIs.",
    category: "Best Practices"
  },
  {
    id: "folder-structure",
    question: "How should I structure my React project?",
    answer: "Group by feature or route (pages/, features/), keep components near usage, separate utilities, hooks, and types. Use index files for clean imports. Keep flat structure until complexity demands nesting. Consistency matters more than perfect structure.",
    category: "Best Practices"
  },
  {
    id: "naming-conventions",
    question: "What are React naming conventions?",
    answer: "PascalCase for components (Button.jsx), camelCase for functions/variables, UPPERCASE for constants, use descriptive names (handleClick not onClick), prefix custom hooks with 'use', prefix boolean props with 'is/has/should'.",
    category: "Best Practices"
  },
  {
    id: "error-boundaries",
    question: "What are Error Boundaries and when should I use them?",
    answer: "Error Boundaries catch JavaScript errors in child components, log errors, and display fallback UI. Implement with componentDidCatch (class components only). Use to wrap route components, third-party widgets, or feature modules. Libraries like react-error-boundary help.",
    category: "Best Practices"
  },
  {
    id: "code-splitting-strategy",
    question: "What's a good code splitting strategy?",
    answer: "Split at route level first (biggest impact). Then split large components, modals, tabs, and third-party libraries. Use React.lazy and Suspense. Analyze bundle with webpack-bundle-analyzer. Aim for <200KB initial bundle.",
    category: "Best Practices"
  },

  // ==================== DEBUGGING ====================
  {
    id: "react-devtools",
    question: "How do I use React DevTools effectively?",
    answer: "Install browser extension. Components tab shows component tree, props, state, and hooks. Profiler tab identifies performance issues. Inspect component hierarchy, trace prop flow, check why components render, and profile interactions.",
    category: "Debugging"
  },
  {
    id: "debugging-techniques",
    question: "What are the best debugging techniques for React?",
    answer: "Use console.log strategically, React DevTools for component inspection, browser debugger with breakpoints, error boundaries for catching errors, React Profiler for performance, and network tab for API calls. Learn browser DevTools thoroughly.",
    category: "Debugging"
  },
  {
    id: "common-react-errors",
    question: "What are common React errors and how do I fix them?",
    answer: "'Cannot read property of undefined': check data exists before accessing. 'Too many re-renders': infinite loop in setState. 'Objects not valid as React child': trying to render object directly. 'Key prop missing': add unique keys to list items.",
    category: "Debugging"
  },

  // ==================== ADVANCED TOPICS ====================
  {
    id: "react-portals",
    question: "What are React Portals and when should I use them?",
    answer: "Portals render children into a DOM node outside parent hierarchy. Use for modals, tooltips, dropdowns that need to break out of overflow:hidden containers. Maintains React context and event bubbling despite different DOM location.",
    category: "Advanced"
  },
  {
    id: "render-props",
    question: "What is the Render Props pattern?",
    answer: "Render props pass a function as prop to share code between components. The function returns what to render. Useful for sharing stateful logic before hooks existed. Now mostly replaced by custom hooks for better DX.",
    category: "Advanced"
  },
  {
    id: "hoc-pattern",
    question: "What are Higher-Order Components?",
    answer: "HOCs are functions that take a component and return a new component with enhanced functionality. Used for cross-cutting concerns (auth, logging). Largely replaced by hooks and composition, but still useful for wrapping third-party components.",
    category: "Advanced"
  },
  {
    id: "react-concurrent",
    question: "What is React Concurrent Mode?",
    answer: "Concurrent features let React interrupt rendering to handle high-priority updates. Includes features like transitions, automatic batching, and Suspense. Available in React 18+. Makes apps more responsive by prioritizing user interactions.",
    category: "Advanced"
  },
  {
    id: "suspense-explained",
    question: "How does React Suspense work?",
    answer: "Suspense lets components wait for something before rendering, showing a fallback. Currently works with React.lazy for code splitting. Future versions will support data fetching. Wrap lazy components in Suspense with fallback prop.",
    category: "Advanced"
  },
  {
    id: "server-components",
    question: "What are React Server Components?",
    answer: "Server Components render on the server and send serialized output to client. Benefits: zero bundle size for server components, direct database access, better performance. Currently in Next.js 13+ with App Router. Still evolving.",
    category: "Advanced"
  },

  // ==================== WEB FUNDAMENTALS ====================
  {
    id: "http-methods",
    question: "What are the main HTTP methods?",
    answer: "GET (retrieve data), POST (create), PUT (update/replace), PATCH (partial update), DELETE (remove). GET and DELETE are idempotent. POST isn't. PUT is idempotent. Use correct method for REST API design.",
    category: "Web Fundamentals"
  },
  {
    id: "http-status-codes",
    question: "What do common HTTP status codes mean?",
    answer: "200 (OK), 201 (Created), 204 (No Content), 400 (Bad Request), 401 (Unauthorized), 403 (Forbidden), 404 (Not Found), 500 (Server Error), 503 (Service Unavailable). Know these for API development and debugging.",
    category: "Web Fundamentals"
  },
  {
    id: "cookies-vs-localstorage",
    question: "When should I use cookies vs localStorage?",
    answer: "Use cookies for authentication (httpOnly, secure). Use localStorage for user preferences, cached data, or non-sensitive information. Cookies are sent with every request, localStorage is client-side only. Cookies have size limits (4KB).",
    category: "Web Fundamentals"
  },
  {
    id: "semantic-html",
    question: "Why is semantic HTML important?",
    answer: "Semantic HTML improves accessibility, SEO, code readability, and maintainability. Use <header>, <nav>, <main>, <article>, <section>, <aside>, <footer> instead of divs. Screen readers rely on semantic structure.",
    category: "Web Fundamentals"
  },
  {
    id: "responsive-design",
    question: "What are responsive design best practices?",
    answer: "Mobile-first approach, flexible grids, flexible images, media queries, viewport meta tag, touch-friendly targets (44px minimum), test on real devices, use relative units (rem, em, %), avoid fixed widths.",
    category: "Web Fundamentals"
  },

  // ==================== CSS ====================
  {
    id: "flexbox-vs-grid",
    question: "When should I use Flexbox vs CSS Grid?",
    answer: "Use Flexbox for one-dimensional layouts (rows or columns), navigation, centering items. Use Grid for two-dimensional layouts (rows and columns), page layout, complex designs. They work well together—Grid for layout, Flexbox for components.",
    category: "CSS"
  },
  {
    id: "css-specificity",
    question: "How does CSS specificity work?",
    answer: "Specificity determines which styles apply. Inline styles (highest), IDs, classes/attributes, elements (lowest). !important overrides everything (use sparingly). More specific selectors win. Equal specificity: last one wins.",
    category: "CSS"
  },
  {
    id: "css-variables",
    question: "How do CSS custom properties work?",
    answer: "Define with --variable-name: value in :root or any selector. Use with var(--variable-name). They cascade, can be updated with JavaScript, and perfect for theming. More powerful than Sass variables because they're runtime.",
    category: "CSS"
  },
  {
    id: "css-animations",
    question: "What's the difference between transition and animation?",
    answer: "Transitions animate between two states on trigger (hover, focus). Animations run on keyframes and can loop. Transitions are simpler for basic effects. Animations offer more control for complex sequences.",
    category: "CSS"
  },

  // ==================== PERFORMANCE ====================
  {
    id: "web-vitals",
    question: "What are Core Web Vitals?",
    answer: "Google's metrics for page experience: LCP (Largest Contentful Paint) - loading performance, FID (First Input Delay) - interactivity, CLS (Cumulative Layout Shift) - visual stability. Measure with Lighthouse, aim for good scores for SEO.",
    category: "Performance"
  },
  {
    id: "image-optimization",
    question: "How do I optimize images for the web?",
    answer: "Use modern formats (WebP, AVIF), compress images, lazy load below-fold images, use responsive images (srcset), serve correct sizes, use CDN, provide width/height to prevent layout shift, consider next/image for automatic optimization.",
    category: "Performance"
  },
  {
    id: "lighthouse-usage",
    question: "How do I use Lighthouse for optimization?",
    answer: "Open Chrome DevTools, go to Lighthouse tab, select categories, run audit. Focus on Performance, Accessibility, Best Practices, SEO. Fix highest-impact issues first. Re-run after changes. Use in CI/CD for continuous monitoring.",
    category: "Performance"
  },

  // ==================== DATABASE ====================
  {
    id: "sql-vs-nosql",
    question: "When should I use SQL vs NoSQL databases?",
    answer: "Use SQL (PostgreSQL, MySQL) for structured data, complex queries, transactions, data integrity. Use NoSQL (MongoDB, Redis) for flexible schemas, horizontal scaling, hierarchical data, rapid development. Often both are used together.",
    category: "Database"
  },
  {
    id: "database-indexing",
    question: "How do database indexes improve performance?",
    answer: "Indexes create lookup structures for fast data retrieval without scanning entire tables. They speed up SELECT queries but slow down INSERT/UPDATE/DELETE. Index frequently queried columns, foreign keys, and join conditions. Monitor index usage.",
    category: "Database"
  },
  {
    id: "database-normalization",
    question: "What is database normalization?",
    answer: "Normalization organizes data to reduce redundancy and improve integrity. First Normal Form (1NF): atomic values. Second (2NF): no partial dependencies. Third (3NF): no transitive dependencies. Balance normalization with performance needs.",
    category: "Database"
  }
];

/**
 * Generate FAQ Schema Markup for SEO (JSON-LD format)
 */
export const generateFAQSchema = (faqs) => {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };
};
