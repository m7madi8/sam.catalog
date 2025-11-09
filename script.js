// BRAVA.PA — Minimalist Luxury JavaScript
// Handcrafted Wooden Tables

// ========== Global State ==========
let currentFilter = 'all';

// ========== DOM Elements ==========
const nav = document.querySelector('.nav');
const menuToggle = document.getElementById('menuToggle');
const navWrapper = document.querySelector('.nav-wrapper');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-menu a');
const filterBtns = document.querySelectorAll('.filter-btn');
const productGrid = document.getElementById('productGrid');
const modal = document.getElementById('productModal');
const modalOverlay = document.querySelector('.modal-overlay');
const modalClose = document.querySelector('.modal-close');

// ========== Initialize ==========
document.addEventListener('DOMContentLoaded', () => {
    initNav();
    initFilters();
    renderProducts(PRODUCTS);
    initModal();
    initScrollAnimations();
});

// ========== Navigation ==========
function initNav() {
    // Scroll behavior
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    menuToggle.addEventListener('click', () => {
        navWrapper.classList.toggle('active');
        menuToggle.classList.toggle('active');
        document.body.style.overflow = navWrapper.classList.contains('active') ? 'hidden' : '';
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (navWrapper.classList.contains('active') && 
            !navWrapper.contains(e.target) && 
            !menuToggle.contains(e.target)) {
            navWrapper.classList.remove('active');
            menuToggle.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // Nav link clicks
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const target = document.getElementById(targetId);
            
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
            
            // Close mobile menu
            navWrapper.classList.remove('active');
            menuToggle.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Close menu with ESC key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navWrapper.classList.contains('active')) {
            navWrapper.classList.remove('active');
            menuToggle.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // Close menu when clicking on social links (mobile)
    const socialLinks = document.querySelectorAll('.nav-social .social-link');
    socialLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                navWrapper.classList.remove('active');
                menuToggle.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });
}

// ========== Filters ==========
function initFilters() {
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter');
            
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Filter products
            filterProducts(filter);
        });
    });
}

function filterProducts(filter) {
    currentFilter = filter;
    
    // تصفية المنتجات التي تحتوي على صور أولاً
    const productsWithImages = PRODUCTS.filter(product => 
        product.images && product.images.length > 0 && product.images[0]
    );
    
    if (filter === 'all') {
        renderProducts(productsWithImages);
        return;
    }
    
    // تصفية حسب الفئة (category) بدلاً من الشكل (shape)
    const filtered = productsWithImages.filter(product => product.category === filter);
    renderProducts(filtered);
}

// ========== Product Grid ==========
function renderProducts(products) {
    productGrid.innerHTML = '';
    
    // تصفية المنتجات التي تحتوي على صور فقط
    const productsWithImages = products.filter(product => 
        product.images && product.images.length > 0 && product.images[0]
    );
    
    productsWithImages.forEach((product, index) => {
        const card = createProductCard(product);
        card.style.animationDelay = `${index * 0.1}s`;
        productGrid.appendChild(card);
    });
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card fade-in';
    
    // عرض الصورة إذا كانت موجودة
    const imageHTML = product.images && product.images[0] 
        ? `<img src="${product.images[0]}" alt="${product.name}" class="product-img" onerror="this.style.display='none'">`
        : '';
    
    card.innerHTML = `
        <div class="product-image">
            ${imageHTML}
            <span class="product-tag">${product.tag}</span>
        </div>
        <div class="product-info">
            <p class="product-category">${product.category}</p>
            <h3 class="product-title">${product.name}</h3>
        </div>
    `;
    
    card.addEventListener('click', () => openModal(product));
    
    return card;
}

// ========== Modal ==========
function initModal() {
    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', closeModal);
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
}

function openModal(product) {
    // Populate modal content
    document.getElementById('modalTag').textContent = product.tag;
    document.getElementById('modalName').textContent = product.name;
    document.getElementById('modalDescription').textContent = product.description;
    document.getElementById('modalStory').textContent = product.story;
    
    // عرض الصورة في المودال
    const modalImage = document.getElementById('modalImage');
    if (product.images && product.images[0]) {
        modalImage.innerHTML = `<img src="${product.images[0]}" alt="${product.name}" class="modal-product-img" onerror="this.style.display='none'">`;
    } else {
        modalImage.innerHTML = '';
    }
    
    // Specs
    const specsContainer = document.getElementById('modalSpecs');
    specsContainer.innerHTML = '';
    
    Object.entries(product.specs).forEach(([key, value]) => {
        specsContainer.innerHTML += `
            <dt>${key}</dt>
            <dd>${value}</dd>
        `;
    });
    
    // Show modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// ========== Scroll Animations ==========
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    });
    
    // Observe all fade-in elements
    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });
    
    // Re-observe when products are filtered
    const productObserver = new MutationObserver(() => {
        document.querySelectorAll('.product-card').forEach(card => {
            observer.observe(card);
        });
    });
    
    productObserver.observe(productGrid, { childList: true });
}

// ========== Smooth Scroll for All Links ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href.length > 1) {
            e.preventDefault();
            const targetId = href.substring(1);
            const target = document.getElementById(targetId);
            
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ========== Performance ==========
// Debounce function
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func(...args), wait);
    };
}

// Throttle scroll events
let ticking = false;
window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            // Handle scroll events
            ticking = false;
        });
        ticking = true;
    }
});

// ========== Console Message ==========
console.log('%cSAMAR', 'font-size: 24px; font-weight: 300; letter-spacing: 0.2em;');
console.log('%cHandcrafted Wooden Tables', 'font-size: 14px; font-weight: 300;');
