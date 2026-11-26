// Animation Hub Functionality
document.addEventListener('DOMContentLoaded', function () {
    // Elements
    const videoModal = document.getElementById('video-modal');
    const modalVideo = document.getElementById('modal-video-player');
    const modalTitle = document.getElementById('modal-video-title');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const playInFeaturedBtn = document.getElementById('play-in-featured-btn');
    const featuredContainer = document.querySelector('.featured-player .video-container');
    const modalLangBar = document.getElementById('modal-lang-bar');
    const modalLangButtons = document.getElementById('modal-lang-buttons');

    // Language Modal Elements
    const languageModal = document.getElementById('language-modal');
    const langModalCloseBtn = document.getElementById('lang-modal-close-btn');
    const langModalSubtitle = document.getElementById('lang-modal-subtitle');
    const langChoiceCards = document.querySelectorAll('#language-modal .lang-choice-card');

    // State Tracking
    let currentCardData = null;
    let currentActiveVideo = 'animations/warli/warli hindi .mp4';
    let currentActiveTitle = 'Warli Art';
    let currentActiveDesc = 'Simple geometric figures - Maharashtra';
    let currentActiveLang = 'hi';

    const langNames = {
        en: 'English',
        hi: 'हिंदी (Hindi)',
        mr: 'मराठी (Marathi)'
    };

    // Function to safely play HTML5 video
    function playVideoElement(videoEl) {
        if (!videoEl) return;
        const playPromise = videoEl.play();
        if (playPromise !== undefined) {
            playPromise.catch(function (error) {
                console.log('Autoplay muted fallback triggered:', error);
                videoEl.muted = true;
                videoEl.play().catch(e => console.log('Playback error:', e));
            });
        }
    }

    // ============================================
    // Language Selection Modal Functions
    // ============================================
    function openLanguageModal(cardData) {
        if (!languageModal) return;
        currentCardData = cardData;

        if (langModalSubtitle) {
            langModalSubtitle.textContent = `Choose narration language for ${cardData.title}`;
        }

        // Show/hide language options based on available videos in cardData
        if (langChoiceCards && cardData.videos) {
            langChoiceCards.forEach(btn => {
                const lang = btn.getAttribute('data-lang');
                if (cardData.videos[lang]) {
                    btn.style.display = 'flex';
                } else {
                    btn.style.display = 'none';
                }
            });
        }

        languageModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeLanguageModal() {
        if (!languageModal) return;
        languageModal.classList.remove('active');
        if (!videoModal || !videoModal.classList.contains('active')) {
            document.body.style.overflow = '';
        }
    }

    if (langModalCloseBtn) {
        langModalCloseBtn.addEventListener('click', closeLanguageModal);
    }

    if (languageModal) {
        languageModal.addEventListener('click', function (e) {
            if (e.target === languageModal) {
                closeLanguageModal();
            }
        });
    }

    // Handle language selection click
    langChoiceCards.forEach(btn => {
        btn.addEventListener('click', function () {
            const selectedLang = this.getAttribute('data-lang');
            if (currentCardData && currentCardData.videos && currentCardData.videos[selectedLang]) {
                const videoSrc = currentCardData.videos[selectedLang];
                const langLabel = langNames[selectedLang] || selectedLang.toUpperCase();
                closeLanguageModal();
                openVideoModal(
                    videoSrc,
                    `${currentCardData.title} (${langLabel})`,
                    currentCardData.desc,
                    selectedLang,
                    currentCardData.videos
                );
            } else {
                showNotification(`🎬 This language video is coming soon!`);
            }
        });
    });

    // ============================================
    // Video Player Modal Functions
    // ============================================
    function openVideoModal(videoSrc, title, desc, activeLang, availableVideos) {
        if (!videoModal || !modalVideo) return;

        currentActiveVideo = videoSrc;
        if (title) currentActiveTitle = title;
        if (desc) currentActiveDesc = desc;
        if (activeLang) currentActiveLang = activeLang;

        if (title && modalTitle) {
            modalTitle.textContent = '🎬 ' + title;
        }

        // Setup In-Player Language Switcher Bar if multiple videos exist
        if (modalLangBar && modalLangButtons) {
            const hasMultipleLangs = availableVideos && Object.keys(availableVideos).length > 1;
            if (hasMultipleLangs) {
                modalLangBar.style.display = 'flex';
                modalLangButtons.querySelectorAll('.lang-switch-btn').forEach(btn => {
                    const btnLang = btn.getAttribute('data-lang');
                    if (availableVideos[btnLang]) {
                        btn.style.display = 'inline-flex';
                        btn.classList.toggle('active', btnLang === activeLang);
                    } else {
                        btn.style.display = 'none';
                    }
                });
            } else {
                modalLangBar.style.display = 'none';
            }
        }

        // Load new video source
        const currentSrc = modalVideo.getAttribute('src') || (modalVideo.querySelector('source') ? modalVideo.querySelector('source').getAttribute('src') : '');
        if (currentSrc !== videoSrc) {
            modalVideo.src = videoSrc;
            modalVideo.load();
        }

        videoModal.classList.add('active');
        document.body.style.overflow = 'hidden';
        modalVideo.currentTime = 0;
        playVideoElement(modalVideo);
    }

    function closeVideoModal() {
        if (!videoModal || !modalVideo) return;
        modalVideo.pause();
        videoModal.classList.remove('active');
        if (!languageModal || !languageModal.classList.contains('active')) {
            document.body.style.overflow = '';
        }
    }

    if (modalCloseBtn) {
        modalCloseBtn.addEventListener('click', closeVideoModal);
    }

    if (videoModal) {
        videoModal.addEventListener('click', function (e) {
            if (e.target === videoModal) {
                closeVideoModal();
            }
        });
    }

    // In-Player Language Switcher Buttons
    if (modalLangButtons) {
        modalLangButtons.querySelectorAll('.lang-switch-btn').forEach(btn => {
            btn.addEventListener('click', function () {
                const targetLang = this.getAttribute('data-lang');
                if (currentCardData && currentCardData.videos && currentCardData.videos[targetLang]) {
                    const targetVideo = currentCardData.videos[targetLang];
                    if (targetVideo !== currentActiveVideo) {
                        currentActiveVideo = targetVideo;
                        currentActiveLang = targetLang;

                        modalLangButtons.querySelectorAll('.lang-switch-btn').forEach(b => {
                            b.classList.toggle('active', b.getAttribute('data-lang') === targetLang);
                        });

                        const langLabel = langNames[targetLang] || targetLang.toUpperCase();
                        if (modalTitle) {
                            modalTitle.textContent = `🎬 ${currentCardData.title} (${langLabel})`;
                        }

                        modalVideo.src = targetVideo;
                        modalVideo.load();
                        modalVideo.currentTime = 0;
                        playVideoElement(modalVideo);
                    }
                }
            });
        });
    }

    // Global Escape Key Listener
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            if (languageModal && languageModal.classList.contains('active')) {
                closeLanguageModal();
            } else if (videoModal && videoModal.classList.contains('active')) {
                closeVideoModal();
            }
        }
    });

    // ============================================
    // Featured Player (Top Section)
    // ============================================
    function playInFeaturedSection(videoSrc, titleText, descText) {
        if (!featuredContainer) return;

        featuredContainer.innerHTML = '';
        const video = document.createElement('video');
        video.src = videoSrc;
        video.controls = true;
        video.autoplay = true;
        video.playsInline = true;
        video.style.width = '100%';
        video.style.height = '400px';
        video.style.borderRadius = '20px';
        video.style.backgroundColor = '#000';
        video.style.objectFit = 'contain';

        featuredContainer.appendChild(video);
        playVideoElement(video);

        const featuredInfo = document.querySelector('.featured-player .animation-info');
        if (featuredInfo && titleText) {
            const h2 = featuredInfo.querySelector('h2');
            const p = featuredInfo.querySelector('p');
            if (h2) h2.textContent = 'Featured: ' + titleText;
            if (p && descText) p.textContent = descText;
        }

        document.querySelector('.featured-animation')?.scrollIntoView({ behavior: 'smooth' });
    }

    if (playInFeaturedBtn) {
        playInFeaturedBtn.addEventListener('click', function () {
            closeVideoModal();
            playInFeaturedSection(currentActiveVideo, currentActiveTitle, currentActiveDesc);
        });
    }

    const videoPlaceholder = document.querySelector('.featured-player .video-placeholder');
    if (videoPlaceholder) {
        videoPlaceholder.addEventListener('click', function () {
            playInFeaturedSection(
                'animations/pithora/warli_video.mp4',
                'Pithora Art',
                'Experience the complete process of creating Pithora art, from preparing natural pigments to painting the final sacred horse motifs on mud walls.'
            );
        });
    }

    // ============================================
    // Universal Card & Photo Click Handler
    // ============================================
    const allCards = document.querySelectorAll('.animations-grid .animation-card');
    allCards.forEach(function (card) {
        card.addEventListener('click', function (e) {
            e.preventDefault();
            const titleEl = card.querySelector('h3');
            const descEl = card.querySelector('p');
            const title = card.getAttribute('data-title') || (titleEl ? titleEl.textContent : 'Art Animation');
            const desc = card.getAttribute('data-desc') || (descEl ? descEl.textContent : '');

            // Collect multilingual videos if present
            const videoEn = card.getAttribute('data-video-en');
            const videoHi = card.getAttribute('data-video-hi');
            const videoMr = card.getAttribute('data-video-mr');
            const singleVideo = card.getAttribute('data-video');

            const multiVideos = {};
            if (videoEn) multiVideos.en = videoEn;
            if (videoHi) multiVideos.hi = videoHi;
            if (videoMr) multiVideos.mr = videoMr;

            const hasMultipleVideos = Object.keys(multiVideos).length > 1;

            if (hasMultipleVideos) {
                // Open language selection modal for cards with multiple audio tracks (e.g. Warli)
                openLanguageModal({ title, desc, videos: multiVideos });
            } else if (singleVideo || Object.keys(multiVideos).length === 1) {
                // Direct play for cards with a single video
                const videoUrl = singleVideo || Object.values(multiVideos)[0];
                currentCardData = { title, desc, videos: { default: videoUrl } };
                openVideoModal(videoUrl, title, desc, null, null);
            } else if (title.includes('Pithora')) {
                currentCardData = { title, desc, videos: { default: 'animations/pithora/Gond art tutorial.mp4' } };
                openVideoModal('animations/pithora/Gond art tutorial.mp4', title, desc, null, null);
            } else {
                showNotification(`🎬 ${title} animation is coming soon! Check out Warli, Manjusha, or Pattachitra.`);
            }
        });
    });

    // Toast notification helper
    function showNotification(message) {
        let toast = document.getElementById('hub-toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'hub-toast';
            toast.style.cssText = `
                position: fixed;
                bottom: 30px;
                left: 50%;
                transform: translateX(-50%);
                background: rgba(25, 20, 40, 0.95);
                color: #fff;
                padding: 12px 24px;
                border-radius: 30px;
                box-shadow: 0 10px 30px rgba(0,0,0,0.4);
                border: 1px solid rgba(255, 20, 147, 0.4);
                font-size: 14px;
                z-index: 10005;
                transition: opacity 0.3s ease;
                pointer-events: none;
            `;
            document.body.appendChild(toast);
        }
        toast.textContent = message;
        toast.style.opacity = '1';
        clearTimeout(toast._timeout);
        toast._timeout = setTimeout(() => {
            toast.style.opacity = '0';
        }, 3500);
    }

    // Subtitles Toggle button
    const subtitlesBtn = document.getElementById('subtitles-toggle');
    if (subtitlesBtn) {
        let subtitlesOn = true;
        subtitlesBtn.addEventListener('click', function () {
            subtitlesOn = !subtitlesOn;
            subtitlesBtn.textContent = 'Subtitles: ' + (subtitlesOn ? 'ON' : 'OFF');
            subtitlesBtn.style.background = subtitlesOn ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.05)';
        });
    }

    // Page Header Language Selector
    const langSelect = document.getElementById('language-select');
    if (langSelect) {
        langSelect.addEventListener('change', function () {
            const lang = this.value;
            const metaLang = document.querySelector('.animation-meta span:nth-child(2)');
            if (metaLang) {
                if (lang === 'hi') metaLang.textContent = 'Language: हिंदी';
                else if (lang === 'mr') metaLang.textContent = 'Language: मराठी';
                else metaLang.textContent = 'Language: English';
            }
        });
    }
});
