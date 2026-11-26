// ========================================================
// From Canvas To Classroom - Artist & Marketplace JS
// ========================================================

document.addEventListener('DOMContentLoaded', function () {
    // ----------------------------------------------------
    // 1. Tab Switching Functionality (6 Tabs)
    // ----------------------------------------------------
    const tabButtons = document.querySelectorAll('.artist-tab-btn');
    const tabPanes = document.querySelectorAll('.artist-tab-pane');

    function switchArtistTab(targetTabId, updateHash = true) {
        if (!targetTabId) return;

        // Clean target ID
        const cleanId = targetTabId.replace('#', '');
        const targetPane = document.getElementById(cleanId);
        const targetBtn = document.querySelector(`.artist-tab-btn[data-tab="${cleanId}"]`);

        if (!targetPane) return;

        // Update Tab Buttons
        tabButtons.forEach(btn => btn.classList.remove('active'));
        if (targetBtn) targetBtn.classList.add('active');

        // Update Tab Panes
        tabPanes.forEach(pane => pane.classList.remove('active'));
        targetPane.classList.add('active');

        // Update URL hash without jumping
        if (updateHash && history.pushState) {
            history.pushState(null, null, `#${cleanId}`);
        }

        // Smooth scroll to tabs bar
        const tabsBar = document.querySelector('.artist-nav-tabs-wrapper');
        if (tabsBar && window.scrollY > 250) {
            tabsBar.scrollIntoView({ behavior: 'smooth' });
        }
    }

    // Attach click listener to tab buttons
    tabButtons.forEach(btn => {
        btn.addEventListener('click', function () {
            const tabId = this.getAttribute('data-tab');
            switchArtistTab(tabId);
        });
    });

    // Handle hash on page load
    if (window.location.hash) {
        const hashTab = window.location.hash.substring(1);
        if (document.getElementById(hashTab)) {
            switchArtistTab(hashTab, false);
        }
    }

    // Direct tab switch links (e.g. from banner buttons)
    document.querySelectorAll('[data-switch-tab]').forEach(el => {
        el.addEventListener('click', function (e) {
            e.preventDefault();
            const target = this.getAttribute('data-switch-tab');
            switchArtistTab(target);
        });
    });

    // ----------------------------------------------------
    // 2. Explore Paintings - Search & Filter Engine
    // ----------------------------------------------------
    const searchInput = document.getElementById('explore-search');
    const artFormFilter = document.getElementById('filter-artform');
    const stateFilter = document.getElementById('filter-state');
    const priceFilter = document.getElementById('filter-price');
    const sortFilter = document.getElementById('filter-sort');
    const exploreGrid = document.getElementById('explore-gallery-grid');
    const resultsCount = document.getElementById('explore-results-count');

    function filterAndSortPaintings() {
        if (!exploreGrid) return;
        const cards = Array.from(exploreGrid.querySelectorAll('.explore-card'));
        const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
        const selectedForm = artFormFilter ? artFormFilter.value.toLowerCase() : '';
        const selectedState = stateFilter ? stateFilter.value.toLowerCase() : '';
        const selectedPrice = priceFilter ? priceFilter.value : '';
        const selectedSort = sortFilter ? sortFilter.value : 'featured';

        let visibleCount = 0;

        cards.forEach(card => {
            const title = (card.getAttribute('data-title') || '').toLowerCase();
            const artist = (card.getAttribute('data-artist') || '').toLowerCase();
            const form = (card.getAttribute('data-form') || '').toLowerCase();
            const state = (card.getAttribute('data-state') || '').toLowerCase();
            const price = parseInt(card.getAttribute('data-price') || '0', 10);

            // Text search match
            const matchesQuery = !query || title.includes(query) || artist.includes(query) || form.includes(query) || state.includes(query);

            // Art form match
            const matchesForm = !selectedForm || form === selectedForm;

            // State match
            const matchesState = !selectedState || state === selectedState;

            // Price match
            let matchesPrice = true;
            if (selectedPrice === 'under-3000') matchesPrice = price < 3000;
            else if (selectedPrice === '3000-5000') matchesPrice = price >= 3000 && price <= 5000;
            else if (selectedPrice === '5000-8000') matchesPrice = price > 5000 && price <= 8000;
            else if (selectedPrice === 'above-8000') matchesPrice = price > 8000;

            if (matchesQuery && matchesForm && matchesState && matchesPrice) {
                card.style.display = 'flex';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });

        // Sorting
        const visibleCards = cards.filter(c => c.style.display !== 'none');
        if (selectedSort === 'price-low') {
            visibleCards.sort((a, b) => parseInt(a.getAttribute('data-price') || '0') - parseInt(b.getAttribute('data-price') || '0'));
        } else if (selectedSort === 'price-high') {
            visibleCards.sort((a, b) => parseInt(b.getAttribute('data-price') || '0') - parseInt(a.getAttribute('data-price') || '0'));
        } else if (selectedSort === 'title') {
            visibleCards.sort((a, b) => (a.getAttribute('data-title') || '').localeCompare(b.getAttribute('data-title') || ''));
        }

        // Re-append in sorted order
        visibleCards.forEach(c => exploreGrid.appendChild(c));

        if (resultsCount) {
            resultsCount.textContent = `Showing ${visibleCount} of ${cards.length} artworks`;
        }
    }

    if (searchInput) searchInput.addEventListener('input', filterAndSortPaintings);
    if (artFormFilter) artFormFilter.addEventListener('change', filterAndSortPaintings);
    if (stateFilter) stateFilter.addEventListener('change', filterAndSortPaintings);
    if (priceFilter) priceFilter.addEventListener('change', filterAndSortPaintings);
    if (sortFilter) sortFilter.addEventListener('change', filterAndSortPaintings);

    // ----------------------------------------------------
    // 3. Buy Enquiry Action (Pre-fills Tab 5 Form)
    // ----------------------------------------------------
    document.querySelectorAll('.btn-buy-enquiry, .btn-prefill-buy').forEach(btn => {
        btn.addEventListener('click', function () {
            const title = this.getAttribute('data-painting-title') || 'Authentic Folk Painting';
            const price = this.getAttribute('data-painting-price') || '4500';
            const form = this.getAttribute('data-painting-form') || 'Manjusha';

            // Switch to Buy Artwork tab
            switchArtistTab('buy');

            // Pre-fill inputs in Buy Form
            const selectEl = document.getElementById('order-artwork-select');
            const customTitleEl = document.getElementById('order-artwork-title');
            const priceNoticeEl = document.getElementById('selected-artwork-notice');

            if (selectEl) {
                // Check if option exists, else set or create
                let matched = false;
                for (let i = 0; i < selectEl.options.length; i++) {
                    if (selectEl.options[i].text.includes(title)) {
                        selectEl.selectedIndex = i;
                        matched = true;
                        break;
                    }
                }
                if (!matched) {
                    const opt = new Option(`${title} - ₹${price}`, title);
                    selectEl.add(opt, 0);
                    selectEl.selectedIndex = 0;
                }
            }

            if (customTitleEl) customTitleEl.value = title;

            if (priceNoticeEl) {
                priceNoticeEl.innerHTML = `🎨 Inquiring about: <strong>${title}</strong> (${form} Art) • <strong>₹${price}</strong>`;
                priceNoticeEl.style.display = 'block';
            }

            showArtistToast(`Selected "${title}". Complete your enquiry below!`);
        });
    });

    // ----------------------------------------------------
    // 4. Quick View / Artwork Details Modal
    // ----------------------------------------------------
    const detailsModal = document.getElementById('artwork-details-modal');
    const detailsModalClose = document.getElementById('artwork-modal-close');

    function openArtworkModal(data) {
        if (!detailsModal) return;

        document.getElementById('modal-art-img').src = data.img || '';
        document.getElementById('modal-art-title').textContent = data.title || 'Traditional Folk Artwork';
        document.getElementById('modal-art-artist').textContent = `By ${data.artist || 'Master Artisan'}`;
        document.getElementById('modal-art-form').textContent = data.form || 'Traditional Art';
        document.getElementById('modal-art-state').textContent = data.state || 'India';
        document.getElementById('modal-art-price').textContent = `₹ ${data.price || '0'}`;
        document.getElementById('modal-art-desc').textContent = data.desc || 'Handmade using ancient tribal techniques and natural organic pigments.';

        // Wire buy button in modal
        const modalBuyBtn = document.getElementById('modal-art-buy-btn');
        if (modalBuyBtn) {
            modalBuyBtn.onclick = function () {
                closeArtworkModal();
                switchArtistTab('buy');
                const priceNoticeEl = document.getElementById('selected-artwork-notice');
                if (priceNoticeEl) {
                    priceNoticeEl.innerHTML = `🎨 Inquiring about: <strong>${data.title}</strong> • <strong>₹${data.price}</strong>`;
                    priceNoticeEl.style.display = 'block';
                }
            };
        }

        detailsModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeArtworkModal() {
        if (!detailsModal) return;
        detailsModal.classList.remove('active');
        document.body.style.overflow = '';
    }

    if (detailsModalClose) {
        detailsModalClose.addEventListener('click', closeArtworkModal);
    }

    if (detailsModal) {
        detailsModal.addEventListener('click', function (e) {
            if (e.target === detailsModal) closeArtworkModal();
        });
    }

    // Attach quick view to cards
    document.querySelectorAll('.quick-view-btn, .explore-card-img-wrap').forEach(el => {
        el.addEventListener('click', function (e) {
            e.stopPropagation();
            const card = this.closest('.explore-card') || this.closest('.art-product-card');
            if (!card) return;

            const imgEl = card.querySelector('img');
            const data = {
                title: card.getAttribute('data-title') || card.querySelector('h4, .explore-card-title, .art-product-title')?.textContent || 'Artwork',
                artist: card.getAttribute('data-artist') || 'Master Artisan',
                form: card.getAttribute('data-form') || 'Folk Art',
                state: card.getAttribute('data-state') || 'India',
                price: card.getAttribute('data-price') || '4,500',
                desc: card.getAttribute('data-desc') || 'Created with mineral pigments, bamboo twigs, and organic natural gum on handmade cotton-silk cloth.',
                img: imgEl ? imgEl.src : ''
            };
            openArtworkModal(data);
        });
    });

    // ----------------------------------------------------
    // 5. Contact Artist Direct Modal
    // ----------------------------------------------------
    const contactArtistModal = document.getElementById('contact-artist-modal');
    const contactArtistClose = document.getElementById('contact-artist-close');

    function openContactArtistModal(artistName, specialization, state) {
        if (!contactArtistModal) return;
        document.getElementById('contact-modal-artist-name').textContent = artistName;
        document.getElementById('contact-modal-art-spec').textContent = `${specialization} • ${state}`;
        document.getElementById('contact-artist-name-input').value = artistName;

        contactArtistModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeContactArtistModal() {
        if (!contactArtistModal) return;
        contactArtistModal.classList.remove('active');
        document.body.style.overflow = '';
    }

    if (contactArtistClose) {
        contactArtistClose.addEventListener('click', closeContactArtistModal);
    }

    if (contactArtistModal) {
        contactArtistModal.addEventListener('click', function (e) {
            if (e.target === contactArtistModal) closeContactArtistModal();
        });
    }

    document.querySelectorAll('.btn-contact-artist').forEach(btn => {
        btn.addEventListener('click', function () {
            const card = this.closest('.artist-full-profile-card') || this.closest('.artist-featured-card');
            const name = this.getAttribute('data-artist-name') || card?.querySelector('h3')?.textContent || 'Traditional Artist';
            const spec = this.getAttribute('data-artist-spec') || card?.querySelector('.artist-spec-chip, .artist-spec-badge')?.textContent || 'Master Folk Artisan';
            const state = this.getAttribute('data-artist-state') || 'India';
            openContactArtistModal(name, spec, state);
        });
    });

    const contactArtistForm = document.getElementById('contact-artist-form');
    if (contactArtistForm) {
        contactArtistForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const artistName = document.getElementById('contact-modal-artist-name').textContent;
            closeContactArtistModal();
            showArtistToast(`✅ Message sent to ${artistName}! The artist will reply via WhatsApp/SMS.`);
            this.reset();
        });
    }

    // ----------------------------------------------------
    // 6. Form Submissions (Sell Art & Buy Artwork)
    // ----------------------------------------------------
    // Artist Registration / Sell Art Form (fallback mock when API client is not present)
    const artistRegisterForm = document.getElementById('artist-register-form');
    if (artistRegisterForm && typeof apiPost === 'undefined') {
        artistRegisterForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const name = document.getElementById('reg-artist-name')?.value || 'Artist';
            showArtistToast(`🎉 Welcome ${name}! Your artist registration is under verification. Check Dashboard!`);
            setTimeout(() => {
                switchArtistTab('dashboard');
            }, 1200);
        });
    }

    // Sample Artist Artwork Upload Form (Tab 5)
    const sampleUploadForm = document.getElementById('sample-upload-form');
    if (sampleUploadForm) {
        sampleUploadForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const title = document.getElementById('upload-painting-title')?.value || 'New Painting';
            const form = document.getElementById('upload-art-form')?.value || 'Manjusha';
            const price = document.getElementById('upload-painting-price')?.value || '0';

            showArtistToast(`🌟 Artwork "${title}" (${form}) submitted successfully for verification!`);
            this.reset();

            // Simulate adding to Dashboard count
            const dashPaintings = document.getElementById('dash-stat-paintings');
            if (dashPaintings) {
                let count = parseInt(dashPaintings.textContent || '14', 10);
                dashPaintings.textContent = count + 1;
            }
        });
    }

    // Buy Artwork Order & Enquiry Form (Tab 5)
    const buyOrderForm = document.getElementById('buy-order-form');
    if (buyOrderForm) {
        buyOrderForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const buyerName = document.getElementById('buyer-name')?.value || 'Art Patron';
            const refId = 'ORD-' + Math.floor(100000 + Math.random() * 900000);

            showArtistToast(`🛒 Thank you ${buyerName}! Your order enquiry (${refId}) has been received. Our artisan coordinator will contact you.`);
            this.reset();
            const priceNoticeEl = document.getElementById('selected-artwork-notice');
            if (priceNoticeEl) priceNoticeEl.style.display = 'none';
        });
    }

    // ----------------------------------------------------
    // 7. Artist Dashboard Interactions
    // ----------------------------------------------------
    // Toggle availability on dashboard artworks
    document.querySelectorAll('.dash-toggle-avail').forEach(btn => {
        btn.addEventListener('click', function () {
            const row = this.closest('tr');
            const pill = row.querySelector('.dash-status-pill');
            if (pill) {
                if (pill.classList.contains('available')) {
                    pill.classList.remove('available');
                    pill.classList.add('sold');
                    pill.textContent = 'Sold Out';
                    this.textContent = 'Mark Available';
                    showArtistToast('Artwork status changed to Sold Out');
                } else {
                    pill.classList.remove('sold');
                    pill.classList.add('available');
                    pill.textContent = 'Available';
                    this.textContent = 'Mark Sold';
                    showArtistToast('Artwork status changed to Available');
                }
            }
        });
    });

    // Dashboard Edit Info demo
    document.querySelectorAll('.dash-edit-btn').forEach(btn => {
        btn.addEventListener('click', function () {
            const row = this.closest('tr');
            const title = row.querySelector('.dash-title')?.textContent || 'Artwork';
            showArtistToast(`✏️ Editing "${title}". Changes auto-sync to Marketplace.`);
        });
    });

    // ----------------------------------------------------
    // 8. Toast Helper Notification
    // ----------------------------------------------------
    function showArtistToast(message) {
        let toast = document.getElementById('artist-toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'artist-toast';
            toast.style.cssText = `
                position: fixed;
                bottom: 25px;
                right: 25px;
                background: linear-gradient(135deg, #2d3748, #1a202c);
                color: #ffffff;
                padding: 14px 24px;
                border-radius: 16px;
                box-shadow: 0 15px 35px rgba(0,0,0,0.3);
                border: 1.5px solid #e53e3e;
                font-size: 0.95rem;
                font-weight: 600;
                z-index: 10005;
                transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                transform: translateY(100px);
                opacity: 0;
                max-width: 420px;
                line-height: 1.4;
            `;
            document.body.appendChild(toast);
        }

        toast.textContent = message;
        toast.style.transform = 'translateY(0)';
        toast.style.opacity = '1';

        clearTimeout(toast._timeout);
        toast._timeout = setTimeout(() => {
            toast.style.transform = 'translateY(100px)';
            toast.style.opacity = '0';
        }, 4000);
    }
});
