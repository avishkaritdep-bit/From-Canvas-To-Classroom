// From Canvas To Classroom - Educational Art Store Engine
document.addEventListener('DOMContentLoaded', function () {
    // Products Database
    const productsData = [
        {
            id: 'flashcards',
            title: 'Folk Art Flashcards',
            category: 'cards',
            badge: '🌟 Best Seller',
            priceINR: 599,
            msrpINR: 799,
            priceUSD: 8.99,
            msrpUSD: 11.99,
            rating: '4.9',
            reviews: 184,
            img: 'images/thumbnails/pithora-thumb.jpg',
            mediaBadge: '50+ Heavy Cards',
            desc: '50+ double-sided heavy-laminated learning flashcards covering 20 indigenous folk & tribal arts of India. Features high-definition motif photography, regional origin maps, tribal folklore, sacred symbolism, and quick-quiz comprehension questions.',
            specs: [
                '50 Heavy 350 GSM Laminated Dual-Sided Cards',
                'Covers Warli, Gond, Madhubani, Pithora, Pattachitra & 15 more',
                'Interactive Flash Quiz & Memory Matching Game rules',
                'Packaged in rigid gold-embossed magnetic keepsake box'
            ]
        },
        {
            id: 'drawing-book',
            title: 'Drawing Book',
            category: 'workbooks',
            badge: '🎨 Classroom Favorite',
            priceINR: 449,
            msrpINR: 599,
            priceUSD: 6.99,
            msrpUSD: 8.99,
            rating: '4.8',
            reviews: 142,
            img: 'images/art_forms/pithora.jpg',
            mediaBadge: '120 Archival Pages',
            desc: '120-page guided workbook crafted on archival drawing paper. Includes structured step-by-step ancestral stroke guides, geometric foundation grids, light tracing templates, and blank canvas spreads for student projects.',
            specs: [
                '120 Pages on 160 GSM Heavy Bleed-Proof Archival Paper',
                'Gold Twin-Wire Lay-Flat Spiral Binding for easy drawing',
                'Practice guides for 8 major tribal line & contour styles',
                'Compatible with graphite, ink, gouache, and acrylics'
            ]
        },
        {
            id: 'dotted-drawing-book',
            title: 'Dotted Drawing Book',
            category: 'workbooks',
            badge: '⭕ Meditative Art',
            priceINR: 399,
            msrpINR: 549,
            priceUSD: 5.99,
            msrpUSD: 7.99,
            rating: '4.9',
            reviews: 210,
            img: 'images/art_forms/gond.jpg',
            mediaBadge: '80 Dot-Matrix Pages',
            desc: 'A one-of-a-kind meditative drawing workbook dedicated exclusively to the rhythmic dot-painting traditions of the Pardhan Gond and Bhil tribal communities of Central India. Develops focus, patience, and fine-motor coordination.',
            specs: [
                '80 Calibrated Dot-Matrix Pages & Sacred Animal Silhouettes',
                '25 Indigenous Wildlife & Tree of Life Practice Canvases',
                'Progressive dot-counting, rhythm, and symmetry exercises',
                'Free dual-ended hardwood dotting stylus included inside'
            ]
        },
        {
            id: 'storytelling-sequence',
            title: 'Storytelling Sequence',
            category: 'storytelling',
            badge: '🎭 Classroom Favorite',
            priceINR: 649,
            msrpINR: 849,
            priceUSD: 9.99,
            msrpUSD: 12.99,
            rating: '4.9',
            reviews: 98,
            img: 'images/art_forms/cheriyal.jpg',
            mediaBadge: '36 Story Strips',
            desc: 'Narrative sequencing cards inspired by the ancient traveling scroll-balladeers of Cheriyal, Phad, and Paitkar. Students arrange story scenes in chronological sequences, decode folk symbolism, and role-play indigenous legends.',
            specs: [
                '36 Oversized Narrative Storyboard Cards (4 Complete Epics)',
                'Authentic folklore scripts & bilingual dialogue prompts',
                'Fosters oral fluency, visual literacy, and ethical discussion',
                'Includes Educator Drama & Shadow-Puppet Activity Guide'
            ]
        },
        {
            id: 'india-art-map',
            title: 'India Art Map',
            category: 'maps',
            badge: '🗺️ Giant Wall Edition',
            priceINR: 499,
            msrpINR: 699,
            priceUSD: 7.99,
            msrpUSD: 10.99,
            rating: '5.0',
            reviews: 315,
            img: 'images/india-map-infographic.jpg',
            mediaBadge: '24×36 Inches Display',
            desc: 'Giant 24×36 inch illustrated cultural cartography map of India pinpointing 20+ indigenous folk & tribal art regions, master artisan villages, and sacred natural pigment origins.',
            specs: [
                'Jumbo 24 × 36 Inch Giant Display Format (Museum Grade)',
                '250 GSM Matte Textured Canvas Finish (Non-Glare)',
                'QR Codes linking to indigenous audio pronunciations & videos',
                'Shipped safely rolled in a durable heritage protective cylinder'
            ]
        },
        {
            id: 'teacher-parent-manual',
            title: 'Teacher & Parent Manual',
            category: 'manuals',
            badge: '🎓 NEP 2020 Certified',
            priceINR: 799,
            msrpINR: 1099,
            priceUSD: 12.99,
            msrpUSD: 16.99,
            rating: '4.9',
            reviews: 165,
            img: 'images/behind-scenes.jpg',
            mediaBadge: '180 Curriculum Pages',
            desc: 'Exhaustive 180-page curriculum manual for educators, parents, and homeschool facilitators. Aligned with NEP 2020 Arts Integration Guidelines with structured lesson plans, cultural context sheets, grading rubrics, and activity sheets.',
            specs: [
                '20 Turn-Key Lesson Plans with Step-by-Step Scripted Prompts',
                'Aligned with CBSE / ICSE / IB / Cambridge Arts Integration',
                'Cultural sensitivity guides & indigenous community attribution',
                'Includes lifetime digital access to printable student worksheets'
            ]
        },
        {
            id: 'complete-educational-kit',
            title: 'Complete Educational Kit',
            category: 'bundles',
            badge: '🏆 All-In-One Flagship Trunk (Save 35%)',
            isBundle: true,
            priceINR: 2499,
            msrpINR: 3844,
            priceUSD: 34.99,
            msrpUSD: 52.99,
            rating: '5.0',
            reviews: 420,
            img: 'images/thumbnails/warli_folkart.jpeg',
            mediaBadge: 'Master Repository Trunk',
            desc: 'The flagship "From Canvas to Classroom" master trunk. Combines ALL 6 core publications into one collector\'s wooden keepsake trunk, plus 4 jars of natural mineral pigments, handcrafted bamboo pens, and 30 embossed student certificates of completion.',
            specs: [
                'Includes ALL 6 Core Products in one deluxe presentation box',
                '4 Jars of Certified Natural Earth Pigments (Geru Red, Chalk, Neel, Ochre)',
                '2 Hand-Carved Bamboo Qalam Styluses & 1 Hardwood Dotting Tool',
                '30 Gold-Foil Embossed Student Certificates of Heritage Mastery',
                'Handcrafted Heritage Wooden Storage Trunk with Brass Clasp'
            ]
        }
    ];

    // State
    let cart = [];
    let currentCurrency = 'INR'; // 'INR' or 'USD'
    let currentCategory = 'all';
    let searchQuery = '';
    let appliedDiscount = 0; // percentage, e.g. 20 for 20%
    let appliedCouponCode = '';

    // Elements
    const productsContainer = document.getElementById('products-grid');
    const filterPills = document.querySelectorAll('.filter-pill');
    const searchInput = document.getElementById('store-search');
    const currINRBtn = document.getElementById('curr-inr');
    const currUSDBtn = document.getElementById('curr-usd');
    const cartToggleBtns = document.querySelectorAll('[data-cart-toggle]');
    const cartDrawer = document.getElementById('cart-drawer-backdrop');
    const cartCloseBtn = document.getElementById('cart-close-btn');
    const cartItemsList = document.getElementById('cart-items-container');
    const cartCountBadges = document.querySelectorAll('.cart-badge-count');
    const cartSubtotalEl = document.getElementById('cart-subtotal');
    const cartShippingEl = document.getElementById('cart-shipping');
    const cartDiscountRow = document.getElementById('cart-discount-row');
    const cartDiscountEl = document.getElementById('cart-discount-val');
    const cartTotalEl = document.getElementById('cart-total');
    const promoInput = document.getElementById('cart-promo-input');
    const promoBtn = document.getElementById('cart-promo-btn');
    const checkoutBtn = document.getElementById('cart-checkout-btn');
    const toast = document.getElementById('store-toast');

    // Modals
    const checkoutModal = document.getElementById('checkout-modal');
    const schoolModal = document.getElementById('school-quote-modal');
    const orderSuccessModal = document.getElementById('order-success-modal');

    // Helper: format currency
    function formatPrice(amount, curr) {
        if (curr === 'USD') {
            return '$' + parseFloat(amount).toFixed(2);
        }
        return '₹' + Math.round(amount).toLocaleString('en-IN');
    }

    // Render Products
    function renderProducts() {
        if (!productsContainer) return;
        productsContainer.innerHTML = '';

        const filtered = productsData.filter(prod => {
            const matchesCat = (currentCategory === 'all') || (prod.category === currentCategory);
            const matchesSearch = prod.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                  prod.desc.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesCat && matchesSearch;
        });

        if (filtered.length === 0) {
            productsContainer.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px; color: var(--color-muted);">
                    <div style="font-size: 3rem; margin-bottom: 12px;">🔍</div>
                    <h3>No Educational Products Found</h3>
                    <p>Try searching for a different keyword or select "All Items".</p>
                </div>
            `;
            return;
        }

        filtered.forEach(p => {
            const isUSD = currentCurrency === 'USD';
            const price = isUSD ? p.priceUSD : p.priceINR;
            const msrp = isUSD ? p.msrpUSD : p.msrpINR;
            const discountPercent = Math.round(((msrp - price) / msrp) * 100);

            const card = document.createElement('div');
            card.className = 'product-card' + (p.isBundle ? ' featured-bundle' : '');
            card.setAttribute('data-id', p.id);

            const specsHtml = p.specs.map(s => `<li><span class="check">✓</span> ${s}</li>`).join('');

            card.innerHTML = `
                <span class="product-badge-ribbon ${p.isBundle ? 'bundle' : ''}">${p.badge}</span>
                <div class="product-image-box">
                    <img src="${p.img}" alt="${p.title}" loading="lazy">
                    <div class="product-media-overlay">📦 ${p.mediaBadge}</div>
                </div>
                <div class="product-content">
                    <div class="product-meta-top">
                        <span class="product-category-tag">${p.category}</span>
                        <span class="product-rating">★ ${p.rating} (${p.reviews})</span>
                    </div>
                    <h3>${p.title}</h3>
                    <p class="product-desc">${p.desc}</p>
                    
                    <ul class="product-specs-list">
                        ${specsHtml}
                    </ul>

                    <div class="product-price-box">
                        <span class="price-current">${formatPrice(price, currentCurrency)}</span>
                        <span class="price-original">${formatPrice(msrp, currentCurrency)}</span>
                        <span class="price-discount-badge">${discountPercent}% OFF</span>
                    </div>

                    <div class="product-actions-row">
                        <div class="qty-counter">
                            <button type="button" class="qty-btn qty-minus" data-id="${p.id}">−</button>
                            <input type="text" class="qty-value" id="qty-${p.id}" value="1" readonly>
                            <button type="button" class="qty-btn qty-plus" data-id="${p.id}">+</button>
                        </div>
                        <button type="button" class="btn-add-cart" data-action="add-cart" data-id="${p.id}">
                            🛒 Add to Cart
                        </button>
                        <button type="button" class="btn-buy-now" data-action="buy-now" data-id="${p.id}">
                            ⚡ Buy Now
                        </button>
                    </div>
                </div>
            `;

            productsContainer.appendChild(card);
        });

        attachCardEventListeners();
    }

    // Attach Card Event Listeners
    function attachCardEventListeners() {
        document.querySelectorAll('.qty-plus').forEach(btn => {
            btn.addEventListener('click', function () {
                const id = this.getAttribute('data-id');
                const input = document.getElementById('qty-' + id);
                if (input) {
                    let val = parseInt(input.value) || 1;
                    input.value = Math.min(20, val + 1);
                }
            });
        });

        document.querySelectorAll('.qty-minus').forEach(btn => {
            btn.addEventListener('click', function () {
                const id = this.getAttribute('data-id');
                const input = document.getElementById('qty-' + id);
                if (input) {
                    let val = parseInt(input.value) || 1;
                    input.value = Math.max(1, val - 1);
                }
            });
        });

        document.querySelectorAll('[data-action="add-cart"]').forEach(btn => {
            btn.addEventListener('click', function () {
                const id = this.getAttribute('data-id');
                const qtyInput = document.getElementById('qty-' + id);
                const qty = qtyInput ? parseInt(qtyInput.value) || 1 : 1;
                addToCart(id, qty);
                showToast(`Added ${qty} × ${getProductName(id)} to cart!`);
            });
        });

        document.querySelectorAll('[data-action="buy-now"]').forEach(btn => {
            btn.addEventListener('click', function () {
                const id = this.getAttribute('data-id');
                const qtyInput = document.getElementById('qty-' + id);
                const qty = qtyInput ? parseInt(qtyInput.value) || 1 : 1;
                addToCart(id, qty);
                openCartDrawer();
            });
        });
    }

    function getProductName(id) {
        const p = productsData.find(item => item.id === id);
        return p ? p.title : 'Item';
    }

    // Cart Management
    function addToCart(id, qty) {
        const existing = cart.find(item => item.id === id);
        if (existing) {
            existing.qty += qty;
        } else {
            cart.push({ id, qty });
        }
        updateCartUI();
    }

    function updateCartItemQty(id, newQty) {
        if (newQty <= 0) {
            cart = cart.filter(item => item.id !== id);
        } else {
            const item = cart.find(i => i.id === id);
            if (item) item.qty = newQty;
        }
        updateCartUI();
    }

    function updateCartUI() {
        const totalItemsCount = cart.reduce((sum, item) => sum + item.qty, 0);
        cartCountBadges.forEach(badge => {
            badge.textContent = totalItemsCount;
        });

        if (!cartItemsList) return;

        if (cart.length === 0) {
            cartItemsList.innerHTML = `
                <div class="cart-empty-state">
                    <div class="empty-icon">🛒</div>
                    <h4>Your Cart is Empty</h4>
                    <p style="font-size: 0.9rem; margin-top: 6px;">Explore our authentic Indian folk art educational kits and tools above!</p>
                </div>
            `;
            if (cartSubtotalEl) cartSubtotalEl.textContent = formatPrice(0, currentCurrency);
            if (cartShippingEl) cartShippingEl.textContent = formatPrice(0, currentCurrency);
            if (cartTotalEl) cartTotalEl.textContent = formatPrice(0, currentCurrency);
            return;
        }

        cartItemsList.innerHTML = '';
        let subtotal = 0;

        cart.forEach(item => {
            const prod = productsData.find(p => p.id === item.id);
            if (!prod) return;

            const unitPrice = currentCurrency === 'USD' ? prod.priceUSD : prod.priceINR;
            const lineTotal = unitPrice * item.qty;
            subtotal += lineTotal;

            const row = document.createElement('div');
            row.className = 'cart-item';
            row.innerHTML = `
                <img src="${prod.img}" alt="${prod.title}" class="cart-item-img">
                <div class="cart-item-details">
                    <div class="cart-item-title">${prod.title}</div>
                    <div class="cart-item-price">${formatPrice(unitPrice, currentCurrency)} each</div>
                    <div class="cart-item-actions">
                        <div class="qty-counter" style="transform: scale(0.85); transform-origin: left;">
                            <button type="button" class="qty-btn" onclick="window.storeUpdateQty('${item.id}', ${item.qty - 1})">−</button>
                            <input type="text" class="qty-value" value="${item.qty}" readonly>
                            <button type="button" class="qty-btn" onclick="window.storeUpdateQty('${item.id}', ${item.qty + 1})">+</button>
                        </div>
                        <button type="button" class="cart-item-remove" onclick="window.storeUpdateQty('${item.id}', 0)">Remove</button>
                    </div>
                </div>
                <div style="font-weight: 800; font-size: 0.96rem; color: #0f172a;">
                    ${formatPrice(lineTotal, currentCurrency)}
                </div>
            `;
            cartItemsList.appendChild(row);
        });

        // Calculations
        const isFreeShipping = (currentCurrency === 'INR' && subtotal >= 999) || (currentCurrency === 'USD' && subtotal >= 15);
        const shippingCost = subtotal === 0 ? 0 : (isFreeShipping ? 0 : (currentCurrency === 'USD' ? 3.99 : 80));
        const discountAmount = subtotal * (appliedDiscount / 100);
        const grandTotal = Math.max(0, subtotal - discountAmount + shippingCost);

        if (cartSubtotalEl) cartSubtotalEl.textContent = formatPrice(subtotal, currentCurrency);
        if (cartShippingEl) {
            cartShippingEl.innerHTML = shippingCost === 0 ? '<span style="color: #059669; font-weight: 800;">FREE</span>' : formatPrice(shippingCost, currentCurrency);
        }

        if (cartDiscountRow) {
            if (appliedDiscount > 0) {
                cartDiscountRow.style.display = 'flex';
                cartDiscountEl.textContent = `-${formatPrice(discountAmount, currentCurrency)} (${appliedCouponCode})`;
            } else {
                cartDiscountRow.style.display = 'none';
            }
        }

        if (cartTotalEl) cartTotalEl.textContent = formatPrice(grandTotal, currentCurrency);
    }

    // Expose qty updater for inline clicks
    window.storeUpdateQty = updateCartItemQty;

    // Open/Close Cart Drawer
    function openCartDrawer() {
        if (cartDrawer) {
            cartDrawer.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }

    function closeCartDrawer() {
        if (cartDrawer) {
            cartDrawer.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    cartToggleBtns.forEach(btn => btn.addEventListener('click', openCartDrawer));
    if (cartCloseBtn) cartCloseBtn.addEventListener('click', closeCartDrawer);
    if (cartDrawer) {
        cartDrawer.addEventListener('click', function (e) {
            if (e.target === cartDrawer) closeCartDrawer();
        });
    }

    // Coupon Code Handling
    if (promoBtn && promoInput) {
        promoBtn.addEventListener('click', function () {
            const code = promoInput.value.trim().toUpperCase();
            if (code === 'AVISHKAR20' || code === 'HERITAGE20') {
                appliedDiscount = 20;
                appliedCouponCode = code;
                showToast(`🎉 Coupon ${code} applied! 20% discount granted.`);
            } else if (code === 'CLASSROOM15' || code === 'TEACHER15') {
                appliedDiscount = 15;
                appliedCouponCode = code;
                showToast(`🎓 Educator coupon ${code} applied! 15% discount granted.`);
            } else {
                showToast(`❌ Invalid promo code. Try "CLASSROOM15" or "AVISHKAR20".`);
            }
            updateCartUI();
        });
    }

    // Currency Switcher
    if (currINRBtn && currUSDBtn) {
        currINRBtn.addEventListener('click', function () {
            currentCurrency = 'INR';
            currINRBtn.classList.add('active');
            currUSDBtn.classList.remove('active');
            renderProducts();
            updateCartUI();
            showToast('Currency switched to Indian Rupee (₹)');
        });

        currUSDBtn.addEventListener('click', function () {
            currentCurrency = 'USD';
            currUSDBtn.classList.add('active');
            currINRBtn.classList.remove('active');
            renderProducts();
            updateCartUI();
            showToast('Currency switched to US Dollar ($)');
        });
    }

    // Filter Pills
    filterPills.forEach(pill => {
        pill.addEventListener('click', function () {
            filterPills.forEach(p => p.classList.remove('active'));
            this.classList.add('active');
            currentCategory = this.getAttribute('data-category');
            renderProducts();
        });
    });

    // Search Input
    if (searchInput) {
        searchInput.addEventListener('input', function () {
            searchQuery = this.value.trim();
            renderProducts();
        });
    }

    // Checkout Modal Handlers
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function () {
            if (cart.length === 0) {
                showToast('Your cart is empty! Please add educational kits first.');
                return;
            }
            closeCartDrawer();
            if (checkoutModal) {
                checkoutModal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    }

    // Checkout Form Submission
    const checkoutForm = document.getElementById('checkout-form');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const name = document.getElementById('cust-name')?.value || 'Student/Educator';
            const email = document.getElementById('cust-email')?.value || '';
            const orderId = 'FC2C-' + Math.floor(100000 + Math.random() * 900000);

            if (checkoutModal) checkoutModal.classList.remove('active');

            if (orderSuccessModal) {
                const orderIdEl = document.getElementById('success-order-id');
                const orderEmailEl = document.getElementById('success-order-email');
                if (orderIdEl) orderIdEl.textContent = orderId;
                if (orderEmailEl) orderEmailEl.textContent = email;
                orderSuccessModal.classList.add('active');
            }

            // Clear Cart
            cart = [];
            appliedDiscount = 0;
            updateCartUI();
        });
    }

    // Institutional School Quote Modal
    const requestQuoteBtn = document.getElementById('request-quote-btn');
    if (requestQuoteBtn && schoolModal) {
        requestQuoteBtn.addEventListener('click', function () {
            schoolModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }

    const schoolQuoteForm = document.getElementById('school-quote-form');
    if (schoolQuoteForm) {
        schoolQuoteForm.addEventListener('submit', function (e) {
            e.preventDefault();
            if (schoolModal) schoolModal.classList.remove('active');
            document.body.style.overflow = '';
            showToast('🏛️ Institutional inquiry received! Our academic coordinator will contact you within 24 hours.');
        });
    }

    // Close Modals
    document.querySelectorAll('.store-modal-close').forEach(btn => {
        btn.addEventListener('click', function () {
            const modal = this.closest('.store-modal-backdrop');
            if (modal) modal.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    document.querySelectorAll('.store-modal-backdrop').forEach(modal => {
        modal.addEventListener('click', function (e) {
            if (e.target === modal) {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });

    // FAQ Accordion
    document.querySelectorAll('.faq-question').forEach(q => {
        q.addEventListener('click', function () {
            const item = this.parentElement;
            const wasActive = item.classList.contains('active');
            document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
            if (!wasActive) item.classList.add('active');
        });
    });

    // Toast Notification Helper
    function showToast(message) {
        if (!toast) return;
        toast.textContent = message;
        toast.classList.add('show');
        clearTimeout(toast._timer);
        toast._timer = setTimeout(() => {
            toast.classList.remove('show');
        }, 3200);
    }

    // Initial Render
    renderProducts();
    updateCartUI();
});
