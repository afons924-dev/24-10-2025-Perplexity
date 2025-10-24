// Dark Desires E-commerce Website JavaScript

// Global variables
let cart = [];
let wishlist = [];
let cartTotal = 0;

// Product data for search functionality
const allProducts = [
    { name: "Premium Wellness Set", price: 49.99, category: "wellness", rating: 4.8 },
    { name: "Couples Enhancement Kit", price: 79.99, category: "couples", rating: 4.9 },
    { name: "Personal Care Bundle", price: 39.99, category: "care", rating: 4.7 },
    { name: "Luxury Collection", price: 129.99, category: "luxury", rating: 4.9 },
    { name: "Starter Package", price: 29.99, category: "starter", rating: 4.6 },
    { name: "Complete Experience", price: 199.99, category: "complete", rating: 5.0 }
];

// DOM elements
const ageModal = document.getElementById('ageModal');
const cartSidebar = document.getElementById('cartSidebar');
const cartBtn = document.querySelector('.cart-btn');
const cartCount = document.querySelector('.cart-count');
const cartItems = document.getElementById('cartItems');
const cartTotalElement = document.getElementById('cartTotal');
const closeCartBtn = document.querySelector('.close-cart');
const addToCartBtns = document.querySelectorAll('.add-to-cart');
const wishlistBtns = document.querySelectorAll('.wishlist-btn');
const searchBtn = document.querySelector('.search-btn');
const searchInput = document.querySelector('.search-input');
const newsletterForm = document.querySelector('.newsletter-form');
const searchResults = document.getElementById('searchResults');
const searchResultsGrid = document.getElementById('searchResultsGrid');
const noResults = document.getElementById('noResults');

// Age verification functionality
function confirmAge(isOver18) {
    if (isOver18) {
        ageModal.classList.add('hidden');
        // Store age verification in session
        sessionStorage.setItem('ageVerified', 'true');
        // Add smooth entrance animation
        document.body.style.opacity = '0';
        setTimeout(() => {
            document.body.style.transition = 'opacity 0.5s ease-in-out';
            document.body.style.opacity = '1';
        }, 100);
    } else {
        // Redirect away if under 18
        window.location.href = 'https://www.google.com';
    }
}

// Check if age is already verified
function checkAgeVerification() {
    const ageVerified = sessionStorage.getItem('ageVerified');
    if (ageVerified === 'true') {
        ageModal.classList.add('hidden');
    } else {
        ageModal.classList.remove('hidden');
    }
}

// Shopping cart functionality
function addToCart(productName, price) {
    const existingItem = cart.find(item => item.name === productName);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: productName,
            price: parseFloat(price),
            quantity: 1
        });
    }
    
    updateCartUI();
    showCartNotification(productName);
}

function removeFromCart(productName) {
    cart = cart.filter(item => item.name !== productName);
    updateCartUI();
}

function updateCartQuantity(productName, newQuantity) {
    const item = cart.find(item => item.name === productName);
    if (item) {
        if (newQuantity <= 0) {
            removeFromCart(productName);
        } else {
            item.quantity = newQuantity;
            updateCartUI();
        }
    }
}

function updateCartUI() {
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Update cart total
    cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotalElement.textContent = cartTotal.toFixed(2);
    
    // Update cart items display
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: var(--color-text-secondary); padding: 20px;">Carrinho vazio</p>';
    } else {
        cart.forEach(item => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">€${item.price.toFixed(2)}</div>
                </div>
                <div class="cart-item-controls">
                    <div class="quantity-controls" style="display: flex; align-items: center; gap: 8px; margin: 8px 0;">
                        <button onclick="updateCartQuantity('${item.name}', ${item.quantity - 1})" class="quantity-btn" style="background: none; border: 1px solid var(--color-border); color: var(--color-text); padding: 4px 8px; border-radius: 4px; cursor: pointer;">-</button>
                        <span style="color: var(--color-text); font-weight: 500; min-width: 20px; text-align: center;">${item.quantity}</span>
                        <button onclick="updateCartQuantity('${item.name}', ${item.quantity + 1})" class="quantity-btn" style="background: none; border: 1px solid var(--color-border); color: var(--color-text); padding: 4px 8px; border-radius: 4px; cursor: pointer;">+</button>
                    </div>
                    <button onclick="removeFromCart('${item.name}')" class="remove-btn" style="background: none; border: none; color: var(--color-error); cursor: pointer; padding: 4px; font-size: 14px;">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
            cartItems.appendChild(cartItem);
        });
    }
}

function showCartNotification(productName) {
    // Create a simple notification
    const notification = document.createElement('div');
    notification.className = 'cart-notification';
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: var(--color-primary);
        color: var(--color-btn-primary-text);
        padding: 12px 20px;
        border-radius: var(--radius-base);
        z-index: 10001;
        animation: slideInRight 0.3s ease-out;
        box-shadow: var(--shadow-lg);
    `;
    notification.innerHTML = `<i class="fas fa-check-circle" style="margin-right: 8px;"></i>${productName} adicionado ao carrinho!`;
    
    document.body.appendChild(notification);
    
    // Add animation keyframes if they don't exist
    if (!document.querySelector('#cart-notification-styles')) {
        const style = document.createElement('style');
        style.id = 'cart-notification-styles';
        style.textContent = `
            @keyframes slideInRight {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOutRight {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-in';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Wishlist functionality
function toggleWishlist(event, productName) {
    event.preventDefault();
    event.stopPropagation();
    
    const btn = event.target.closest('.wishlist-btn');
    const icon = btn.querySelector('i');
    
    if (wishlist.includes(productName)) {
        // Remove from wishlist
        wishlist = wishlist.filter(item => item !== productName);
        icon.classList.remove('fas');
        icon.classList.add('far');
        btn.style.color = 'var(--color-text)';
    } else {
        // Add to wishlist
        wishlist.push(productName);
        icon.classList.remove('far');
        icon.classList.add('fas');
        btn.style.color = 'var(--color-error)';
    }
}

// Enhanced search functionality
function performSearch() {
    const query = searchInput.value.trim().toLowerCase();
    
    if (!query) {
        hideSearchResults();
        return;
    }
    
    // Filter products based on query
    const filteredProducts = allProducts.filter(product => 
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query)
    );
    
    displaySearchResults(filteredProducts, query);
}

function displaySearchResults(products, query) {
    // Hide other sections
    hideMainSections();
    
    // Show search results section
    searchResults.classList.remove('hidden');
    
    // Update section header
    const sectionHeader = searchResults.querySelector('.section-header');
    sectionHeader.innerHTML = `
        <h2>Resultados da Pesquisa</h2>
        <p>Encontrados ${products.length} produto(s) para "${query}"</p>
    `;
    
    if (products.length === 0) {
        searchResultsGrid.innerHTML = '';
        noResults.classList.remove('hidden');
    } else {
        noResults.classList.add('hidden');
        
        // Generate product cards HTML
        searchResultsGrid.innerHTML = products.map(product => `
            <div class="product-card" data-product="${product.name}" data-category="${product.category}">
                <div class="product-image">
                    <div class="placeholder-image"></div>
                    <button class="wishlist-btn" onclick="toggleWishlistFromSearch(event, '${product.name}')"><i class="far fa-heart"></i></button>
                </div>
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <div class="product-rating">
                        <div class="stars">
                            ${generateStars(product.rating)}
                        </div>
                        <span>${product.rating}</span>
                    </div>
                    <div class="product-price">€${product.price.toFixed(2)}</div>
                    <button class="btn btn--primary btn--full-width add-to-cart" data-product="${product.name}" data-price="${product.price}" onclick="addToCart('${product.name}', '${product.price}')">Adicionar ao Carrinho</button>
                </div>
            </div>
        `).join('');
    }
    
    // Scroll to search results
    searchResults.scrollIntoView({ behavior: 'smooth' });
}

function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let starsHTML = '';
    
    for (let i = 0; i < fullStars; i++) {
        starsHTML += '<i class="fas fa-star"></i>';
    }
    
    if (hasHalfStar) {
        starsHTML += '<i class="fas fa-star-half-alt"></i>';
    }
    
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    for (let i = 0; i < emptyStars; i++) {
        starsHTML += '<i class="far fa-star"></i>';
    }
    
    return starsHTML;
}

function hideSearchResults() {
    searchResults.classList.add('hidden');
    showMainSections();
}

function hideMainSections() {
    const sections = ['hero', 'features', 'categories', 'featured-products', 'about', 'testimonials', 'newsletter'];
    sections.forEach(sectionId => {
        const section = document.getElementById(sectionId);
        if (section) {
            section.style.display = 'none';
        }
    });
}

function showMainSections() {
    const sections = ['hero', 'features', 'categories', 'featured-products', 'about', 'testimonials', 'newsletter'];
    sections.forEach(sectionId => {
        const section = document.getElementById(sectionId);
        if (section) {
            section.style.display = 'block';
        }
    });
}

function toggleWishlistFromSearch(event, productName) {
    toggleWishlist(event, productName);
}

function clearSearch() {
    searchInput.value = '';
    hideSearchResults();
}

// Newsletter signup
function handleNewsletterSignup(event) {
    event.preventDefault();
    const email = event.target.querySelector('input[type="email"]').value;
    
    if (email) {
        // In a real application, this would send the email to a server
        alert(`Obrigado por se inscrever com o e-mail: ${email}`);
        event.target.reset();
    }
}

// Smooth scrolling for navigation links
function smoothScroll(target) {
    // If we're showing search results, hide them first
    if (!searchResults.classList.contains('hidden')) {
        hideSearchResults();
    }
    
    setTimeout(() => {
        const element = document.querySelector(target);
        if (element) {
            element.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }, 100);
}

// Initialize event listeners
function initializeEventListeners() {
    // Cart toggle
    cartBtn.addEventListener('click', () => {
        cartSidebar.classList.toggle('open');
    });
    
    // Close cart
    closeCartBtn.addEventListener('click', () => {
        cartSidebar.classList.remove('open');
    });
    
    // Close cart when clicking outside
    document.addEventListener('click', (event) => {
        if (cartSidebar.classList.contains('open') && 
            !cartSidebar.contains(event.target) && 
            !cartBtn.contains(event.target)) {
            cartSidebar.classList.remove('open');
        }
    });
    
    // Add to cart buttons (for main product grid)
    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', (event) => {
            const productName = event.target.getAttribute('data-product');
            const price = event.target.getAttribute('data-price');
            addToCart(productName, price);
        });
    });
    
    // Wishlist buttons
    wishlistBtns.forEach(btn => {
        btn.addEventListener('click', (event) => {
            const productCard = event.target.closest('.product-card');
            const productName = productCard.querySelector('h3').textContent;
            toggleWishlist(event, productName);
        });
    });
    
    // Search functionality
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            performSearch();
        }
    });
    
    // Clear search when input is empty
    searchInput.addEventListener('input', (event) => {
        if (event.target.value.trim() === '') {
            hideSearchResults();
        }
    });
    
    // Newsletter signup
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', handleNewsletterSignup);
    }
    
    // Navigation smooth scrolling
    document.querySelectorAll('.nav a[href^="#"]').forEach(link => {
        link.addEventListener('click', (event) => {
            event.preventDefault();
            const target = link.getAttribute('href');
            smoothScroll(target);
        });
    });
    
    // Hero buttons
    document.querySelectorAll('.hero-actions .btn').forEach(btn => {
        btn.addEventListener('click', (event) => {
            if (btn.textContent.includes('Explorar')) {
                smoothScroll('#products');
            } else if (btn.textContent.includes('Categorias')) {
                smoothScroll('#categories');
            }
        });
    });
    
    // Category buttons
    document.querySelectorAll('.category-card .btn').forEach(btn => {
        btn.addEventListener('click', () => {
            smoothScroll('#products');
        });
    });
    
    // Footer navigation links
    document.querySelectorAll('.footer a[href^="#"]').forEach(link => {
        link.addEventListener('click', (event) => {
            event.preventDefault();
            const target = link.getAttribute('href');
            smoothScroll(target);
        });
    });
}

// Product card hover effects
function initializeProductEffects() {
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-4px)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
        });
    });
}

// Category card hover effects
function initializeCategoryEffects() {
    const categoryCards = document.querySelectorAll('.category-card');
    
    categoryCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-4px)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
        });
    });
}

// Initialize loading animation
function initializeLoadingAnimation() {
    // Add fade-in effect for main content sections
    const sections = document.querySelectorAll('section');
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    sections.forEach(section => {
        if (!section.id || section.id !== 'searchResults') { // Don't animate search results initially
            section.style.opacity = '0';
            section.style.transform = 'translateY(20px)';
            section.style.transition = 'all 0.6s ease-out';
            observer.observe(section);
        }
    });
}

// Initialize quantity control buttons
function initializeQuantityControls() {
    document.addEventListener('click', (event) => {
        if (event.target.classList.contains('quantity-btn')) {
            event.target.style.background = 'var(--color-primary)';
            event.target.style.color = 'var(--color-btn-primary-text)';
            
            setTimeout(() => {
                event.target.style.background = 'none';
                event.target.style.color = 'var(--color-text)';
            }, 150);
        }
    });
}

// Initialize mobile menu (if needed)
function initializeMobileMenu() {
    // Add mobile menu toggle functionality if screen is small
    if (window.innerWidth <= 768) {
        const nav = document.querySelector('.nav');
        const header = document.querySelector('.header');
        
        // Add mobile menu button
        const mobileMenuBtn = document.createElement('button');
        mobileMenuBtn.className = 'mobile-menu-btn';
        mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
        mobileMenuBtn.style.cssText = `
            display: block;
            background: none;
            border: 1px solid var(--color-border);
            color: var(--color-text);
            padding: 10px;
            border-radius: var(--radius-base);
            cursor: pointer;
            font-size: 16px;
        `;
        
        const headerActions = document.querySelector('.header-actions');
        headerActions.insertBefore(mobileMenuBtn, headerActions.firstChild);
        
        mobileMenuBtn.addEventListener('click', () => {
            nav.classList.toggle('mobile-open');
        });
        
        // Add mobile nav styles
        nav.style.cssText = `
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background-color: var(--color-surface);
            flex-direction: column;
            padding: var(--space-16);
            border-top: 1px solid var(--color-border);
            transform: translateY(-100%);
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
        `;
        
        const style = document.createElement('style');
        style.textContent = `
            .nav.mobile-open {
                transform: translateY(0) !important;
                opacity: 1 !important;
                visibility: visible !important;
            }
        `;
        document.head.appendChild(style);
    }
}

// Global functions for HTML onclick handlers
window.confirmAge = confirmAge;
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateCartQuantity = updateCartQuantity;
window.toggleWishlistFromSearch = toggleWishlistFromSearch;

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    checkAgeVerification();
    initializeEventListeners();
    initializeProductEffects();
    initializeCategoryEffects();
    initializeLoadingAnimation();
    initializeQuantityControls();
    initializeMobileMenu();
    updateCartUI();
    
    // Add some initial interactivity feedback
    console.log('Dark Desires website loaded successfully! 🌙');
});

// Handle window resize for responsive features
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
        if (mobileMenuBtn) {
            mobileMenuBtn.remove();
        }
        
        const nav = document.querySelector('.nav');
        nav.style.cssText = '';
        nav.classList.remove('mobile-open');
    }
});