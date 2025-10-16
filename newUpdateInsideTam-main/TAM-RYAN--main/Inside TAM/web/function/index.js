/*
This script handles the functionality for the page when the DOM is fully loaded. 
It manages the burger menu navigation, an auto-sliding main banner, individual image sliders with controls, 
and a dynamic content filtering system that updates based on user-selected tabs.
*/
document.addEventListener('DOMContentLoaded', () => {
    const openNav = document.querySelector('#menu-toggle');
    const navContainer = document.querySelector('.NavContainer');
    const closeNav = document.querySelector('#Close');

    if (openNav && navContainer && closeNav) {
        openNav.addEventListener("click", () => {
            navContainer.style.display = "flex";
        });

        closeNav.addEventListener('click', () => {
            navContainer.style.display = "none";
        });
    }

    const mainSlider = document.getElementById('slider');
    if (mainSlider) {
        let currentIndex = 0;
        const slides = mainSlider.querySelectorAll('.slide');
        const slideCount = slides.length;
        const slideWidth = 700; // Must match the CSS width for the slide element.

        if (slideCount > 0) {
            setInterval(() => {
                currentIndex = (currentIndex + 1) % slideCount;
                mainSlider.style.transform = `translateX(${-slideWidth * currentIndex}px)`;
            }, 3000); // Changes slide every 3 seconds.
        }
    }

    document.querySelectorAll('.FpImage').forEach(container => {
        const slider = container.querySelector('.slider');
        const slides = container.querySelectorAll('.SlideImage');
        const indicatorsContainer = container.querySelector('.indicators');
        const prevBtn = container.querySelector('.prev');
        const nextBtn = container.querySelector('.next');
        let index = 0;

        if (!slider || !slides.length || !indicatorsContainer || !prevBtn || !nextBtn) {
            return; // Skip if essential elements are missing.
        }

        slides.forEach((_, i) => {
            const dot = document.createElement('div');
            dot.classList.add('dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => {
                index = i;
                updateSlide();
            });
            indicatorsContainer.appendChild(dot);
        });

        const dots = indicatorsContainer.querySelectorAll('.dot');

        const updateSlide = () => {
            slider.style.transform = `translateX(-${index * 100}%)`;
            dots.forEach(d => d.classList.remove('active'));
            if (dots[index]) {
                dots[index].classList.add('active');
            }
        };

        nextBtn.addEventListener('click', () => {
            index = (index + 1) % slides.length;
            updateSlide();
        });

        prevBtn.addEventListener('click', () => {
            index = (index - 1 + slides.length) % slides.length;
            updateSlide();
        });
    });

    const contentData = {
        'ALL': [
            { text: "Category: ALL - Main Story (Pic 1)", color: "bg-blue-600" },
            { text: "Category: ALL - Side Story (Pic 2)", color: "bg-blue-400" },
            { text: "Category: ALL - Side Story (Pic 3)", color: "bg-blue-400" },
            { text: "Category: ALL - Side Story (Pic 4)", color: "bg-blue-400" },
        ],
        'DON\'T MISS': [
            { text: "Category: DON'T MISS - Hot Feature (Pic 1)", color: "bg-red-600" },
            { text: "Category: DON'T MISS - Must Read (Pic 2)", color: "bg-red-400" },
            { text: "Category: DON'T MISS - Must Read (Pic 3)", color: "bg-red-400" },
            { text: "Category: DON'T MISS - Must Read (Pic 4)", color: "bg-red-400" },
        ],
        'STYLE VOGUE': [
            { text: "Category: STYLE VOGUE - Fashion News (Pic 1)", color: "bg-green-600" },
            { text: "Category: STYLE VOGUE - Trend Alert (Pic 2)", color: "bg-green-400" },
            { text: "Category: STYLE VOGUE - Trend Alert (Pic 3)", color: "bg-green-400" },
            { text: "Category: STYLE VOGUE - Trend Alert (Pic 4)", color: "bg-green-400" },
        ],
        'VOGUE': [
            { text: "Category: VOGUE - Exclusive Look (Pic 1)", color: "bg-purple-600" },
            { text: "Category: VOGUE - Lookbook Item (Pic 2)", color: "bg-purple-400" },
            { text: "Category: VOGUE - Lookbook Item (Pic 3)", color: "bg-purple-400" },
            { text: "Category: VOGUE - Lookbook Item (Pic 4)", color: "bg-purple-400" },
        ],
        'HEALTH FITNESS': [
            { text: "Category: HEALTH FITNESS - Wellness Guide (Pic 1)", color: "bg-teal-600" },
            { text: "Category: HEALTH FITNESS - Workout Tip (Pic 2)", color: "bg-teal-400" },
            { text: "Category: HEALTH FITNESS - Workout Tip (Pic 3)", color: "bg-teal-400" },
            { text: "Category: HEALTH FITNESS - Workout Tip (Pic 4)", color: "bg-teal-400" },
        ],
    };

    const allColors = [
        "bg-blue-600", "bg-blue-400",
        "bg-red-600", "bg-red-400",
        "bg-green-600", "bg-green-400",
        "bg-purple-600", "bg-purple-400",
        "bg-teal-600", "bg-teal-400"
    ];

    const blockIds = ["content-block-0", "content-block-1", "content-block-2", "content-block-3"];
    const tabs = document.querySelectorAll('.filter-tab');
    const messageBox = document.getElementById('message-box');
    const messageText = document.getElementById('message-text');

    function showMessage(category) {
        if (!messageBox || !messageText) return;
        messageText.textContent = `Content updated for category: ${category}`;
        messageBox.classList.remove('hidden');
        setTimeout(() => {
            messageBox.classList.add('hidden');
        }, 3000);
    }

    function setActiveTab(activeCategory) {
        tabs.forEach(tab => {
            const category = tab.getAttribute('data-category');
            tab.classList.remove('text-accent-red', 'border-accent-red');
            tab.classList.add('text-gray-700', 'border-transparent');
            if (category === activeCategory) {
                tab.classList.add('text-accent-red', 'border-accent-red');
            }
        });
    }

    function updateContent(category) {
        const newContent = contentData[category];
        if (!newContent) {
            console.error("Attempted to load content for an invalid category:", category);
            return;
        }

        blockIds.forEach((id, index) => {
            const block = document.getElementById(id);
            if (block) {
                const data = newContent[index];
                block.classList.remove(...allColors);
                block.textContent = data.text;
                block.classList.add(data.color);
            }
        });

        setActiveTab(category);
        showMessage(category);
    }

    tabs.forEach(tab => {
        tab.addEventListener('click', (event) => {
            const category = event.currentTarget.getAttribute('data-category');
            updateContent(category);
        });
    });

    updateContent("DON'T MISS");
});
document.addEventListener('DOMContentLoaded', () => {
    const openNav = document.querySelector('#menu-toggle');
    const navContainer = document.querySelector('.NavContainer');
    const closeNav = document.querySelector('#Close');

    if (openNav && navContainer && closeNav) {
        openNav.addEventListener("click", () => {
            navContainer.style.display = "flex";
        });

        closeNav.addEventListener('click', () => {
            navContainer.style.display = "none";
        });
    }

    const mainSlider = document.getElementById('slider');
    if (mainSlider) {
        let currentIndex = 0;
        const slides = mainSlider.querySelectorAll('.slide');
        const slideCount = slides.length;
        const slideWidth = 700; // Must match the CSS width for the slide element.

        if (slideCount > 0) {
            setInterval(() => {
                currentIndex = (currentIndex + 1) % slideCount;
                mainSlider.style.transform = `translateX(${-slideWidth * currentIndex}px)`;
            }, 3000); // Changes slide every 3 seconds.
        }
    }

    document.querySelectorAll('.FpImage').forEach(container => {
        const slider = container.querySelector('.slider');
        const slides = container.querySelectorAll('.SlideImage');
        const indicatorsContainer = container.querySelector('.indicators');
        const prevBtn = container.querySelector('.prev');
        const nextBtn = container.querySelector('.next');
        let index = 0;

        if (!slider || !slides.length || !indicatorsContainer || !prevBtn || !nextBtn) {
            return; // Skip if essential elements are missing.
        }

        slides.forEach((_, i) => {
            const dot = document.createElement('div');
            dot.classList.add('dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => {
                index = i;
                updateSlide();
            });
            indicatorsContainer.appendChild(dot);
        });

        const dots = indicatorsContainer.querySelectorAll('.dot');

        const updateSlide = () => {
            slider.style.transform = `translateX(-${index * 100}%)`;
            dots.forEach(d => d.classList.remove('active'));
            if (dots[index]) {
                dots[index].classList.add('active');
            }
        };

        nextBtn.addEventListener('click', () => {
            index = (index + 1) % slides.length;
            updateSlide();
        });

        prevBtn.addEventListener('click', () => {
            index = (index - 1 + slides.length) % slides.length;
            updateSlide();
        });
    });

    const contentData = {
        'ALL': [
            { text: "Category: ALL - Main Story (Pic 1)", color: "bg-blue-600" },
            { text: "Category: ALL - Side Story (Pic 2)", color: "bg-blue-400" },
            { text: "Category: ALL - Side Story (Pic 3)", color: "bg-blue-400" },
            { text: "Category: ALL - Side Story (Pic 4)", color: "bg-blue-400" },
        ],
        'DON\'T MISS': [
            { text: "Category: DON'T MISS - Hot Feature (Pic 1)", color: "bg-red-600" },
            { text: "Category: DON'T MISS - Must Read (Pic 2)", color: "bg-red-400" },
            { text: "Category: DON'T MISS - Must Read (Pic 3)", color: "bg-red-400" },
            { text: "Category: DON'T MISS - Must Read (Pic 4)", color: "bg-red-400" },
        ],
        'STYLE VOGUE': [
            { text: "Category: STYLE VOGUE - Fashion News (Pic 1)", color: "bg-green-600" },
            { text: "Category: STYLE VOGUE - Trend Alert (Pic 2)", color: "bg-green-400" },
            { text: "Category: STYLE VOGUE - Trend Alert (Pic 3)", color: "bg-green-400" },
            { text: "Category: STYLE VOGUE - Trend Alert (Pic 4)", color: "bg-green-400" },
        ],
        'VOGUE': [
            { text: "Category: VOGUE - Exclusive Look (Pic 1)", color: "bg-purple-600" },
            { text: "Category: VOGUE - Lookbook Item (Pic 2)", color: "bg-purple-400" },
            { text: "Category: VOGUE - Lookbook Item (Pic 3)", color: "bg-purple-400" },
            { text: "Category: VOGUE - Lookbook Item (Pic 4)", color: "bg-purple-400" },
        ],
        'HEALTH FITNESS': [
            { text: "Category: HEALTH FITNESS - Wellness Guide (Pic 1)", color: "bg-teal-600" },
            { text: "Category: HEALTH FITNESS - Workout Tip (Pic 2)", color: "bg-teal-400" },
            { text: "Category: HEALTH FITNESS - Workout Tip (Pic 3)", color: "bg-teal-400" },
            { text: "Category: HEALTH FITNESS - Workout Tip (Pic 4)", color: "bg-teal-400" },
        ],
    };

    const allColors = [
        "bg-blue-600", "bg-blue-400",
        "bg-red-600", "bg-red-400",
        "bg-green-600", "bg-green-400",
        "bg-purple-600", "bg-purple-400",
        "bg-teal-600", "bg-teal-400"
    ];

    const blockIds = ["content-block-0", "content-block-1", "content-block-2", "content-block-3"];
    const tabs = document.querySelectorAll('.filter-tab');
    const messageBox = document.getElementById('message-box');
    const messageText = document.getElementById('message-text');

    function showMessage(category) {
        if (!messageBox || !messageText) return;
        messageText.textContent = `Content updated for category: ${category}`;
        messageBox.classList.remove('hidden');
        setTimeout(() => {
            messageBox.classList.add('hidden');
        }, 3000);
    }

    function setActiveTab(activeCategory) {
        tabs.forEach(tab => {
            const category = tab.getAttribute('data-category');
            tab.classList.remove('text-accent-red', 'border-accent-red');
            tab.classList.add('text-gray-700', 'border-transparent');
            if (category === activeCategory) {
                tab.classList.add('text-accent-red', 'border-accent-red');
            }
        });
    }

    function updateContent(category) {
        const newContent = contentData[category];
        if (!newContent) {
            console.error("Attempted to load content for an invalid category:", category);
            return;
        }

        blockIds.forEach((id, index) => {
            const block = document.getElementById(id);
            if (block) {
                const data = newContent[index];
                block.classList.remove(...allColors);
                block.textContent = data.text;
                block.classList.add(data.color);
            }
        });

        setActiveTab(category);
        showMessage(category);
    }

    tabs.forEach(tab => {
        tab.addEventListener('click', (event) => {
            const category = event.currentTarget.getAttribute('data-category');
            updateContent(category);
        });
    });

    updateContent("DON'T MISS");
});