document.addEventListener('DOMContentLoaded', () => {
    const faqList = document.getElementById('faq-list');
    const searchInput = document.getElementById('search-input');

    let allFaqItems = []; // Store fetched data

    // --- API Fetching ---
    async function fetchFAQData() {
        try {
            // Using dummyjson API for English content, limit to 100
            const response = await fetch('https://dummyjson.com/posts?limit=100');
            if (!response.ok) throw new Error('Network response was not ok');
            const data = await response.json();

            // dummyjson returns { posts: [...] }
            // Map title to question, body to answer, assign IDs
            allFaqItems = data.posts.map(item => ({
                id: item.id,
                question: capitalizeFirstLetter(item.title),
                answer: capitalizeFirstLetter(item.body)
            }));

            renderFAQ(allFaqItems);
            handleDeepLink(); // Check URL hash after data is loaded

        } catch (error) {
            console.error('Error fetching data:', error);
            faqList.innerHTML = `<div class="error-state">Failed to load FAQs. Please try again later.</div>`;
        }
    }

    // --- Rendering ---
    function renderFAQ(items) {
        if (items.length === 0) {
            faqList.innerHTML = '<div class="no-results">No matches found.</div>';
            return;
        }

        faqList.innerHTML = items.map(item => `
            <div class="faq-item" id="item-${item.id}">
                <button class="faq-question" aria-expanded="false" aria-controls="answer-${item.id}" onclick="toggleAccordion(${item.id})">
                    ${item.question}
                    <svg class="faq-toggle-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                    </svg>
                </button>
                <div id="answer-${item.id}" class="faq-answer" role="region" aria-labelledby="item-${item.id}">
                    <div class="faq-answer-content">
                        ${item.answer}
                    </div>
                </div>
            </div>
        `).join('');
    }

    // --- Accordion Logic ---
    window.toggleAccordion = function (id) {
        const selectedItem = document.getElementById(`item-${id}`);
        const selectedButton = selectedItem.querySelector('.faq-question');
        const selectedAnswer = selectedItem.querySelector('.faq-answer');

        const isOpen = selectedItem.classList.contains('active');

        // Close all others (Exclusive Accordion)
        const allItems = document.querySelectorAll('.faq-item');
        allItems.forEach(item => {
            if (item.classList.contains('active') && item !== selectedItem) {
                closeItem(item);
            }
        });

        // Toggle current
        if (isOpen) {
            closeItem(selectedItem);
            history.pushState(null, null, ' '); // Clear hash when closing
        } else {
            openItem(selectedItem);
            updateHash(id);
        }
    };

    function openItem(item) {
        const answer = item.querySelector('.faq-answer');
        const button = item.querySelector('.faq-question');

        item.classList.add('active');
        button.setAttribute('aria-expanded', 'true');

        // dynamic height for smooth transition
        answer.style.maxHeight = answer.scrollHeight + 'px';
    }

    function closeItem(item) {
        const answer = item.querySelector('.faq-answer');
        const button = item.querySelector('.faq-question');

        item.classList.remove('active');
        button.setAttribute('aria-expanded', 'false');
        answer.style.maxHeight = null; // collapses to css defined 0
    }

    // --- Search Logic ---
    searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();

        const filtered = allFaqItems.filter(item =>
            item.question.toLowerCase().includes(term) ||
            item.answer.toLowerCase().includes(term)
        );

        renderFAQ(filtered);
    });

    // --- Deep Linking ---
    function updateHash(id) {
        history.pushState(null, null, `#item-${id}`);
    }

    function handleDeepLink() {
        const hash = window.location.hash;
        if (hash) {
            const idMatch = hash.match(/#item-(\d+)/);
            if (idMatch) {
                const id = parseInt(idMatch[1]);
                const el = document.getElementById(`item-${id}`);
                if (el) {
                    // Slight delay to ensure render completion if needed, though usually synchronous here
                    setTimeout(() => {
                        toggleAccordion(id);
                        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                        el.classList.add('highlight'); // Add visual cue
                    }, 100);
                }
            }
        }
    }

    // --- Utility ---
    function capitalizeFirstLetter(string) {
        return string.charAt(0).toUpperCase() + string.slice(1);
    }

    // Initialize
    fetchFAQData();
});
