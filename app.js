// Brew Haven Café - Core Application Logic

// Menu Dataset
const MENU_ITEMS = [
    {
        id: "m1",
        name: "Classic Single-Origin Espresso",
        category: "coffee",
        price: 4.50,
        tag: "Organic",
        image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=600&q=80",
        description: "A bold, concentrated double shot of our signature Ethiopian Yirgacheffe with notes of Jasmine and bergamot crema."
    },
    {
        id: "m2",
        name: "Madagascar Vanilla Bean Latte",
        category: "coffee",
        price: 6.00,
        tag: "Bestseller",
        image: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=600&q=80",
        description: "Rich espresso combined with silky steamed oat milk and infused with authentic Madagascar vanilla bean syrup."
    },
    {
        id: "m3",
        name: "Signature Mocha Hazelnut",
        category: "coffee",
        price: 6.50,
        tag: "House Special",
        image: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&w=600&q=80",
        description: "Double espresso blended with raw Valrhona dark chocolate and roasted hazelnut praline dust."
    },
    {
        id: "m4",
        name: "Cascara Sparkling Cold Brew",
        category: "cold",
        price: 5.75,
        tag: "Refreshing",
        image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=600&q=80",
        description: "Slow-steeped 18-hour cold brew infused with organic coffee cherry tea, sparkling water, and dried citrus."
    },
    {
        id: "m5",
        name: "Ceremonial Kyoto Iced Matcha",
        category: "cold",
        price: 6.25,
        tag: "Antioxidant",
        image: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=600&q=80",
        description: "First-harvest ceremonial Grade A matcha whisked over ice with creamy house-made almond milk."
    },
    {
        id: "m6",
        name: "Nitro Velvet Cream Cold Brew",
        category: "cold",
        price: 6.50,
        tag: "Bestseller",
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80",
        description: "Micro-infused nitrogen cold brew poured on tap with a cascading velvet head and subtle caramel undertones."
    },
    {
        id: "m7",
        name: "Handcrafted Berry Cheesecake",
        category: "dessert",
        price: 7.50,
        tag: "Fresh Baked",
        image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=600&q=80",
        description: "Classic velvety New York style cheesecake on a speculoos crust with seasonal wild berry glaze."
    },
    {
        id: "m8",
        name: "Flaky Almond Butter Croissant",
        category: "dessert",
        price: 5.25,
        tag: "Chef's Choice",
        image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80",
        description: "French butter croissant filled with slow-roasted almond frangipane and dusted with powdered sugar."
    },
    {
        id: "m9",
        name: "Avocado & Poached Egg Toast",
        category: "breakfast",
        price: 11.50,
        tag: "Artisanal",
        image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=600&q=80",
        description: "Toasted sourdough with smashed Hass avocado, organic pasture-raised egg, microgreens, and chili flakes."
    },
    {
        id: "m10",
        name: "Haven Granola & Berry Bowl",
        category: "breakfast",
        price: 9.75,
        tag: "Organic",
        image: "https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?auto=format&fit=crop&w=600&q=80",
        description: "House-baked honey oat granola paired with Greek coconut yogurt, chia seeds, and wild forest berries."
    }
];

// Testimonials Dataset
const TESTIMONIALS = [
    {
        quote: "The attention to detail here is unparalleled. From the precise temperature of the pour-over to the serene acoustic design, Brew Haven is my daily sanctuary.",
        name: "Eleanor Vance",
        role: "Local Architect & Designer",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
    },
    {
        quote: "Hands down the finest Kyoto Iced Matcha and Nitro Cold Brew in Seattle. The staff remembers every regular's preference with genuine warmth.",
        name: "Marcus Chen",
        role: "Creative Director",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"
    },
    {
        quote: "Reserving a nook for client meetings has completely changed how I work. The quiet room plus almond croissants make for perfection.",
        name: "Sophia Rodriguez",
        role: "Author & Journalist",
        avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80"
    }
];

// Gallery Dataset
const GALLERY_IMAGES = [
    { src: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80", title: "Barista Latte Art Precision" },
    { src: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80", title: "Warm Morning Sunshine & Wood Finishes" },
    { src: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80", title: "Fresh Single-Origin Bean Grinding" },
    { src: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80", title: "Handcrafted Artisan Pastries" },
    { src: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=800&q=80", title: "V60 Pour-Over Extraction" },
    { src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80", title: "Quiet Corner Seating Nook" }
];

// Application State
let cart = JSON.parse(localStorage.getItem("brew_haven_cart") || "[]");
let currentTestimonialIndex = 0;
let testimonialTimer = null;

// DOM Content Loaded Handler
document.addEventListener("DOMContentLoaded", () => {
    initNavigation();
    initScrollObserver();
    initMenu();
    initGallery();
    initTestimonials();
    initCart();
    initModals();
    initForms();
    initCounters();
    initAccordion();
});

// Toast Notification System
function showToast(message, type = "success") {
    const container = document.getElementById("toast-container");
    const toast = document.createElement("div");
    
    const icon = type === "success" ? "check_circle" : "info";
    const bg = type === "success" ? "bg-primary text-white" : "bg-secondary text-white";

    toast.className = `toast-msg flex items-center gap-3 px-5 py-3.5 rounded-2xl shadow-xl border border-white/20 ${bg} text-xs font-semibold tracking-wide pointer-events-auto`;
    toast.innerHTML = `
        <span class="material-symbols-outlined text-lg">${icon}</span>
        <span>${message}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
        toast.classList.add("toast-out");
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Navigation & Mobile Menu Logic
function initNavigation() {
    const navbar = document.getElementById("navbar");
    const mobileBtn = document.getElementById("mobile-menu-btn");
    const mobileMenu = document.getElementById("mobile-menu");
    const menuIcon = document.getElementById("menu-icon");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 40) {
            navbar.classList.add("shadow-md", "bg-surface/95");
            navbar.classList.remove("bg-surface/85");
        } else {
            navbar.classList.remove("shadow-md", "bg-surface/95");
            navbar.classList.add("bg-surface/85");
        }
    });

    mobileBtn.addEventListener("click", () => {
        const isHidden = mobileMenu.classList.contains("hidden");
        if (isHidden) {
            mobileMenu.classList.remove("hidden");
            menuIcon.textContent = "close";
        } else {
            mobileMenu.classList.add("hidden");
            menuIcon.textContent = "menu";
        }
    });

    document.querySelectorAll(".mobile-nav-link").forEach(link => {
        link.addEventListener("click", () => {
            mobileMenu.classList.add("hidden");
            menuIcon.textContent = "menu";
        });
    });
}

// Scroll Animation Observer
function initScrollObserver() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll(".fade-in-up").forEach(el => observer.observe(el));
}

// Render Menu Cards & Filtering
function initMenu() {
    const grid = document.getElementById("menu-grid");
    const filterBtns = document.querySelectorAll(".menu-filter-btn");

    function renderItems(filter = "all") {
        grid.innerHTML = "";
        const filtered = filter === "all" ? MENU_ITEMS : MENU_ITEMS.filter(i => i.category === filter);

        filtered.forEach((item, index) => {
            const card = document.createElement("div");
            card.className = "group bg-surface rounded-2xl overflow-hidden border border-outline-variant/30 ambient-shadow hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between fade-in-up visible";
            card.style.animationDelay = `${index * 50}ms`;

            card.innerHTML = `
                <div>
                    <div class="relative h-56 overflow-hidden cursor-pointer item-quick-view-trigger" data-id="${item.id}">
                        <img src="${item.src || item.image}" alt="${item.name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"/>
                        ${item.tag ? `<span class="absolute top-4 left-4 bg-primary text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-md">${item.tag}</span>` : ""}
                        <div class="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                            <span class="bg-white text-primary px-4 py-2 rounded-full text-xs font-bold shadow-lg flex items-center gap-1">
                                <span class="material-symbols-outlined text-sm">visibility</span> Quick View
                            </span>
                        </div>
                    </div>
                    <div class="p-6">
                        <div class="flex justify-between items-start mb-2">
                            <h3 class="font-display text-xl font-semibold text-primary cursor-pointer hover:text-secondary transition-colors item-quick-view-trigger" data-id="${item.id}">${item.name}</h3>
                            <span class="font-display text-xl font-bold text-secondary ml-2">$${item.price.toFixed(2)}</span>
                        </div>
                        <p class="text-xs text-on-surface-variant leading-relaxed line-clamp-2">${item.description}</p>
                    </div>
                </div>
                <div class="px-6 pb-6 pt-0">
                    <button class="add-to-cart-btn w-full py-3 bg-surface-container-low border border-outline-variant/60 text-primary hover:bg-primary hover:text-white transition-all rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2" data-id="${item.id}">
                        <span class="material-symbols-outlined text-base">add_shopping_cart</span>
                        <span>Add to Order</span>
                    </button>
                </div>
            `;
            grid.appendChild(card);
        });

        // Attach event handlers
        document.querySelectorAll(".add-to-cart-btn").forEach(btn => {
            btn.addEventListener("click", (e) => {
                const id = btn.getAttribute("data-id");
                addToCart(id);
            });
        });

        document.querySelectorAll(".item-quick-view-trigger").forEach(el => {
            el.addEventListener("click", () => {
                const id = el.getAttribute("data-id");
                openQuickViewModal(id);
            });
        });
    }

    filterBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            filterBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            renderItems(btn.getAttribute("data-filter"));
        });
    });

    renderItems("all");

    // Add Bundle offer button handler
    const addComboBtn = document.getElementById("add-combo-btn");
    if (addComboBtn) {
        addComboBtn.addEventListener("click", () => {
            addToCart("m2");
            addToCart("m8");
            showToast("Morning Ritual Bundle added to your cart!");
        });
    }

    // Coupon code copy handler
    const copyCodeBtn = document.getElementById("copy-code-btn");
    if (copyCodeBtn) {
        copyCodeBtn.addEventListener("click", () => {
            const code = copyCodeBtn.getAttribute("data-code");
            navigator.clipboard.writeText(code).then(() => {
                showToast(`Coupon code ${code} copied to clipboard!`);
            });
        });
    }
}

// Shopping Cart Core Functions
function initCart() {
    const cartDrawer = document.getElementById("cart-drawer");
    const cartToggleBtn = document.getElementById("cart-toggle-btn");
    const closeCartBtn = document.getElementById("close-cart-btn");
    const checkoutBtn = document.getElementById("checkout-btn");

    cartToggleBtn.addEventListener("click", () => cartDrawer.showModal());
    closeCartBtn.addEventListener("click", () => cartDrawer.close());

    cartDrawer.addEventListener("click", (e) => {
        const rect = cartDrawer.getBoundingClientRect();
        if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) {
            cartDrawer.close();
        }
    });

    checkoutBtn.addEventListener("click", () => {
        if (cart.length === 0) {
            showToast("Your cart is empty!", "info");
            return;
        }
        cart = [];
        saveCart();
        cartDrawer.close();
        showToast("Order placed successfully! Pickup estimated in 15 mins.");
    });

    updateCartUI();
}

function addToCart(itemId) {
    const item = MENU_ITEMS.find(m => m.id === itemId);
    if (!item) return;

    const existing = cart.find(c => c.id === itemId);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...item, quantity: 1 });
    }

    saveCart();
    showToast(`Added ${item.name} to cart.`);
}

function removeFromCart(itemId) {
    cart = cart.filter(c => c.id !== itemId);
    saveCart();
}

function updateQuantity(itemId, delta) {
    const existing = cart.find(c => c.id === itemId);
    if (!existing) return;

    existing.quantity += delta;
    if (existing.quantity <= 0) {
        removeFromCart(itemId);
    } else {
        saveCart();
    }
}

function saveCart() {
    localStorage.setItem("brew_haven_cart", JSON.stringify(cart));
    updateCartUI();
}

function updateCartUI() {
    const badge = document.getElementById("cart-badge");
    const list = document.getElementById("cart-items-list");
    const subtotalEl = document.getElementById("cart-subtotal");
    const taxEl = document.getElementById("cart-tax");
    const totalEl = document.getElementById("cart-total");
    const progressBar = document.getElementById("shipping-progress-bar");
    const progressText = document.getElementById("shipping-progress-text");

    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    badge.textContent = totalCount;
    if (totalCount > 0) {
        badge.classList.remove("scale-0");
        badge.classList.add("scale-100");
    } else {
        badge.classList.remove("scale-100");
        badge.classList.add("scale-0");
    }

    if (cart.length === 0) {
        list.innerHTML = `
            <div class="h-64 flex flex-col items-center justify-center text-center text-on-surface-variant space-y-3">
                <span class="material-symbols-outlined text-4xl text-outline">shopping_bag</span>
                <p class="text-sm font-semibold">Your cart is empty</p>
                <p class="text-xs text-outline">Explore our menu and add your favorite beverages.</p>
            </div>
        `;
        subtotalEl.textContent = "$0.00";
        taxEl.textContent = "$0.00";
        totalEl.textContent = "$0.00";
        progressBar.style.width = "0%";
        progressText.children[1].textContent = "$0.00 / $25.00";
        return;
    }

    list.innerHTML = "";
    let subtotal = 0;

    cart.forEach(item => {
        subtotal += item.price * item.quantity;
        const itemRow = document.createElement("div");
        itemRow.className = "flex items-center gap-4 p-3 bg-surface-container-low rounded-2xl border border-outline-variant/30";
        itemRow.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="w-16 h-16 rounded-xl object-cover shrink-0"/>
            <div class="flex-1 min-w-0">
                <h4 class="text-xs font-bold text-primary truncate">${item.name}</h4>
                <p class="text-xs font-semibold text-secondary">$${(item.price * item.quantity).toFixed(2)}</p>
                <div class="flex items-center gap-2 mt-2">
                    <button class="cart-qty-btn w-6 h-6 rounded-md bg-surface-container border border-outline-variant/40 flex items-center justify-center text-xs font-bold text-primary" data-id="${item.id}" data-delta="-1">-</button>
                    <span class="text-xs font-bold text-primary px-1">${item.quantity}</span>
                    <button class="cart-qty-btn w-6 h-6 rounded-md bg-surface-container border border-outline-variant/40 flex items-center justify-center text-xs font-bold text-primary" data-id="${item.id}" data-delta="1">+</button>
                </div>
            </div>
            <button class="cart-remove-btn p-1.5 text-outline hover:text-red-600 transition-colors" data-id="${item.id}">
                <span class="material-symbols-outlined text-lg">delete</span>
            </button>
        `;
        list.appendChild(itemRow);
    });

    const tax = subtotal * 0.08;
    const total = subtotal + tax;

    subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
    taxEl.textContent = `$${tax.toFixed(2)}`;
    totalEl.textContent = `$${total.toFixed(2)}`;

    const threshold = 25.00;
    const pct = Math.min(100, (subtotal / threshold) * 100);
    progressBar.style.width = `${pct}%`;
    progressText.children[1].textContent = `$${subtotal.toFixed(2)} / $${threshold.toFixed(2)}`;

    document.querySelectorAll(".cart-qty-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-id");
            const delta = parseInt(btn.getAttribute("data-delta"));
            updateQuantity(id, delta);
        });
    });

    document.querySelectorAll(".cart-remove-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-id");
            removeFromCart(id);
        });
    });
}

// Quick View Item Modal
function openQuickViewModal(itemId) {
    const item = MENU_ITEMS.find(m => m.id === itemId);
    if (!item) return;

    const dialog = document.getElementById("item-modal");
    const container = document.getElementById("item-modal-content");

    container.innerHTML = `
        <div class="relative">
            <button id="close-item-modal-btn" class="absolute top-4 right-4 z-10 p-2 bg-black/40 text-white rounded-full hover:bg-black/60 transition-colors">
                <span class="material-symbols-outlined">close</span>
            </button>
            <div class="h-64 sm:h-72 overflow-hidden relative">
                <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover"/>
                <div class="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent"></div>
            </div>
            <div class="p-6 sm:p-8 -mt-6 relative z-10 bg-surface rounded-t-3xl space-y-4">
                <div class="flex justify-between items-start">
                    <div>
                        <span class="text-[10px] font-bold text-secondary uppercase tracking-widest block">${item.category}</span>
                        <h3 class="font-display text-2xl font-semibold text-primary">${item.name}</h3>
                    </div>
                    <span class="font-display text-2xl font-bold text-secondary">$${item.price.toFixed(2)}</span>
                </div>
                <p class="text-sm text-on-surface-variant leading-relaxed">${item.description}</p>
                <div class="pt-4 border-t border-outline-variant/30 flex gap-4">
                    <button id="modal-add-cart-btn" class="flex-1 py-3.5 bg-primary text-white font-bold text-xs uppercase tracking-widest rounded-xl hover:bg-primary-hover transition-colors shadow-md flex items-center justify-center gap-2">
                        <span class="material-symbols-outlined text-base">add_shopping_cart</span>
                        <span>Add To Cart ($${item.price.toFixed(2)})</span>
                    </button>
                </div>
            </div>
        </div>
    `;

    dialog.showModal();

    document.getElementById("close-item-modal-btn").addEventListener("click", () => dialog.close());
    document.getElementById("modal-add-cart-btn").addEventListener("click", () => {
        addToCart(item.id);
        dialog.close();
    });
}

// Gallery & Lightbox
function initGallery() {
    const grid = document.getElementById("gallery-grid");
    const dialog = document.getElementById("lightbox-modal");
    const imgEl = document.getElementById("lightbox-img");
    const captionEl = document.getElementById("lightbox-caption");
    const closeBtn = document.getElementById("close-lightbox-btn");

    GALLERY_IMAGES.forEach(item => {
        const div = document.createElement("div");
        div.className = "group overflow-hidden rounded-2xl relative h-72 cursor-pointer ambient-shadow";
        div.innerHTML = `
            <img src="${item.src}" alt="${item.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"/>
            <div class="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 backdrop-blur-[2px] text-white">
                <span class="material-symbols-outlined text-3xl mb-1">zoom_in</span>
                <p class="font-display text-lg font-semibold">${item.title}</p>
            </div>
        `;
        div.addEventListener("click", () => {
            imgEl.src = item.src;
            captionEl.textContent = item.title;
            dialog.showModal();
        });
        grid.appendChild(div);
    });

    closeBtn.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (e) => {
        if (e.target === dialog) dialog.close();
    });
}

// Testimonials Slider
function initTestimonials() {
    const content = document.getElementById("testimonial-content");
    const dotsContainer = document.getElementById("testimonial-dots");
    const prevBtn = document.getElementById("prev-testimonial");
    const nextBtn = document.getElementById("next-testimonial");

    function renderSlide(index) {
        const item = TESTIMONIALS[index];
        content.innerHTML = `
            <img src="${item.avatar}" alt="${item.name}" class="w-20 h-20 rounded-full object-cover mb-6 border-2 border-primary-fixed shadow-md"/>
            <div class="flex gap-1 mb-4 text-accent-gold">
                <span class="material-symbols-outlined star-filled text-xl">star</span>
                <span class="material-symbols-outlined star-filled text-xl">star</span>
                <span class="material-symbols-outlined star-filled text-xl">star</span>
                <span class="material-symbols-outlined star-filled text-xl">star</span>
                <span class="material-symbols-outlined star-filled text-xl">star</span>
            </div>
            <p class="font-display text-xl md:text-2xl italic text-primary mb-6 max-w-2xl leading-relaxed">"${item.quote}"</p>
            <h4 class="font-display text-lg font-bold text-primary">${item.name}</h4>
            <p class="text-xs font-semibold text-secondary uppercase tracking-wider mt-0.5">${item.role}</p>
        `;

        // Update Dots
        dotsContainer.innerHTML = "";
        TESTIMONIALS.forEach((_, i) => {
            const dot = document.createElement("button");
            dot.className = `w-3 h-3 rounded-full transition-all ${i === index ? "bg-primary w-6" : "bg-outline-variant/50"}`;
            dot.addEventListener("click", () => {
                currentTestimonialIndex = i;
                renderSlide(currentTestimonialIndex);
                resetTimer();
            });
            dotsContainer.appendChild(dot);
        });
    }

    function resetTimer() {
        clearInterval(testimonialTimer);
        testimonialTimer = setInterval(() => {
            currentTestimonialIndex = (currentTestimonialIndex + 1) % TESTIMONIALS.length;
            renderSlide(currentTestimonialIndex);
        }, 6000);
    }

    prevBtn.addEventListener("click", () => {
        currentTestimonialIndex = (currentTestimonialIndex - 1 + TESTIMONIALS.length) % TESTIMONIALS.length;
        renderSlide(currentTestimonialIndex);
        resetTimer();
    });

    nextBtn.addEventListener("click", () => {
        currentTestimonialIndex = (currentTestimonialIndex + 1) % TESTIMONIALS.length;
        renderSlide(currentTestimonialIndex);
        resetTimer();
    });

    renderSlide(0);
    resetTimer();
}

// Modal Handlers (Login, Confirmations)
function initModals() {
    const loginModal = document.getElementById("login-modal");
    const openLoginBtn = document.getElementById("login-modal-btn");
    const mobileLoginBtn = document.getElementById("mobile-login-btn");
    const closeLoginBtn = document.getElementById("close-login-btn");

    if (openLoginBtn) openLoginBtn.addEventListener("click", () => loginModal.showModal());
    if (mobileLoginBtn) mobileLoginBtn.addEventListener("click", () => loginModal.showModal());
    if (closeLoginBtn) closeLoginBtn.addEventListener("click", () => loginModal.close());

    loginModal.addEventListener("click", (e) => {
        if (e.target === loginModal) loginModal.close();
    });
}

// Form Validation & Handling
function initForms() {
    // Reservation Form
    const resForm = document.getElementById("reservation-form");
    const resModal = document.getElementById("res-confirm-modal");
    const resSummaryBox = document.getElementById("res-summary-box");
    const closeResBtn = document.getElementById("close-res-confirm-btn");

    if (resForm) {
        resForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("res-name").value;
            const email = document.getElementById("res-email").value;
            const date = document.getElementById("res-date").value;
            const time = document.getElementById("res-time").value;
            const guests = document.getElementById("res-guests").value;
            const seating = document.getElementById("res-seating").value;

            const code = "BH-" + Math.floor(100000 + Math.random() * 900000);

            resSummaryBox.innerHTML = `
                <div class="flex justify-between border-b border-outline-variant/20 pb-2">
                    <span class="font-bold text-primary">Confirmation Code</span>
                    <span class="font-mono font-bold text-secondary">${code}</span>
                </div>
                <div class="flex justify-between">
                    <span>Guest Name</span>
                    <span class="font-semibold text-primary">${name}</span>
                </div>
                <div class="flex justify-between">
                    <span>Date & Time</span>
                    <span class="font-semibold text-primary">${date} @ ${time}</span>
                </div>
                <div class="flex justify-between">
                    <span>Party Size</span>
                    <span class="font-semibold text-primary">${guests}</span>
                </div>
                <div class="flex justify-between">
                    <span>Seating Area</span>
                    <span class="font-semibold text-secondary">${seating}</span>
                </div>
            `;

            resModal.showModal();
            resForm.reset();
        });

        closeResBtn.addEventListener("click", () => resModal.close());
    }

    // Contact Form
    const contactForm = document.getElementById("contact-form");
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            showToast("Thank you! Your message has been sent to our manager.");
            contactForm.reset();
        });
    }

    // Login Form
    const loginForm = document.getElementById("login-form");
    if (loginForm) {
        loginForm.addEventListener("submit", (e) => {
            e.preventDefault();
            document.getElementById("login-modal").close();
            showToast("Welcome back! Signed in successfully.");
            loginForm.reset();
        });
    }

    // Newsletter Form
    const newsletterForm = document.getElementById("newsletter-form");
    if (newsletterForm) {
        newsletterForm.addEventListener("submit", (e) => {
            e.preventDefault();
            showToast("Subscribed to Haven Journal!");
            newsletterForm.reset();
        });
    }
}

// Counters Animation
function initCounters() {
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = +counter.getAttribute("data-target");
                const duration = 1500;
                const start = performance.now();

                function update(currentTime) {
                    const elapsed = currentTime - start;
                    const progress = Math.min(elapsed / duration, 1);
                    const current = Math.floor(progress * target);
                    counter.textContent = current.toLocaleString();

                    if (progress < 1) {
                        requestAnimationFrame(update);
                    } else {
                        counter.textContent = target.toLocaleString();
                    }
                }

                requestAnimationFrame(update);
                counterObserver.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll(".counter").forEach(el => counterObserver.observe(el));
}

// Accordion Behavior
function initAccordion() {
    document.querySelectorAll(".accordion-header").forEach(header => {
        header.addEventListener("click", () => {
            const content = header.nextElementSibling;
            const icon = header.querySelector(".accordion-icon");
            const isOpen = !content.classList.contains("hidden");

            // Close all items
            document.querySelectorAll(".accordion-content").forEach(c => c.classList.add("hidden"));
            document.querySelectorAll(".accordion-icon").forEach(i => i.style.transform = "rotate(0deg)");

            if (!isOpen) {
                content.classList.remove("hidden");
                icon.style.transform = "rotate(180deg)";
            }
        });
    });
}
