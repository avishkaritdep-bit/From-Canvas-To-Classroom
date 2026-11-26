// Main JavaScript for Folk Art India Website

// ── Navbar toggle — defined globally so onclick="toggleMenu()" always works ──
function toggleMenu() {
    var navMenu = document.getElementById('nav-menu');
    if (!navMenu) return;
    navMenu.classList.toggle('active');

    // Update aria-expanded on the button
    var btn = document.querySelector('.nav-toggle');
    if (btn) btn.setAttribute('aria-expanded', navMenu.classList.contains('active'));
}

// Close menu when a nav link is clicked (mobile UX)
document.addEventListener('DOMContentLoaded', function () {
    var navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(function (link) {
        link.addEventListener('click', function () {
            var navMenu = document.getElementById('nav-menu');
            if (navMenu) navMenu.classList.remove('active');
        });
    });

    // Close menu on outside click
    document.addEventListener('click', function (e) {
        var navbar = document.querySelector('.navbar');
        var navMenu = document.getElementById('nav-menu');
        if (navbar && navMenu && navMenu.classList.contains('active')) {
            if (!navbar.contains(e.target)) {
                navMenu.classList.remove('active');
            }
        }
    });
});

// Language Selector
document.addEventListener('DOMContentLoaded', function() {
    const languageSelector = document.getElementById('language');
    const featuredContent = {
        en: {
            title: 'Pithora Art - Gujarat',
            desc: 'Sacred wall paintings by the Rathwa tribe, featuring horses as divine messengers and vibrant storytelling through geometric patterns.'
        },
        hi: {
            title: 'पिथोरा कला - गुजरात',
            desc: 'रथवा जनजाति द्वारा बनाई गई पवित्र दीवार चित्रकारी, जिसमें घोड़े दिव्य संदेशवाहक के रूप में और ज्यामितीय पैटर्न के माध्यम से जीवंत कहानी कहने की परंपरा है।'
        },
        mr: {
            title: 'पिथोरा कला - गुजरात',
            desc: 'रथवा जमातीच्या पवित्र भिंत चित्रकला, ज्यामध्ये घोडे दैवी संदेशवाहक म्हणून आणि भौमितिक नमुन्यांद्वारे जीवंत कथाकथन आहे।'
        }
    };

    if (languageSelector) {
        languageSelector.addEventListener('change', function() {
            const selectedLang = this.value;
            const featuredTitle = document.getElementById('featured-title');
            const featuredDesc = document.getElementById('featured-desc');
            
            if (featuredTitle && featuredDesc && featuredContent[selectedLang]) {
                featuredTitle.textContent = featuredContent[selectedLang].title;
                featuredDesc.textContent = featuredContent[selectedLang].desc;
            }
        });
    }

    // Featured Artwork Rotation
    const artworks = [
        {
            img: 'images/art_forms/pithora-featured.jpg',
            title: 'Pithora Art - Gujarat',
            desc: 'Sacred wall paintings by the Rathwa tribe, featuring horses as divine messengers and vibrant storytelling through geometric patterns.',
            link: 'art-forms/pithora.html'
        },
        {
            img: 'images/art_forms/bhil-featured.jpg',
            title: 'Bhil Art - Madhya Pradesh',
            desc: 'Traditional dot painting technique depicting nature, animals, and daily life of the Bhil tribal community.',
            link: 'art-forms/bhil.html'
        },
        {
            img: 'images/art_forms/thangka-featured.jpg',
            title: 'Thangka Art - Sikkim',
            desc: 'Sacred Buddhist scroll paintings with intricate details, spiritual symbolism, and meditation themes.',
            link: 'art-forms/thangka.html'
        }
    ];

    let currentArtwork = 0;
    
    function rotateArtwork() {
        const featuredImg = document.getElementById('featured-img');
        const featuredTitle = document.getElementById('featured-title');
        const featuredDesc = document.getElementById('featured-desc');
        const featuredLink = document.querySelector('.featured-card .btn');
        
        if (featuredImg && featuredTitle && featuredDesc) {
            currentArtwork = (currentArtwork + 1) % artworks.length;
            const artwork = artworks[currentArtwork];
            
            featuredImg.src = artwork.img;
            featuredTitle.textContent = artwork.title;
            featuredDesc.textContent = artwork.desc;
            if (featuredLink) {
                featuredLink.href = artwork.link;
            }
        }
    }

    // Rotate artwork every 5 seconds
    setInterval(rotateArtwork, 5000);

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });


    // Add loading shimmer for images
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.style.background = 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)';
        img.style.backgroundSize = '200% 100%';
        img.style.animation = 'shimmer 1.5s infinite';
        
        img.addEventListener('load', function() {
            this.style.animation = 'none';
            this.style.background = 'none';
            this.classList.add('loaded');
        });
    });

    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                const delay = Array.from(entry.target.parentNode.children).indexOf(entry.target) * 100;
                entry.target.style.animationDelay = delay + 'ms';
            }
        });
    }, observerOptions);

    // Observe elements for animation
    document.querySelectorAll('.link-card, .featured-card, .art-snippets, .art-card, .tutorial-card, .motif-card').forEach(el => {
        observer.observe(el);
    });

    // Parallax effect
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        if (hero) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });
});