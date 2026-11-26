/**
 * From Canvas To Classroom - SDG Alignment & Government Initiatives
 * Script: js/sdg-initiatives.js
 * Functionality: Search & Filtering, Resource Finder, Metric Animations, and Interactive Booklet Modal
 */

document.addEventListener('DOMContentLoaded', function () {
    // 1. Quick Navigation Smooth Scrolling & Active State
    const navPills = document.querySelectorAll('.sdg-nav-pill');
    const sections = document.querySelectorAll('.sdg-section');

    function updateActiveNavPill() {
        let scrollPos = window.scrollY + 120;
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');
            if (scrollPos >= top && scrollPos < top + height) {
                navPills.forEach(pill => {
                    pill.classList.remove('active');
                    if (pill.getAttribute('href') === '#' + id) {
                        pill.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', updateActiveNavPill);

    // 2. Section 3: Government Schemes Search & Filter
    const schemeSearchInput = document.getElementById('scheme-search-input');
    const schemeFilterBtns = document.querySelectorAll('.scheme-filter-btn');
    const schemeCards = document.querySelectorAll('.scheme-card');

    let currentSchemeCategory = 'all';

    function filterSchemes() {
        const query = schemeSearchInput ? schemeSearchInput.value.toLowerCase().trim() : '';

        schemeCards.forEach(card => {
            const category = card.getAttribute('data-category') || '';
            const title = card.querySelector('.scheme-title') ? card.querySelector('.scheme-title').innerText.toLowerCase() : '';
            const org = card.querySelector('.scheme-org-tag') ? card.querySelector('.scheme-org-tag').innerText.toLowerCase() : '';
            const body = card.querySelector('.scheme-card-body') ? card.querySelector('.scheme-card-body').innerText.toLowerCase() : '';

            const matchesCategory = (currentSchemeCategory === 'all' || category === currentSchemeCategory);
            const matchesQuery = query === '' || title.includes(query) || org.includes(query) || body.includes(query);

            if (matchesCategory && matchesQuery) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });
    }

    if (schemeSearchInput) {
        schemeSearchInput.addEventListener('input', filterSchemes);
    }

    schemeFilterBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            schemeFilterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentSchemeCategory = this.getAttribute('data-category') || 'all';
            filterSchemes();
        });
    });

    // 3. Section 5: Artist Resource Finder ("Find Support for Your Art")
    const verifiedResourcesData = [
        {
            title: "Pehchan Artisan Identity Card & Registration",
            org: "Development Commissioner (Handicrafts), Ministry of Textiles",
            category: "registration",
            states: ["all", "maharashtra", "bihar", "madhya-pradesh", "gujarat", "odisha", "rajasthan", "west-bengal", "telangana", "andhra-pradesh", "karnataka", "tamil-nadu", "kerala", "jharkhand", "himachal-pradesh", "sikkim"],
            artForms: ["all", "warli", "gond", "madhubani", "pithora", "pattachitra", "bhil", "pichwai", "phad", "saura", "manjusha", "cheriyal", "kalamkari", "tanjore", "chittara", "kalighat", "thangka", "paitkar", "kerala-murals", "kangra", "mysore"],
            description: "Aadhaar-linked nationwide digital artisan identity card enabling access to government healthcare schemes, subsidised loans, toolkits, and free exhibition stalls.",
            link: "https://indian.handicrafts.gov.in/",
            statusTag: "Official Government Portal"
        },
        {
            title: "TRIFED Artisan Empanelment & Procurement",
            org: "TRIFED, Ministry of Tribal Affairs",
            category: "marketing",
            states: ["all", "maharashtra", "madhya-pradesh", "gujarat", "odisha", "rajasthan", "jharkhand", "telangana", "andhra-pradesh"],
            artForms: ["all", "warli", "gond", "pithora", "bhil", "saura", "paitkar"],
            description: "Direct empanelment for certified tribal artisans across India. Provides zero-middleman fair-price procurement and nationwide distribution via Tribes India outlets and online portal.",
            link: "https://trifed.tribal.gov.in/",
            statusTag: "Tribal Welfare Agency"
        },
        {
            title: "National Handicrafts Development Programme (NHDP)",
            org: "Ministry of Textiles, Govt. of India",
            category: "training",
            states: ["all", "bihar", "odisha", "rajasthan", "west-bengal", "karnataka", "tamil-nadu", "gujarat", "maharashtra"],
            artForms: ["all", "madhubani", "pattachitra", "pichwai", "phad", "cheriyal", "kalamkari", "tanjore", "chittara", "kalighat", "manjusha", "mysore"],
            description: "Comprehensive skill development workshops, master-craftsperson design clinics, and technology upgradation for traditional folk clusters and craft cooperatives.",
            link: "https://indian.handicrafts.gov.in/",
            statusTag: "Capacity Building"
        },
        {
            title: "Padma Awards Annual Nomination Portal",
            org: "Ministry of Home Affairs, Govt. of India",
            category: "awards",
            states: ["all", "maharashtra", "bihar", "madhya-pradesh", "gujarat", "odisha", "rajasthan", "west-bengal", "telangana", "andhra-pradesh", "karnataka", "tamil-nadu", "kerala", "jharkhand", "himachal-pradesh", "sikkim"],
            artForms: ["all", "warli", "gond", "madhubani", "pithora", "pattachitra", "bhil", "pichwai", "phad", "saura", "manjusha", "cheriyal", "kalamkari", "tanjore", "chittara", "kalighat", "thangka", "paitkar", "kerala-murals", "kangra", "mysore"],
            description: "Direct public nomination mechanism for recognizing grassroot tribal elders and folk masters preserving ancient lineages through the Padma Shri, Padma Bhushan, and Padma Vibhushan decorations.",
            link: "https://www.padmaawards.gov.in/",
            statusTag: "Highest Civilian Honours"
        },
        {
            title: "Indian Culture Portal — Living Heritage Repository",
            org: "Ministry of Culture, Govt. of India (NVLI)",
            category: "cultural-resources",
            states: ["all", "maharashtra", "bihar", "madhya-pradesh", "gujarat", "odisha", "rajasthan", "west-bengal", "telangana", "andhra-pradesh", "karnataka", "tamil-nadu", "kerala", "jharkhand", "himachal-pradesh", "sikkim"],
            artForms: ["all", "warli", "gond", "madhubani", "pithora", "pattachitra", "bhil", "pichwai", "phad", "saura", "manjusha", "cheriyal", "kalamkari", "tanjore", "chittara", "kalighat", "thangka", "paitkar", "kerala-murals", "kangra", "mysore"],
            description: "National digital archives featuring high-resolution digitized masterworks, oral histories, audio folklore recordings, and intangible cultural heritage dossiers for researchers and artisans.",
            link: "https://www.indianculture.gov.in/",
            statusTag: "Digital Heritage Portal"
        },
        {
            title: "Aadi Mahotsav & National Tribal Craft Expos",
            org: "TRIFED / Ministry of Tribal Affairs",
            category: "marketing",
            states: ["all", "madhya-pradesh", "maharashtra", "gujarat", "odisha", "jharkhand"],
            artForms: ["all", "gond", "warli", "bhil", "pithora", "saura"],
            description: "Premier annual festival platforms in major metropolitan centers providing free stall infrastructure, travel support, and B2B buyer connects for tribal craftspeople.",
            link: "https://trifed.tribal.gov.in/",
            statusTag: "Market Access Platform"
        },
        {
            title: "Museums of India Digital Collection Access",
            org: "Ministry of Culture, Govt. of India",
            category: "cultural-resources",
            states: ["all", "maharashtra", "bihar", "odisha", "rajasthan", "west-bengal", "karnataka", "tamil-nadu", "delhi"],
            artForms: ["all", "pattachitra", "kalighat", "tanjore", "kerala-murals", "thangka", "madhubani", "pichwai", "mysore", "kangra"],
            description: "Access to 3D scanned artefacts, classical scrolls, and traditional iconography preserved across the National Museum New Delhi, Indian Museum Kolkata, and NGMA.",
            link: "https://museumsofindia.gov.in/",
            statusTag: "National Museum Database"
        },
        {
            title: "Guru-Shishya Parampara Apprenticeship Scheme",
            org: "Zonal Cultural Centres (Ministry of Culture)",
            category: "training",
            states: ["all", "maharashtra", "bihar", "madhya-pradesh", "odisha", "rajasthan", "west-bengal", "kerala", "tamil-nadu"],
            artForms: ["all", "warli", "madhubani", "pattachitra", "phad", "cheriyal", "kerala-murals", "tanjore"],
            description: "Monthly stipend support for recognized master craft gurus and their apprentices to ensure ancestral oral and technical traditions are handed down directly to the next generation.",
            link: "https://culture.gov.in/",
            statusTag: "Heritage Preservation"
        },
        {
            title: "Dilli Haat & Shilpgram Craft Bazaars Empanelment",
            org: "DC (Handicrafts) / State Tourism Guilds",
            category: "marketing",
            states: ["all", "bihar", "rajasthan", "odisha", "west-bengal", "gujarat", "maharashtra", "karnataka", "madhya-pradesh"],
            artForms: ["all", "madhubani", "pichwai", "phad", "pattachitra", "warli", "gond", "chittara", "kalighat"],
            description: "Rotational stall allocation at India's prominent permanent craft bazaars (Dilli Haat INA, Surajkund, Shilpgram Udaipur) for direct retail sales without commission.",
            link: "https://indian.handicrafts.gov.in/",
            statusTag: "Direct Retail Access"
        },
        {
            title: "Shilp Guru & National Awards for Master Craftspersons",
            org: "Ministry of Textiles, Govt. of India",
            category: "awards",
            states: ["all", "maharashtra", "bihar", "madhya-pradesh", "gujarat", "odisha", "rajasthan", "west-bengal", "karnataka", "tamil-nadu", "kerala"],
            artForms: ["all", "warli", "gond", "madhubani", "pattachitra", "pichwai", "phad", "kalamkari", "tanjore", "mysore"],
            description: "Prestigious national honour conferred by the President of India to legendary craftspersons with significant contributions to training, innovation, and heritage preservation.",
            link: "https://indian.handicrafts.gov.in/",
            statusTag: "Textile & Craft Laurels"
        }
    ];

    const stateFilter = document.getElementById('finder-state-filter');
    const artFormFilter = document.getElementById('finder-artform-filter');
    const supportFilter = document.getElementById('finder-support-filter');
    const resetFinderBtn = document.getElementById('finder-reset-btn');
    const resultsContainer = document.getElementById('finder-results-container');
    const countDisplay = document.getElementById('finder-count-display');

    function filterArtistResources() {
        if (!resultsContainer) return;

        const selectedState = stateFilter ? stateFilter.value : 'all';
        const selectedArtForm = artFormFilter ? artFormFilter.value : 'all';
        const selectedSupport = supportFilter ? supportFilter.value : 'all';

        const matches = verifiedResourcesData.filter(res => {
            const stateMatch = (selectedState === 'all' || res.states.includes(selectedState));
            const artMatch = (selectedArtForm === 'all' || res.artForms.includes(selectedArtForm));
            const supportMatch = (selectedSupport === 'all' || res.category === selectedSupport);
            return stateMatch && artMatch && supportMatch;
        });

        // Update count
        if (countDisplay) {
            countDisplay.innerText = `Showing ${matches.length} verified ${matches.length === 1 ? 'resource' : 'resources'}`;
        }

        // Render cards or fallback message
        if (matches.length === 0) {
            resultsContainer.innerHTML = `
                <div class="finder-empty-state">
                    <div class="finder-empty-icon">🔍</div>
                    <h4>No verified resource available for these selections.</h4>
                    <p>There are currently no officially indexed schemes matching the exact combination of State, Art Form, and Support Category chosen above.</p>
                    <p style="font-size: 0.85rem; color: #475569;">Recommendation: Reset filters to "All States" or "All Support Types" to view nationwide nodal initiatives like the Indian Handicrafts Portal or TRIFED.</p>
                </div>
            `;
        } else {
            let html = '';
            matches.forEach(res => {
                const categoryNames = {
                    'registration': 'Registration & ID',
                    'marketing': 'Marketing & Sales',
                    'training': 'Skill & Training',
                    'awards': 'National Awards',
                    'cultural-resources': 'Cultural Archives'
                };
                const catLabel = categoryNames[res.category] || 'Support';

                html += `
                    <div class="finder-result-card">
                        <div class="result-card-top">
                            <h4 class="result-title">${res.title}</h4>
                            <span class="result-category-badge">${catLabel}</span>
                        </div>
                        <div class="result-tags-row">
                            <span class="result-tag">🏛️ ${res.org}</span>
                            <span class="result-tag">✓ ${res.statusTag}</span>
                        </div>
                        <p class="result-desc">${res.description}</p>
                        <a href="${res.link}" target="_blank" rel="noopener noreferrer" class="result-action-link">
                            Visit Official Website ↗
                        </a>
                    </div>
                `;
            });
            resultsContainer.innerHTML = html;
        }
    }

    if (stateFilter) stateFilter.addEventListener('change', filterArtistResources);
    if (artFormFilter) artFormFilter.addEventListener('change', filterArtistResources);
    if (supportFilter) supportFilter.addEventListener('change', filterArtistResources);

    if (resetFinderBtn) {
        resetFinderBtn.addEventListener('click', function () {
            if (stateFilter) stateFilter.value = 'all';
            if (artFormFilter) artFormFilter.value = 'all';
            if (supportFilter) supportFilter.value = 'all';
            filterArtistResources();
        });
    }

    // Initial render
    filterArtistResources();

    // 4. Section 6: Animated Dashboard Visualizations
    const chartBars = document.querySelectorAll('.bar-fill, .region-fill');
    if ('IntersectionObserver' in window && chartBars.length > 0) {
        const chartObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const targetWidth = el.getAttribute('data-width');
                    if (targetWidth) {
                        el.style.width = targetWidth;
                    }
                    observer.unobserve(el);
                }
            });
        }, { threshold: 0.2 });

        chartBars.forEach(bar => {
            chartObserver.observe(bar);
        });
    } else {
        // Fallback
        chartBars.forEach(bar => {
            const targetWidth = bar.getAttribute('data-width');
            if (targetWidth) bar.style.width = targetWidth;
        });
    }

    // 5. The Storymakers Booklet Modal
    const openModalBtn = document.getElementById('open-storymakers-modal');
    const modalOverlay = document.getElementById('storymakers-modal');
    const closeModalBtn = document.getElementById('close-storymakers-modal');

    if (openModalBtn && modalOverlay) {
        openModalBtn.addEventListener('click', function () {
            modalOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }

    function closeModal() {
        if (modalOverlay) {
            modalOverlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
    if (modalOverlay) {
        modalOverlay.addEventListener('click', function (e) {
            if (e.target === modalOverlay) closeModal();
        });
    }
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closeModal();
    });
});
