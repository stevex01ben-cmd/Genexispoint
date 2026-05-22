document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    renderComics();
    renderStore();
    initMobileNav();
    initScrollNav();
    initAuth();
});

function initMobileNav() {
    const hamburger = document.getElementById('hamburger');
    const nav = document.querySelector('nav');
    const navLinks = document.querySelectorAll('nav a');

    if (!hamburger || !nav) return;

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        nav.classList.toggle('active');
        document.querySelector('header').classList.toggle('active');
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            nav.classList.remove('active');
        });
    });
}

function initScrollNav() {
    let lastScrollY = window.scrollY;
    const header = document.querySelector('header');

    if (!header) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > lastScrollY && window.scrollY > 80) {
            header.classList.add('header-hidden');
        } else {
            header.classList.remove('header-hidden');
        }
        lastScrollY = window.scrollY;
    });
}

function initParticles() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    const particleCount = 30;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');

        // Randomize properties
        const size = Math.random() * 8 + 3; // 3px to 11px
        const left = Math.random() * 100; // 0% to 100%
        const delay = Math.random() * 5; // 0s to 5s delay
        const duration = Math.random() * 10 + 10; // 10s to 20s duration
        const colorVar = Math.random() > 0.5 ? '#8bbd43' : '#9dfc5c';

        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${left}%`;
        particle.style.animationDelay = `${delay}s`;
        particle.style.setProperty('--speed', `${duration}s`);
        particle.style.background = colorVar;
        particle.style.boxShadow = `0 0 10px ${colorVar}`;

        hero.appendChild(particle);
    }
}

const comicsData = [

    {
        title: "Ken 10 EVOLVE",
        chapter: "Read and Play",
        date: "Available Now", 
        image: "Ben 10 evolve cover.png",
        link: "Ken 10/index.html",
        new: true
    },

    {
        title: "Legend of Afijabi",
        chapter: "Read and Play",
        date: "Available Now",
        image: "the legend of afijabi cover.png",
        link: "fantasy-draughts/index.html",
        new: true
    },
    {
        title: "Last Card",
        chapter: "Read and Play",
        date: "Available Now",
        image: "last card cover.png",
        link: "Last card/index.html",
        new: true
    },
    {
        title: "Dark Spores",
        chapter: "Chapter 01",
        date: "Coming soon",
        image: "dark spores.png",
        link: "#",
        new: true
    },
    {
        title: "The Wukong Untold",
        chapter: "Chapter 12",
        date: "Coming soon",
        image: "wukong untold.png",
        link: "#",
        new: false
    },
    {
        title: "FrogSpell",
        chapter: "Chapter 44",
        date: "Coming soon",
        image: "frogeren cover.png",
        link: "#",
        new: false
    },
    {
        title: "TrollBorn",
        chapter: "One-Shot",
        date: "Coming soon",
        image: "Trollborn.png",
        link: "#",
        new: true
    },
    {
        title: "Fangs Out",
        chapter: "Chapter 1",
        date: "Coming soon",
        image: "Fangs Out.png",
        link: "#",
        new: false
    }
];

let currentCarouselIndex = 0;

function renderComics() {
    const gridContainer = document.querySelector('.comic-grid');
    if (!gridContainer) return;

    // Wrap the grid container with a carousel wrapper if not already done
    let carouselWrapper = gridContainer.parentElement;
    if (!carouselWrapper.classList.contains('carousel-wrapper')) {
        carouselWrapper = document.createElement('div');
        carouselWrapper.className = 'carousel-wrapper';
        gridContainer.parentNode.insertBefore(carouselWrapper, gridContainer);
        carouselWrapper.appendChild(gridContainer);

        // Add navigation buttons
        const prevBtn = document.createElement('button');
        prevBtn.className = 'carousel-nav-btn prev-btn';
        prevBtn.innerHTML = '&#10094;';
        prevBtn.onclick = () => moveCarousel(-1);

        const nextBtn = document.createElement('button');
        nextBtn.className = 'carousel-nav-btn next-btn';
        nextBtn.innerHTML = '&#10095;';
        nextBtn.onclick = () => moveCarousel(1);

        carouselWrapper.appendChild(prevBtn);
        carouselWrapper.appendChild(nextBtn);
    }

    gridContainer.innerHTML = comicsData.map((comic, index) => `
        <a href="${comic.link || '#'}" class="comic-card-wrapper" data-index="${index}" onclick="handleCardClick(event, ${index})">
            <article class="comic-card">
                <div class="card-image" style="background-image: url('${comic.image}')">
                    ${comic.new ? '<span class="card-badge">New</span>' : ''}
                </div>
                <div class="card-content">
                    <h3 class="card-title">${comic.title}</h3>
                    <div class="card-meta">
                        <span>${comic.chapter}</span>
                        <span>${comic.date}</span>
                    </div>
                </div>
            </article>
        </a>
    `).join('');

    updateCarousel();
}

function moveCarousel(direction) {
    currentCarouselIndex = (currentCarouselIndex + direction + comicsData.length) % comicsData.length;
    updateCarousel();
}

function handleCardClick(event, index) {
    if (index !== currentCarouselIndex) {
        event.preventDefault(); // Prevent navigating if clicking a background card
        currentCarouselIndex = index;
        updateCarousel();
    }
}

function updateCarousel() {
    const cards = document.querySelectorAll('.comic-card-wrapper');
    cards.forEach((card, index) => {
        card.classList.remove('active', 'prev', 'next', 'hidden');
        if (index === currentCarouselIndex) {
            card.classList.add('active');
        } else if (index === (currentCarouselIndex - 1 + comicsData.length) % comicsData.length) {
            card.classList.add('prev');
        } else if (index === (currentCarouselIndex + 1) % comicsData.length) {
            card.classList.add('next');
        } else {
            card.classList.add('hidden');
        }
    });
}

// ============================================
// STORE DATA
// ============================================
const storeItems = [
    {
        id: "comic-001",
        title: "SUZUME 18+ Vol 1",
        price: "5.00",
        image: "suzume.jpg",
        description: "Special episodes 1-5 PDF",
        downloadUrl: "downloads/suzume_vol1.pdf"
    },
    {
        id: "card-pack-001",
        title: "Slime Trading Cards",
        price: "5.00",
        image: "Slime.png",
        description: "5 Digital Trading Cards (PNG)",
        downloadUrl: "downloads/slime_cards.zip"
    },
    {
        id: "comic-002",
        title: "BugLife 18+ Digital Bundle",
        price: "5.00",
        image: "Buglife.png",
        description: "Digital Issues 1-3 PDF",
        downloadUrl: "downloads/buglife_bundle.pdf"
    },
    {
        id: "sticker-001",
        title: "Animated Sticker",
        price: "10.00",
        image: "Animated sticker.gif",
        description: "Digital stickers (GIF)",
        downloadUrl: "downloads/animated_stickers.zip"
    }
];

// ============================================
// MODAL & CHECKOUT LOGIC
// ============================================
let selectedItem = null;

function renderStore() {
    const storeGrid = document.querySelector('.store-grid');
    if (!storeGrid) return;

    storeGrid.innerHTML = storeItems.map(item => `
        <div class="store-item" onclick="openCheckoutModal('${item.id}')">
            <div class="store-item-img-wrap">
                <img src="${item.image}" alt="${item.title}">
            </div>
            <h3>${item.title}</h3>
            <p class="item-desc">${item.description}</p>
            <p class="price">$${item.price}</p>
            <button class="add-to-cart-btn">Pay to Download</button>
        </div>
    `).join('');
}

function openCheckoutModal(itemId) {
    selectedItem = storeItems.find(i => i.id === itemId);
    if (!selectedItem) return;

    const modal = document.getElementById('checkout-modal');
    const modalBody = document.getElementById('modal-body');
    if (!modal || !modalBody) return;

    // Check if the user is authenticated
    if (!currentUser) {
        // Render Checkout Security Gate Card
        modalBody.innerHTML = `
            <div class="modal-checkout-content" style="grid-template-columns: 1fr;">
                <div class="modal-item-preview" style="display: flex; gap: 1.5rem; align-items: center; border-bottom: 1.5px solid var(--border-light); padding-bottom: 1.5rem; margin-bottom: 1rem;">
                    <img src="${selectedItem.image}" alt="${selectedItem.title}" class="modal-item-img" style="max-width: 100px; margin-bottom: 0;">
                    <div class="modal-item-info">
                        <h2>${selectedItem.title}</h2>
                        <p>${selectedItem.description}</p>
                        <p class="modal-price" style="font-size: 1.4rem;">$${parseFloat(selectedItem.price).toFixed(2)}</p>
                    </div>
                </div>
                <div class="modal-payment-section">
                    <div class="checkout-security-gate">
                        <div class="security-badge-icon">🔒</div>
                        <h3>Security Verification Required</h3>
                        <p>For transaction security, automated download assignment, and digital asset safety, please sign in or link a Google account before paying.</p>
                        
                        <button class="auth-submit-btn" onclick="triggerCheckoutAuth()" style="width: 100%; margin-top: 0.5rem; display: flex; align-items: center; justify-content: center; gap: 0.5rem;">
                            🔒 Sign In / Create Account
                        </button>
                        
                        <div class="auth-divider" style="width: 100%; margin: 0.8rem 0;">
                            <span>or</span>
                        </div>
                        
                        <button class="google-auth-btn" onclick="handleGoogleLogin(true)" style="width: 100%;">
                            <svg class="google-icon" viewBox="0 0 24 24" width="20" height="20" xmlns="http://www.w3.org/2000/svg">
                                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
                                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
                            </svg>
                            Link with Gmail / Google Secure
                        </button>
                    </div>
                </div>
            </div>
        `;
    } else {
        // Authenticated: Render standard PayPal Checkout + verified security badge
        modalBody.innerHTML = `
            <div class="modal-checkout-content">
                <div class="modal-item-preview">
                    <img src="${selectedItem.image}" alt="${selectedItem.title}" class="modal-item-img">
                    <div class="modal-item-info">
                        <h2>${selectedItem.title}</h2>
                        <p>${selectedItem.description}</p>
                        <p class="modal-price">$${parseFloat(selectedItem.price).toFixed(2)}</p>
                    </div>
                </div>
                <div class="modal-payment-section">
                    <div class="security-verified-badge">
                        <span class="shield-spark">🛡️</span>
                        <span>Secured: Linked as <strong>${currentUser.username}</strong> (${currentUser.provider === 'google' ? 'Google verified' : 'Session verified'})</span>
                    </div>
                    <h3>Select Payment Method</h3>
                    <div id="paypal-button-container"></div>
                </div>
            </div>
        `;
        initPayPalButton(parseFloat(selectedItem.price));
    }

    modal.classList.add('active');
}

function closeModal() {
    const modal = document.getElementById('checkout-modal');
    if (modal) modal.classList.remove('active');
    selectedItem = null;
    checkoutPendingItem = null;
}

// Close modal when clicking outside the card
window.onclick = function(event) {
    const modal = document.getElementById('checkout-modal');
    const authModal = document.getElementById('auth-modal');
    const libraryModal = document.getElementById('library-modal');
    
    if (event.target == modal) {
        closeModal();
    } else if (event.target == authModal) {
        closeAuthModal();
    } else if (event.target == libraryModal) {
        closeLibraryModal();
    }
}

function initPayPalButton(total) {
    const container = document.getElementById('paypal-button-container');
    if (!container) return;
    container.innerHTML = '';

    paypal.Buttons({
        style: {
            layout: 'vertical',
            color: 'gold',
            shape: 'pill',
            label: 'pay'
        },
        createOrder: (data, actions) => {
            return actions.order.create({
                purchase_units: [{
                    description: `GENEXIS POINT - ${selectedItem.title}`,
                    amount: {
                        currency_code: 'USD',
                        value: total.toFixed(2)
                    }
                }]
            });
        },
        onApprove: (data, actions) => {
            return actions.order.capture().then(details => {
                showDownloadLinks(selectedItem, details.payer.name.given_name);
                console.log('Payment details:', details);
            });
        },
        onError: err => {
            console.error('PayPal Error:', err);
            alert('An error occurred during payment. Please try again.');
        }
    }).render('#paypal-button-container');
}

function showDownloadLinks(item, name) {
    const modalBody = document.getElementById('modal-body');
    if (!modalBody) return;

    // Persist this item into the user's library database
    savePurchaseToLibrary(item.id);

    modalBody.innerHTML = `
        <div class="modal-success-content">
            <div class="success-icon">✓</div>
            <h2>Payment Successful!</h2>
            <p>Thank you, ${name}! Your digital product is ready.</p>
            <p style="font-size: 0.82rem; color: var(--text-muted); margin-top: 0.2rem;">Purchased under account: <strong>${currentUser.email}</strong>. Assigned to your Library.</p>
            
            <div class="download-card">
                <img src="${item.image}" alt="${item.title}" class="download-thumb">
                <div class="download-details" style="text-align: left;">
                    <h4 style="font-size: 0.9rem; margin-bottom: 0.3rem;">${item.title}</h4>
                    <a href="${item.downloadUrl}" class="download-link-btn" download style="font-size: 0.8rem; padding: 0.5rem 1.2rem;">
                        Download Now
                    </a>
                </div>
            </div>
            
            <button class="clear-cart-btn" onclick="closeModal()" style="margin-top: 2rem; width: auto; padding: 0.8rem 2rem;">
                Back to Store
            </button>
        </div>
    `;
}

// ============================================
// AUTHSTATE ENGINE & SECURITY LOGIC
// ============================================
let currentUser = null;
let checkoutPendingItem = null;

// Initialize Authentication on App Load
function initAuth() {
    const session = localStorage.getItem('gp_session');
    if (session) {
        currentUser = JSON.parse(session);
    }
    renderAuthUI();

    // Close Dropdown on general body click
    document.addEventListener('click', (e) => {
        const dropdown = document.getElementById('user-dropdown-menu');
        const badge = document.getElementById('user-profile-badge');
        if (dropdown && badge && !badge.contains(e.target) && !dropdown.contains(e.target)) {
            dropdown.classList.remove('active');
        }
    });
}

// Dynamic Header auth UI rendering
function renderAuthUI() {
    const container = document.getElementById('nav-auth-container');
    if (!container) return;

    if (currentUser) {
        const initial = currentUser.username.charAt(0).toUpperCase();
        const badgeColor = currentUser.provider === 'google' ? '#4285F4' : '#6ec200';
        
        container.innerHTML = `
            <div class="user-profile-badge" id="user-profile-badge" onclick="toggleUserDropdown(event)">
                <div class="user-avatar" style="background-color: ${badgeColor};">${initial}</div>
                <span class="user-name-text">${currentUser.username}</span>
                <span class="dropdown-arrow">▼</span>
                <div class="user-dropdown-menu" id="user-dropdown-menu">
                    <div class="dropdown-header">
                        <p class="dropdown-user-email">${currentUser.email}</p>
                        <div class="auth-badge-status ${currentUser.provider === 'password' ? 'password-linked' : ''}">
                            ${currentUser.provider === 'google' ? 'Gmail Linked' : 'Password Linked'}
                        </div>
                    </div>
                    <a href="#" class="dropdown-item" onclick="openLibraryModal(event)">📚 My Library</a>
                    <a href="#" class="dropdown-item logout" onclick="handleLogout(event)">🚪 Log Out</a>
                </div>
            </div>
        `;
    } else {
        container.innerHTML = `
            <button class="login-header-btn" onclick="openAuthModal(event)">Login</button>
        `;
    }
}

// Modal Control triggers
function openAuthModal(event) {
    if (event) event.preventDefault();
    const modal = document.getElementById('auth-modal');
    if (modal) modal.classList.add('active');
}

function closeAuthModal() {
    const modal = document.getElementById('auth-modal');
    if (modal) modal.classList.remove('active');
    
    // Clear checkouts if user closed modal during checkout flow
    if (!currentUser) {
        checkoutPendingItem = null;
    }
}

function switchAuthTab(tabName) {
    const tabLogin = document.getElementById('tab-login');
    const tabSignup = document.getElementById('tab-signup');
    const formLogin = document.getElementById('login-form');
    const formSignup = document.getElementById('signup-form');

    if (!tabLogin || !tabSignup || !formLogin || !formSignup) return;

    if (tabName === 'login') {
        tabLogin.classList.add('active');
        tabSignup.classList.remove('active');
        formLogin.classList.remove('hidden');
        formSignup.classList.add('hidden');
    } else {
        tabLogin.classList.remove('active');
        tabSignup.classList.add('active');
        formLogin.classList.add('hidden');
        formSignup.classList.remove('hidden');
    }
}

function togglePasswordVisibility(fieldId) {
    const input = document.getElementById(fieldId);
    if (!input) return;
    
    if (input.type === 'password') {
        input.type = 'text';
    } else {
        input.type = 'password';
    }
}

function triggerCheckoutAuth() {
    checkoutPendingItem = selectedItem;
    closeModal(); // Close checkout modal
    openAuthModal();
}

// User Action Handlers
function toggleUserDropdown(event) {
    if (event) event.stopPropagation();
    const dropdown = document.getElementById('user-dropdown-menu');
    if (dropdown) dropdown.classList.toggle('active');
}

function handleLogout(event) {
    if (event) event.preventDefault();
    currentUser = null;
    localStorage.removeItem('gp_session');
    renderAuthUI();
    closeLibraryModal();
    alert("You have logged out successfully.");
}

// Forms Submissions logic
async function hashPassword(password) {
    const encoder = new TextEncoder();
    const data = encoder.encode(password);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    return hashHex;
}

async function handleLoginSubmit(event) {
    event.preventDefault();
    const inputUser = document.getElementById('login-username').value.trim();
    const inputPass = document.getElementById('login-password').value;

    const users = JSON.parse(localStorage.getItem('gp_users') || '[]');
    const user = users.find(u => 
        (u.username.toLowerCase() === inputUser.toLowerCase() || u.email.toLowerCase() === inputUser.toLowerCase())
    );

    if (!user) {
        alert("Account not found. Please register or link with Gmail.");
        return;
    }

    // Securely hash and verify the password
    const passwordHash = await hashPassword(inputPass);
    if (user.passwordHash !== passwordHash) {
        alert("Incorrect password. Please try again.");
        return;
    }

    // Set Active session
    currentUser = user;
    localStorage.setItem('gp_session', JSON.stringify(currentUser));

    // Reset Form
    document.getElementById('login-form').reset();
    
    closeAuthModal();
    renderAuthUI();

    // Resume checkout if pending
    if (checkoutPendingItem) {
        openCheckoutModal(checkoutPendingItem.id);
        checkoutPendingItem = null;
    } else {
        alert(`Welcome back, ${user.username}!`);
    }
}

async function handleSignupSubmit(event) {
    event.preventDefault();
    const username = document.getElementById('signup-username').value.trim();
    const email = document.getElementById('signup-email').value.trim();
    const password = document.getElementById('signup-password').value;

    const users = JSON.parse(localStorage.getItem('gp_users') || '[]');
    
    if (users.some(u => u.username.toLowerCase() === username.toLowerCase())) {
        alert("Username already taken. Please choose another.");
        return;
    }
    if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
        alert("Email already registered. Try logging in.");
        return;
    }

    // Hash the password securely using standard browser-side cryptography
    const passwordHash = await hashPassword(password);

    const newUser = {
        username: username,
        email: email,
        passwordHash: passwordHash, // Stored cryptographically!
        provider: 'password',
        purchases: []
    };

    users.push(newUser);
    localStorage.setItem('gp_users', JSON.stringify(users));

    currentUser = newUser;
    localStorage.setItem('gp_session', JSON.stringify(currentUser));

    document.getElementById('signup-form').reset();
    closeAuthModal();
    renderAuthUI();

    if (checkoutPendingItem) {
        openCheckoutModal(checkoutPendingItem.id);
        checkoutPendingItem = null;
    } else {
        alert(`Welcome, ${username}! Account created.`);
    }
}

// Google Pop-Up Login simulated sequence
function handleGoogleLogin(fromCheckout = false) {
    if (fromCheckout) {
        checkoutPendingItem = selectedItem;
        closeModal();
    }
    
    const width = 450;
    const height = 580;
    const left = (window.innerWidth - width) / 2 + window.screenX;
    const top = (window.innerHeight - height) / 2 + window.screenY;
    
    const popup = window.open(
        'google-auth.html',
        'GoogleAccountsAuth',
        `width=${width},height=${height},left=${left},top=${top},status=no,resizable=yes`
    );
    
    if (!popup) {
        alert("Linking window blocked! Please allow popups for Gmail OAuth linking simulation.");
    }
}

// Popup communications callback
window.onGoogleAuthSuccess = function(email, name) {
    const users = JSON.parse(localStorage.getItem('gp_users') || '[]');
    let user = users.find(u => u.email.toLowerCase() === email.toLowerCase());

    if (!user) {
        user = {
            username: name,
            email: email,
            provider: 'google',
            purchases: []
        };
        users.push(user);
        localStorage.setItem('gp_users', JSON.stringify(users));
    }

    currentUser = user;
    localStorage.setItem('gp_session', JSON.stringify(currentUser));

    closeAuthModal();
    renderAuthUI();

    if (checkoutPendingItem) {
        openCheckoutModal(checkoutPendingItem.id);
        checkoutPendingItem = null;
    } else {
        alert(`Successfully linked with Google Gmail: ${email}. Welcome, ${name}!`);
    }
};

// PostMessage listener fallback for popups
window.addEventListener('message', (event) => {
    if (event.data && event.data.type === 'GOOGLE_AUTH_SUCCESS') {
        window.onGoogleAuthSuccess(event.data.email, event.data.name);
    }
});

// Sync successful purchases into user's Library record
function savePurchaseToLibrary(itemId) {
    if (!currentUser) return;

    if (!currentUser.purchases) {
        currentUser.purchases = [];
    }

    if (!currentUser.purchases.includes(itemId)) {
        currentUser.purchases.push(itemId);
    }

    // Save session
    localStorage.setItem('gp_session', JSON.stringify(currentUser));

    // Update database
    const users = JSON.parse(localStorage.getItem('gp_users') || '[]');
    const userIndex = users.findIndex(u => u.email.toLowerCase() === currentUser.email.toLowerCase());
    if (userIndex !== -1) {
        users[userIndex].purchases = currentUser.purchases;
        localStorage.setItem('gp_users', JSON.stringify(users));
    }
}

// Digital Library Modal control
function openLibraryModal(event) {
    if (event) event.preventDefault();

    // Close profile dropdown menu
    const dropdown = document.getElementById('user-dropdown-menu');
    if (dropdown) dropdown.classList.remove('active');

    const libraryModal = document.getElementById('library-modal');
    const grid = document.getElementById('library-items-grid');
    if (!libraryModal || !grid) return;

    if (!currentUser || !currentUser.purchases || currentUser.purchases.length === 0) {
        grid.innerHTML = `
            <div class="library-empty">
                <div class="library-empty-icon">📚</div>
                <p>Your library is empty. Select an item in our official store to purchase and assigned to your library.</p>
                <button class="add-to-cart-btn" onclick="closeLibraryModal(); window.location.hash = '#store';" style="margin: 0 auto; width: auto; padding: 0.6rem 2rem;">
                    Browse Store
                </button>
            </div>
        `;
    } else {
        const ownedItems = storeItems.filter(item => currentUser.purchases.includes(item.id));
        grid.innerHTML = ownedItems.map(item => `
            <div class="library-item">
                <img src="${item.image}" alt="${item.title}" class="library-item-thumb">
                <div class="library-item-details">
                    <h4>${item.title}</h4>
                    <p style="margin-bottom: 0.3rem;">${item.description}</p>
                    <a href="${item.downloadUrl}" class="library-download-btn" download>
                        ⬇️ Download Now
                    </a>
                </div>
            </div>
        `).join('');
    }

    libraryModal.classList.add('active');
}

function closeLibraryModal() {
    const modal = document.getElementById('library-modal');
    if (modal) modal.classList.remove('active');
}
