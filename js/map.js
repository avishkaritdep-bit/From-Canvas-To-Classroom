// Interactive Map of India - From Canvas To Classroom
document.addEventListener('DOMContentLoaded', function () {
    const statePopup = document.getElementById('state-popup');
    const closeBtn = statePopup ? statePopup.querySelector('.close-popup') : null;
    const popupStateName = document.getElementById('popup-state-name');
    const popupArtForm = document.getElementById('popup-art-form');
    const popupImage = document.getElementById('popup-image');
    const popupCommunity = document.getElementById('popup-community') ? document.getElementById('popup-community').querySelector('span') : null;
    const popupDescription = document.getElementById('popup-description');
    const popupMotifsList = document.getElementById('popup-motifs-list');
    const popupLearnMore = document.getElementById('popup-learn-more');
    const popupWatchAnimation = document.getElementById('popup-watch-animation');

    const stateData = {
        'gujarat': {
            name: 'Gujarat',
            artForm: 'Pithora Sacred Wall Art',
            image: 'images/art_forms/pithora.jpg',
            community: 'Rathwa & Bhilala Tribes',
            description: 'Pithora paintings are ritualistic sacred wall murals created during invocations. Painted on mud walls treated with cow dung and chalk, depicting the divine wedding procession of Baba Pithora.',
            motifs: ['Horses (Divine Messengers)', 'Sun and Moon', 'Tribal Procession', 'Mahua Tree', 'Birds and Animals'],
            link: 'art-forms/pithora.html'
        },
        'sikkim': {
            name: 'Sikkim',
            artForm: 'Thangka Buddhist Scroll Paintings',
            image: 'images/art_forms/thangka.jpg',
            community: 'Buddhist Monks & Monastic Artisans',
            description: 'Thangkas are sacred silk and cotton scroll banners painted according to strict geometric proportions, depicting enlightened deities, Mandalas, and Buddhist cosmology for meditation.',
            motifs: ['Buddha Shakyamuni', 'Sacred Mandala', 'Lotus Petals', 'Eight Auspicious Symbols', 'Cloud Patterns'],
            link: 'art-forms/thangka.html'
        },
        'telangana': {
            name: 'Telangana',
            artForm: 'Cheriyal Narrative Scrolls',
            image: 'images/art_forms/cheriyal.jpg',
            community: 'Nakashi Artisan Community',
            description: 'Cheriyal scroll paintings are long storytelling narrative rolls used by itinerant balladeers. Characterized by bright red backgrounds and expressive theatrical character costumes.',
            motifs: ['Narrative Episode Strips', 'Epic Heroes', 'Mythical Beasts', 'Village Life', 'Floral Borders'],
            link: 'art-forms/cheriyal.html'
        },
        'jharkhand': {
            name: 'Jharkhand',
            artForm: 'Paitkar Scroll Paintings',
            image: 'images/art_forms/paitkar.jpg',
            community: 'Paitkar Community (Amadubi Village)',
            description: 'One of the oldest scroll painting traditions of eastern India. Paitkar scrolls illustrate the journey of the soul after death, Santhal myths, and harmony with forest ecology.',
            motifs: ['Afterlife Journey', 'Santhal Dance Circles', 'Sacred Trees', 'Birds and Deer', 'Village Rites'],
            link: 'art-forms/paitkar.html'
        },
        'karnataka': {
            name: 'Karnataka',
            artForm: 'Chittara & Mysore Traditional Art',
            image: 'images/art_forms/mysore.jpg',
            community: 'Deevaru Women Community',
            description: 'Chittara wall paintings are intricate geometric patterns made with rice paste and roasted rice soot. Mysore art incorporates gesso embossing with delicate pure gold leaf foil.',
            motifs: ['Auspicious Geometric Grids', 'Peacocks and Parrots', 'Temple Gopurams', 'Lotus Blooms', 'Harvest Baskets'],
            link: 'art-forms/chittara.html'
        },
        'bihar': {
            name: 'Bihar',
            artForm: 'Manjusha & Madhubani Art',
            image: 'images/thumbnails/manjusha_folkart.jpeg',
            community: 'Angika Artists & Maithil Women',
            description: 'Manjusha is a sacred Angika scroll tradition dedicated to the serpent goddess Bihula-Bisahari, using strictly pink, green, and yellow. Madhubani portrays folklore and wedding rites.',
            motifs: ['Serpent Sisters', 'Champa Flowers', 'Bihula on Raft', 'Sun & Moon', 'Sacred Fish Kohbar'],
            link: 'art-forms/manjusha.html'
        },
        'kerala': {
            name: 'Kerala',
            artForm: 'Kerala Temple Murals',
            image: 'images/art_forms/kerala-murals.jpg',
            community: 'Temple Guild Artists',
            description: 'Classical Panchavarna (five color) frescoes depicting Vedic deities with rhythmic graceful anatomy, ornamental jewels, and natural stone and herb pigments.',
            motifs: ['Mukuta Crowns', 'Dhyana Sloka Deities', 'Lotus Medallions', 'Stylized Waves', 'Forest Flora'],
            link: 'art-forms/kerala-murals.html'
        },
        'himachal-pradesh': {
            name: 'Himachal Pradesh',
            artForm: 'Pahari & Kangra Miniature Art',
            image: 'images/art_forms/kangra.jpg',
            community: 'Kangra Valley Royal Ateliers',
            description: 'World-renowned for poetic delicacy, serene colors, and romantic nature depictions of Radha-Krishna amidst verdant Himalayan meadows and blossoming trees.',
            motifs: ['Radha & Krishna', 'Flowing River Yamuna', 'Blossoming Shrubs', 'Willow Trees', 'Mountain Skies'],
            link: 'art-forms/kangra.html'
        },
        'maharashtra': {
            name: 'Maharashtra',
            artForm: 'Warli Tribal Wall Art',
            image: 'images/thumbnails/warli_folkart.jpeg',
            community: 'Warli Tribe (Sahyadri Foothills)',
            description: 'Ancestral rhythmic geometric murals celebrating village harmony with nature. Painted using ground rice flour on red ochre and mud-washed huts.',
            motifs: ['Tarpa Circle Dance', 'Mother Earth Palghat', 'Harvesting Couples', 'Sacred Sun', 'Horses & Peacocks'],
            link: 'art-forms/warli.html'
        },
        'madhya-pradesh': {
            name: 'Madhya Pradesh',
            artForm: 'Gond & Bhil Tribal Art',
            image: 'images/art_forms/gond.jpg',
            community: 'Pardhan Gond & Bhil Tribes',
            description: 'Gond art transforms everyday flora and fauna into magical spirit companions using rhythmic dots, dashed lines, and vibrant natural pigments.',
            motifs: ['Mahua Spirit Tree', 'Deer with Antlers', 'Flying Peacocks', 'Fish in Water', 'Sun Rays'],
            link: 'art-forms/gond.html'
        },
        'andhra-pradesh': {
            name: 'Andhra Pradesh',
            artForm: 'Kalamkari Hand-Painted Textiles',
            image: 'images/art_forms/kalamkari.jpg',
            community: 'Sri Kalahasti Traditional Craftspeople',
            description: 'Ancient art of drawing with a bamboo stylus (kalam) and painting with organic vegetable dyes, alum mordants, and buffalo milk washes.',
            motifs: ['Tree of Life', 'Peacocks & Swans', 'Temple Carvings', 'Ramayana Scenes', 'Flowing Paisley Vines'],
            link: 'art-forms/kalamkari.html'
        },
        'west-bengal': {
            name: 'West Bengal',
            artForm: 'Kalighat & Patua Scroll Storytelling',
            image: 'images/art_forms/kalighat.jpg',
            community: 'Patua & Chitrakar Artisans',
            description: 'Kalighat paintings feature bold calligraphic outlines and water-tempera washes. Patua artists travel between villages unrolling scrolls and singing narrative ballads.',
            motifs: ['Goddess Kali', 'Babu with Cat and Prawn', 'Fish Sellers', 'Social Satire', 'Epic Tales'],
            link: 'art-forms/kalighat.html'
        },
        'odisha': {
            name: 'Odisha',
            artForm: 'Pattachitra & Saura Wall Art',
            image: 'images/thumbnails/Pattachitra_folkart.jpeg',
            community: 'Chitrakar Guilds & Saura Tribe',
            description: 'Pattachitra features fine line work on treated tussar cloth with natural mineral colors. Saura tribal murals (Idital) honor ancestral spirits and village harmony.',
            motifs: ['Lord Jagannath', 'Dasavatara', 'Idital Ancestral Shrine', 'Tree of Life', 'Floral Borders'],
            link: 'art-forms/pattachitra.html'
        },
        'rajasthan': {
            name: 'Rajasthan',
            artForm: 'Phad & Pichwai Devotional Art',
            image: 'images/thumbnails/pichwai_folkart.jpeg',
            community: 'Joshi Chitrakars & Pushtimarg Artisans',
            description: 'Phad is a 30-foot scroll depicting folk heroes like Pabuji. Pichwai paintings are cloth backdrops for Shreenathji with gold leaf foil and stone pigments.',
            motifs: ['Shreenathji in Lotus Garden', 'Holy Cows', 'Pabuji on Mare', 'Kadamba Trees', 'Temple Gates'],
            link: 'art-forms/pichwai.html'
        },
        'tamil-nadu': {
            name: 'Tamil Nadu',
            artForm: 'Tanjore Gold Leaf Painting',
            image: 'images/art_forms/tanjore.jpg',
            community: 'Thanjavur Master Goldsmith-Painters',
            description: 'Classical south Indian art characterized by dense composition, 22-karat gold foil embossing (gesso work), and semi-precious Jaipur gemstones.',
            motifs: ['Balakrishna with Butter Pot', 'Goddess Lakshmi', 'Archway Tiruvachi', 'Intricate Drapery', 'Floral Garlands'],
            link: 'art-forms/tanjore.html'
        }
    };

    // Open popup function
    function openStatePopup(stateKey) {
        const data = stateData[stateKey];
        if (!data || !statePopup) return;

        if (popupStateName) popupStateName.textContent = data.name;
        if (popupArtForm) popupArtForm.textContent = data.artForm;
        if (popupImage) {
            popupImage.src = data.image;
            popupImage.alt = data.artForm;
        }
        if (popupCommunity) popupCommunity.textContent = data.community;
        if (popupDescription) popupDescription.textContent = data.description;

        if (popupMotifsList) {
            popupMotifsList.innerHTML = '';
            data.motifs.forEach(motif => {
                const span = document.createElement('span');
                span.className = 'motif-tag';
                span.style.cssText = 'display: inline-block; background: #FFF5EB; color: #DD6B20; border: 1px solid #FBD38D; padding: 4px 10px; border-radius: 12px; margin: 3px; font-size: 0.8rem; font-weight: 600;';
                span.textContent = motif;
                popupMotifsList.appendChild(span);
            });
        }

        if (popupLearnMore) popupLearnMore.href = data.link;

        if (popupWatchAnimation) {
            popupWatchAnimation.onclick = function () {
                window.location.href = 'animations.html';
            };
        }

        statePopup.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }

    // Close popup function
    function closeStatePopup() {
        if (!statePopup) return;
        statePopup.style.display = 'none';
        document.body.style.overflow = '';
    }

    // Attach click listener to all state markers
    const markers = document.querySelectorAll('.state-marker');
    markers.forEach(marker => {
        marker.style.cursor = 'pointer';
        marker.addEventListener('click', function () {
            const state = this.getAttribute('data-state');
            openStatePopup(state);
        });
    });

    // Close button
    if (closeBtn) {
        closeBtn.addEventListener('click', closeStatePopup);
    }

    // Backdrop click
    if (statePopup) {
        statePopup.addEventListener('click', function (e) {
            if (e.target === statePopup) closeStatePopup();
        });
    }

    // Escape key
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && statePopup && statePopup.style.display === 'flex') {
            closeStatePopup();
        }
    });
});
