// ========================================================
// From Canvas To Classroom - Audio, Zoom & Virtual Tour Engine
// ========================================================

(function () {
    // ----------------------------------------------------
    // 1. Indigenous Vocabulary & Audio Pronunciation Data
    // ----------------------------------------------------
    const indigenousVocab = {
        'tarpa': {
            word: 'Tarpa',
            phonetic: '[TAAR-paa]',
            meaning: 'A sacred wind instrument crafted from dried gourd and bamboo; also the famous circular harvest dance of the Warli tribe.',
            synthTone: 330
        },
        'warli': {
            word: 'Warli',
            phonetic: '[VAAR-lee]',
            meaning: 'Indigenous tribal community of the northern Sahyadri range in Maharashtra, known for rhythmic geometric wall murals using rice paste.',
            synthTone: 370
        },
        'bihula': {
            word: 'Bihula-Bisahari',
            phonetic: '[bih-HOO-laa bee-saa-HAA-ree]',
            meaning: 'Heroine of the sacred Angika folklore who navigated a wooden raft down the Ganga to cure her husband and honor the serpent daughters of Shiva.',
            synthTone: 392
        },
        'manjusha': {
            word: 'Manjusha',
            phonetic: '[mun-JOO-shaa]',
            meaning: 'Ancient temple box and scroll art from the Anga region (Bhagalpur, Bihar) strictly painted in green, pink, and yellow pigments.',
            synthTone: 440
        },
        'idital': {
            word: 'Idital',
            phonetic: '[ee-dee-TAAL]',
            meaning: 'Sacred ancestral wall painting of the Saura tribe in Odisha, dedicated to spirits (Kitan) to ensure agricultural prosperity and harmony.',
            synthTone: 349
        },
        'saura': {
            word: 'Saura',
            phonetic: '[SOW-raa]',
            meaning: 'Ancient indigenous tribe of southern Odisha, renowned for elaborate pictorial scripts depicting forest processions and village life.',
            synthTone: 330
        },
        'rathwa': {
            word: 'Rathwa',
            phonetic: '[RATH-waa]',
            meaning: 'Tribal community of Chhota Udepur in Gujarat who paint sacred Pithora murals on their walls during vow celebrations.',
            synthTone: 415
        },
        'pithora': {
            word: 'Pithora',
            phonetic: '[pee-THOH-raa]',
            meaning: 'A living ritualistic wall painting where horses are revered as divine carriers of cosmic blessings and ancestral spirits.',
            synthTone: 440
        },
        'pichwai': {
            word: 'Pichwai',
            phonetic: '[PITCH-wai]',
            meaning: 'Devotional cloth backdrop paintings from Nathdwara, Rajasthan, celebrating Lord Shreenathji with lotus groves and 24-karat gold leaf.',
            synthTone: 493
        },
        'pattachitra': {
            word: 'Pattachitra',
            phonetic: '[put-tuh-CHEE-truh]',
            meaning: 'Ancient Sanskrit term (Patta = cloth, Chitra = painting); heritage scroll art of Odisha and Bengal made with mineral colors on treated tussar.',
            synthTone: 523
        },
        'chitrakar': {
            word: 'Chitrakar',
            phonetic: '[chit-ruh-KAAR]',
            meaning: 'Hereditary guild of traditional painters who preserve ancient iconographic canons, natural color grinding, and storytelling songs.',
            synthTone: 440
        },
        'kalamkari': {
            word: 'Kalamkari',
            phonetic: '[kuh-lum-KAA-ree]',
            meaning: 'The art of painting with a carved bamboo pen (kalam) using boiled vegetable extracts, alum, and milk on organic hand-spun cotton.',
            synthTone: 392
        },
        'gond': {
            word: 'Gond',
            phonetic: '[GAWND]',
            meaning: 'One of central India’s largest indigenous tribes, known for filling sacred nature forms with intricate textures of dots and parallel lines.',
            synthTone: 370
        },
        'santhal': {
            word: 'Santhal',
            phonetic: '[sun-THAAL]',
            meaning: 'Vibrant tribal community of eastern India whose paintings celebrate community solidarity, marriage dances, and flute songs.',
            synthTone: 330
        }
    };

    // Shared AudioContext for synthesizer
    let audioCtx = null;
    function getAudioContext() {
        if (!audioCtx) {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            audioCtx = new AudioContext();
        }
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }
        return audioCtx;
    }

    // Play bamboo flute chime tone
    function playFluteChime(freq = 440) {
        try {
            const ctx = getAudioContext();
            const now = ctx.currentTime;

            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            // Bamboo harmonic overtones
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, now);
            osc.frequency.exponentialRampToValueAtTime(freq * 1.01, now + 0.1);
            osc.frequency.exponentialRampToValueAtTime(freq, now + 0.3);

            gain.gain.setValueAtTime(0.01, now);
            gain.gain.linearRampToValueAtTime(0.25, now + 0.05);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.8);

            osc.connect(gain);
            gain.connect(ctx.destination);

            osc.start(now);
            osc.stop(now + 0.8);
        } catch (e) {
            console.log('AudioContext chime notice:', e);
        }
    }

    // Pronounce word with SpeechSynthesis
    function speakIndigenousWord(word) {
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
            const utterance = new SpeechSynthesisUtterance(word);
            utterance.rate = 0.85; // deliberate, clear pedagogical pace
            utterance.pitch = 1.05;

            // Pick Indian English voice if available
            const voices = window.speechSynthesis.getVoices();
            const inVoice = voices.find(v => v.lang.includes('IN') || v.lang.includes('hi'));
            if (inVoice) utterance.voice = inVoice;

            window.speechSynthesis.speak(utterance);
        }
    }

    // Show floating vocabulary tooltip
    let tooltipTimeout = null;
    function showVocabTooltip(vocab) {
        let tooltip = document.getElementById('vocab-audio-tooltip');
        if (!tooltip) {
            tooltip = document.createElement('div');
            tooltip.id = 'vocab-audio-tooltip';
            tooltip.className = 'vocab-audio-tooltip';
            tooltip.innerHTML = `
                <div class="vocab-tooltip-icon">🔊</div>
                <div>
                    <div><span class="vocab-tooltip-word" id="vocab-tip-word"></span> <span class="vocab-tooltip-phonetic" id="vocab-tip-phonetic"></span></div>
                    <div class="vocab-tooltip-meaning" id="vocab-tip-meaning"></div>
                </div>
            `;
            document.body.appendChild(tooltip);
        }

        document.getElementById('vocab-tip-word').textContent = vocab.word;
        document.getElementById('vocab-tip-phonetic').textContent = vocab.phonetic;
        document.getElementById('vocab-tip-meaning').textContent = vocab.meaning;

        tooltip.classList.add('active');
        clearTimeout(tooltipTimeout);
        tooltipTimeout = setTimeout(() => {
            tooltip.classList.remove('active');
        }, 4200);
    }

    // Public method to trigger pronunciation
    window.playIndigenousPronunciation = function (wordKey) {
        const key = (wordKey || '').toLowerCase().trim();
        const vocab = indigenousVocab[key] || {
            word: wordKey,
            phonetic: `[${wordKey}]`,
            meaning: 'Traditional indigenous folk and tribal art terminology.',
            synthTone: 440
        };

        playFluteChime(vocab.synthTone || 440);
        speakIndigenousWord(vocab.word);
        showVocabTooltip(vocab);
    };

    // ----------------------------------------------------
    // 2. Continuous Ambient Bansuri Flute Synthesizer
    // ----------------------------------------------------
    let ambientFlutePlaying = false;
    let ambientFluteNodes = [];
    let ambientTimer = null;

    // Pentatonic Raag scale (Raag Bhupali: Sa, Re, Ga, Pa, Dha)
    const raagBhupaliNotes = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25];

    function playBansuriNote() {
        if (!ambientFlutePlaying) return;
        try {
            const ctx = getAudioContext();
            const now = ctx.currentTime;
            const note = raagBhupaliNotes[Math.floor(Math.random() * raagBhupaliNotes.length)];
            const duration = 2.5 + Math.random() * 2.0;

            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            const filter = ctx.createBiquadFilter();

            // Warm bamboo flute filtering
            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(1400, now);

            osc.type = 'sine';
            osc.frequency.setValueAtTime(note, now);

            // Subtle pitch bend & vibrato
            osc.frequency.exponentialRampToValueAtTime(note * (1 + (Math.random() - 0.5) * 0.015), now + 0.5);

            gain.gain.setValueAtTime(0.001, now);
            gain.gain.linearRampToValueAtTime(0.08, now + 0.4);
            gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

            osc.connect(filter);
            filter.connect(gain);
            gain.connect(ctx.destination);

            osc.start(now);
            osc.stop(now + duration + 0.1);

            ambientFluteNodes.push({ osc, gain });

            // Next note timing
            const nextNoteDelay = (duration * 0.8) * 1000;
            ambientTimer = setTimeout(playBansuriNote, nextNoteDelay);
        } catch (e) {
            console.log('Ambient flute note notice:', e);
        }
    }

    function toggleAmbientFlute(forceState) {
        if (forceState !== undefined) {
            ambientFlutePlaying = forceState;
        } else {
            ambientFlutePlaying = !ambientFlutePlaying;
        }

        const buttons = document.querySelectorAll('.audio-flute-toggle-btn');
        buttons.forEach(btn => {
            if (ambientFlutePlaying) {
                btn.classList.add('playing');
                btn.innerHTML = '<span>🎵</span> Flute Audio: ON';
            } else {
                btn.classList.remove('playing');
                btn.innerHTML = '<span>🔇</span> Flute Audio: OFF';
            }
        });

        if (ambientFlutePlaying) {
            getAudioContext();
            playBansuriNote();
        } else {
            clearTimeout(ambientTimer);
            ambientFluteNodes.forEach(node => {
                try { node.gain.gain.setValueAtTime(0.001, audioCtx.currentTime); } catch (e) {}
            });
            ambientFluteNodes = [];
        }
    }

    window.toggleAmbientFlute = toggleAmbientFlute;

    // ----------------------------------------------------
    // 3. Artwork Zoom & Texture Viewer Engine
    // ----------------------------------------------------
    const textureData = {
        'warli': {
            title: 'Warli Ritual Wall Painting',
            artist: 'Ramesh Vartha (Palghar, Maharashtra)',
            substrate: 'Mud-washed board treated with fresh cow dung and red geru clay',
            pigments: 'Pure ground rice-flour dough blended with natural acacia gum water',
            tool: 'Chewed bamboo sprig (stylus) held vertically',
            textureNotes: 'Notice the tactile, raised impasto of the white rice paste contrasting against the porous earthy ochre base. The fine lines reveal the rhythmic, hand-applied tempo of village ritual.',
            img: 'images/thumbnails/warli_folkart.jpeg'
        },
        'manjusha': {
            title: 'Manjusha Angika Scroll',
            artist: 'Sunita Kumari (Bhagalpur, Bihar)',
            substrate: 'Handmade Tussar silk & bamboo pulp paper',
            pigments: 'Organic Palash red/pink, Aparajita green, and Turmeric yellow',
            tool: 'Natural bamboo reeds and wild porcupine quills',
            textureNotes: 'Observe the three strict sacred colors without black outlines. The fluidity of the serpent lines mirrors the ancient water-faring lore of the Anga river civilization.',
            img: 'images/thumbnails/manjusha_folkart.jpeg'
        },
        'pattachitra': {
            title: 'Pattachitra Cloth Scroll',
            artist: 'Rabindra Maharana (Raghurajpur, Odisha)',
            substrate: 'Treated layered cotton canvas sized with tamarind seed paste and stone clay',
            pigments: 'Crushed conch shell (white), Harital stone (yellow), Hingula (red), and coconut soot (black)',
            tool: 'Fine mouse-hair brushes and iron engraving stylus',
            textureNotes: 'The surface is stone-burnished until it gleams like porcelain. Notice the sub-millimeter precision in the peacock feather eyes and multi-layered foliage borders.',
            img: 'images/thumbnails/Pattachitra_folkart.jpeg'
        },
        'pichwai': {
            title: 'Pichwai Devotional Temple Backdrop',
            artist: 'Mohanlal Sharma (Nathdwara, Rajasthan)',
            substrate: 'Heavy handspun starched cotton canvas',
            pigments: 'Natural lapis lazuli indigo, crushed malachite, and pure 24-karat gold leaf (Vark)',
            tool: 'Squirrel-hair shading brushes and agate stone burnishers',
            textureNotes: 'Under zoom, the embossed gold leaf accents shimmer with natural light. The micro-ripples in the lotus grove petals reflect centuries of temple atelier mastery.',
            img: 'images/thumbnails/pichwai_folkart.jpeg'
        },
        'saura': {
            title: 'Saura Sacred Idital Mural',
            artist: 'Laxman Sabar (Puri, Odisha)',
            substrate: 'Mud and red clay wall paneling',
            pigments: 'Rice beer paste, crushed limestone, and wild tree resin',
            tool: 'Crushed tender bamboo shoots',
            textureNotes: 'Notice the distinct elongated triangle bodies of human figures, distinguishing Saura from Warli. Every brushstroke represents an ancestral prayer for harvest.',
            img: 'images/thumbnails/saura_folkart.jpeg'
        },
        'gond': {
            title: 'Gond Mahua Spirit Canvas',
            artist: 'Bhajju Shyam (Madhya Pradesh)',
            substrate: 'Handmade canvas sized with vegetable starch',
            pigments: 'Local riverbed clays (chuna, geru, ramraj) and natural inks',
            tool: 'Fine point camel-hair and bamboo pens',
            textureNotes: 'Zoom in to witness the signature pattern of microscopic dots and parallel dashes that give living rhythm to trees and forest spirits.',
            img: 'images/art_forms/gond.jpg'
        }
    };

    function initTextureZoomModal() {
        if (document.getElementById('texture-zoom-modal')) return;

        const modal = document.createElement('div');
        modal.id = 'texture-zoom-modal';
        modal.className = 'texture-zoom-modal-backdrop';
        modal.innerHTML = `
            <div class="texture-zoom-dialog">
                <button type="button" class="zoom-close-btn" id="zoom-modal-close-btn">&times;</button>
                <div class="zoom-viewport-container" id="zoom-viewport">
                    <img id="zoom-display-img" class="zoom-target-image" src="" alt="Texture Preview">
                    <div id="zoom-lens" class="zoom-loupe-lens"></div>
                    <div class="zoom-instructions-pill">🔍 Move cursor over image to inspect micro-texture (3x Zoom)</div>
                </div>
                <div class="zoom-sidebar">
                    <div class="zoom-sidebar-header">
                        <div class="zoom-tag-row">
                            <span class="vocab-audio-tag" id="zoom-art-form-tag">Art Form</span>
                            <span style="background: rgba(255,255,255,0.08); color: #cbd5e0; padding: 2px 8px; border-radius: 12px; font-size: 0.78rem;">Micro-Texture Analysis</span>
                        </div>
                        <h3 class="zoom-art-title" id="zoom-art-title">Artwork Title</h3>
                        <p class="zoom-art-artist" id="zoom-art-artist">Artist / Origin</p>
                    </div>

                    <div class="texture-analysis-card">
                        <h4>🔍 Physical Substrate & Canvas</h4>
                        <ul class="texture-feature-list">
                            <li><strong>Substrate:</strong> <span id="zoom-substrate">Handmade Canvas</span></li>
                            <li><strong>Natural Pigments:</strong> <span id="zoom-pigments">Organic Dyes</span></li>
                            <li><strong>Traditional Tool:</strong> <span id="zoom-tool">Bamboo Stylus</span></li>
                        </ul>
                    </div>

                    <div class="texture-analysis-card">
                        <h4>✨ Master Craftsmanship Notes</h4>
                        <p id="zoom-texture-notes" style="font-size: 0.88rem; color: #cbd5e0; line-height: 1.6; margin: 0;"></p>
                    </div>

                    <div class="texture-filters-toolbar">
                        <div class="texture-filters-title">Visual Light & Texture Modes:</div>
                        <div class="texture-filter-buttons">
                            <button class="texture-filter-btn active" data-filter="normal">Natural Light</button>
                            <button class="texture-filter-btn" data-filter="contrast">Brushwork Ridge</button>
                            <button class="texture-filter-btn" data-filter="vivid">Pigment Vibrance</button>
                            <button class="texture-filter-btn" data-filter="mono">Underdrawing View</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(modal);

        // Close handlers
        document.getElementById('zoom-modal-close-btn').addEventListener('click', closeTextureZoomModal);
        modal.addEventListener('click', (e) => { if (e.target === modal) closeTextureZoomModal(); });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('active')) closeTextureZoomModal();
        });

        // Setup Loupe Magnifier Logic
        const viewport = document.getElementById('zoom-viewport');
        const img = document.getElementById('zoom-display-img');
        const lens = document.getElementById('zoom-lens');

        function moveLens(e) {
            if (!img.src || lens.style.display !== 'block') return;
            const rect = img.getBoundingClientRect();
            const viewportRect = viewport.getBoundingClientRect();

            let clientX = e.touches ? e.touches[0].clientX : e.clientX;
            let clientY = e.touches ? e.touches[0].clientY : e.clientY;

            // Constrain to image bounds
            let x = clientX - rect.left;
            let y = clientY - rect.top;

            if (x < 0 || x > rect.width || y < 0 || y > rect.height) {
                lens.style.display = 'none';
                return;
            }

            lens.style.display = 'block';

            // Center lens around pointer relative to viewport
            const lensX = (clientX - viewportRect.left) - (lens.offsetWidth / 2);
            const lensY = (clientY - viewportRect.top) - (lens.offsetHeight / 2);

            lens.style.left = `${lensX}px`;
            lens.style.top = `${lensY}px`;

            // Magnification ratio
            const zoomLevel = 3.0;
            lens.style.backgroundImage = `url('${img.src}')`;
            lens.style.backgroundSize = `${rect.width * zoomLevel}px ${rect.height * zoomLevel}px`;
            lens.style.backgroundPosition = `-${(x * zoomLevel) - (lens.offsetWidth / 2)}px -${(y * zoomLevel) - (lens.offsetHeight / 2)}px`;
        }

        viewport.addEventListener('mousemove', moveLens);
        viewport.addEventListener('mouseenter', () => { lens.style.display = 'block'; });
        viewport.addEventListener('mouseleave', () => { lens.style.display = 'none'; });
        viewport.addEventListener('touchmove', moveLens, { passive: true });

        // Visual Filter Buttons
        document.querySelectorAll('.texture-filter-btn').forEach(btn => {
            btn.addEventListener('click', function () {
                document.querySelectorAll('.texture-filter-btn').forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                const filter = this.getAttribute('data-filter');
                if (filter === 'contrast') {
                    img.style.filter = 'contrast(1.6) brightness(0.95)';
                    lens.style.filter = 'contrast(1.6) brightness(0.95)';
                } else if (filter === 'vivid') {
                    img.style.filter = 'saturate(1.8) contrast(1.1)';
                    lens.style.filter = 'saturate(1.8) contrast(1.1)';
                } else if (filter === 'mono') {
                    img.style.filter = 'grayscale(1) contrast(1.4)';
                    lens.style.filter = 'grayscale(1) contrast(1.4)';
                } else {
                    img.style.filter = 'none';
                    lens.style.filter = 'none';
                }
            });
        });
    }

    function openTextureZoomModal(key) {
        initTextureZoomModal();
        const data = textureData[key.toLowerCase()] || textureData['warli'];
        const modal = document.getElementById('texture-zoom-modal');
        const img = document.getElementById('zoom-display-img');

        img.src = data.img;
        document.getElementById('zoom-art-title').textContent = data.title;
        document.getElementById('zoom-art-artist').textContent = data.artist;
        document.getElementById('zoom-substrate').textContent = data.substrate;
        document.getElementById('zoom-pigments').textContent = data.pigments;
        document.getElementById('zoom-tool').textContent = data.tool;
        document.getElementById('zoom-texture-notes').textContent = data.textureNotes;
        document.getElementById('zoom-art-form-tag').textContent = `${key.toUpperCase()} Texture`;

        // Reset filter
        img.style.filter = 'none';
        document.querySelectorAll('.texture-filter-btn').forEach(b => b.classList.toggle('active', b.getAttribute('data-filter') === 'normal'));

        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeTextureZoomModal() {
        const modal = document.getElementById('texture-zoom-modal');
        if (modal) modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    window.openTextureZoomModal = openTextureZoomModal;

    // ----------------------------------------------------
    // 4. Virtual Exhibition / Fullscreen Walkthrough Mode
    // ----------------------------------------------------
    const exhibitionGallery = [
        {
            form: 'Warli Art',
            state: 'Maharashtra',
            title: 'Tarpa Dance & The Cycle of Life',
            artist: 'Ramesh Vartha',
            img: 'images/thumbnails/warli_folkart.jpeg',
            story: 'The Tarpa circular dance mirrors the sacred unbroken cycle of existence. Villagers hold hands, moving with the rhythmic breath of the Tarpa trumpet player without turning their backs to the center.',
            curatorQuote: '“In Warli philosophy, straight lines do not exist in nature. The circle represents cosmic continuity, while triangles depict men and women rooted in mother earth.”',
            vocab: 'tarpa'
        },
        {
            form: 'Manjusha Art',
            state: 'Bihar',
            title: 'Legend of Bihula & The Serpent Goddess',
            artist: 'Sunita Kumari',
            img: 'images/thumbnails/manjusha_folkart.jpeg',
            story: 'Dating back to the ancient Anga kingdom, this ritual scroll narrative portrays Bihula’s unwavering journey down the sacred river on a floral raft to win back the soul of her husband from Manasa Devi.',
            curatorQuote: '“Strictly painted with only three ancestral colors—pink for divine love, green for flourishing nature, and yellow for the sacred soil of Anga.”',
            vocab: 'bihula'
        },
        {
            form: 'Pattachitra',
            state: 'Odisha',
            title: 'Tree of Eternity & Forest Dwellers',
            artist: 'Rabindra Maharana',
            img: 'images/thumbnails/Pattachitra_folkart.jpeg',
            story: 'Originating from the temple village of Raghurajpur, this multi-layered cloth painting utilizes tamarind seed glue, powdered river sea-conch shells, and fine-line brushwork perfected over twelve generations.',
            curatorQuote: '“Every leaf harbors an intricate universe of birds, deities, and sacred waters, reflecting the timeless Jagannath temple tradition.”',
            vocab: 'pattachitra'
        },
        {
            form: 'Pichwai',
            state: 'Rajasthan',
            title: 'Shreenathji in the Lotus Grove of Nathdwara',
            artist: 'Mohanlal Sharma',
            img: 'images/thumbnails/pichwai_folkart.jpeg',
            story: 'Created as sanctum backdrops for Shreenathji at the Nathdwara temple, portraying Krishna surrounded by joyous cows and fragrant blooming lotus ponds in the sacred month of Sharad Purnima.',
            curatorQuote: '“Embellished with pure 24-karat gold leaf (Vark) and lapis lazuli pigments that remain luminous for centuries.”',
            vocab: 'pichwai'
        },
        {
            form: 'Saura Art',
            state: 'Odisha',
            title: 'Idital Ancestral Shrine of the Forest',
            artist: 'Laxman Sabar',
            img: 'images/thumbnails/saura_folkart.jpeg',
            story: 'Painted on mud walls using tender bamboo shoots, this sacred Idital acts as an acoustic and visual sanctuary for ancestral spirits (Kitan), ensuring abundant rain, crop protection, and community welfare.',
            curatorQuote: '“A visual prayer where every horse, elephant, and dancing elder forms an interconnected web of cosmic kinship.”',
            vocab: 'idital'
        },
        {
            form: 'Gond Art',
            state: 'Madhya Pradesh',
            title: 'The Mahua Spirit Tree & Night Birds',
            artist: 'Bhajju Shyam',
            img: 'images/art_forms/gond.jpg',
            story: 'Gond mythology believes that everything in nature holds a guardian spirit. This painting brings to life the sacred Mahua tree whose flowers sustain both forest birds and tribal song traditions.',
            curatorQuote: '“The signature Gond dots and rhythmic dashes generate an optical vibration that makes the canvas seem alive.”',
            vocab: 'gond'
        },
        {
            form: 'Kalamkari',
            state: 'Andhra Pradesh',
            title: 'Tree of Life & Temple Peacocks',
            artist: 'K. Gurappa',
            img: 'images/art_forms/kalamkari.jpg',
            story: 'Drawn freehand using a bamboo kalam dipped in fermented iron-jaggery ink and dyed in natural myrobalan alum mordants, this textile reflects the celestial Tree of Life.',
            curatorQuote: '“A meditative 23-step process of organic boiling, washing in flowing river currents, and sun-drying.”',
            vocab: 'kalamkari'
        },
        {
            form: 'Pithora',
            state: 'Gujarat',
            title: 'Sacred Seven Horses of Baba Pithora',
            artist: 'Paresh Rathwa',
            img: 'images/art_forms/pithora.jpg',
            story: 'Painted as an auspicious vow fulfillment by the Rathwa community. The sacred horses act as divine messengers carrying human invocations to the creator spirits.',
            curatorQuote: '“Painted to the continuous acoustic rhythm of tribal drums and hymns, bringing divine peace to the household.”',
            vocab: 'pithora'
        }
    ];

    let currentTourIndex = 0;
    let tourAutoplayInterval = null;
    let tourIsAutoplaying = false;

    function initVirtualExhibition() {
        if (document.getElementById('virtual-exhibition-overlay')) return;

        const overlay = document.createElement('div');
        overlay.id = 'virtual-exhibition-overlay';
        overlay.className = 'virtual-exhibition-overlay';
        overlay.innerHTML = `
            <div class="exhibition-top-nav">
                <div class="exhibition-branding">
                    <span style="font-size: 1.8rem;">🏛️</span>
                    <div>
                        <h4 class="exhibition-hall-title">Virtual Heritage Exhibition • Curated Gallery Tour</h4>
                        <span class="exhibition-hall-sub">From Canvas To Classroom • National Tribal & Folk Art Masterpieces</span>
                    </div>
                </div>
                <div class="exhibition-controls-right">
                    <button type="button" class="audio-flute-toggle-btn" id="tour-flute-toggle-btn">
                        <span>🎵</span> Flute Audio: ON
                    </button>
                    <button type="button" class="exhibition-close-btn" id="tour-close-btn" aria-label="Exit Exhibition">&times;</button>
                </div>
            </div>

            <div class="exhibition-stage">
                <div class="exhibition-artwork-frame">
                    <img id="tour-current-img" class="exhibition-artwork-image" src="" alt="Exhibition Artwork">
                </div>
                <div class="exhibition-placard" id="tour-placard">
                    <div class="placard-badge-row">
                        <span class="placard-form-badge" id="tour-form-badge">Warli Art</span>
                        <span class="placard-state-badge" id="tour-state-badge">Maharashtra</span>
                        <button type="button" class="vocab-audio-tag" id="tour-pronounce-btn">
                            🔊 Pronounce
                        </button>
                    </div>
                    <h3 class="placard-title" id="tour-title">Tarpa Dance & The Cycle of Life</h3>
                    <div class="placard-artist" id="tour-artist">Master Artisan: Ramesh Vartha</div>
                    <p class="placard-story" id="tour-story"></p>
                    <div class="placard-curator-quote" id="tour-curator-quote"></div>
                    <div class="placard-actions">
                        <button type="button" class="placard-action-btn" id="tour-inspect-zoom-btn">
                            🔍 Inspect Texture & Canvas
                        </button>
                        <button type="button" class="placard-action-btn placard-action-narrate" id="tour-narrate-btn">
                            🗣️ Listen to Audio Story
                        </button>
                    </div>
                </div>
            </div>

            <div class="exhibition-bottom-bar">
                <div class="exhibition-progress-info" id="tour-progress-info">
                    Exhibit 1 of 8
                </div>
                <div class="exhibition-nav-buttons">
                    <button type="button" class="exhibition-nav-btn" id="tour-prev-btn" title="Previous Exhibit">◀</button>
                    <button type="button" class="exhibition-nav-btn" id="tour-play-pause-btn" title="Autoplay Slideshow" style="font-size: 0.9rem;">▶</button>
                    <button type="button" class="exhibition-nav-btn" id="tour-next-btn" title="Next Exhibit">▶</button>
                </div>
                <div class="exhibition-thumbnail-strip" id="tour-thumb-strip"></div>
            </div>
        `;
        document.body.appendChild(overlay);

        // Populate thumbnail strip
        const thumbStrip = document.getElementById('tour-thumb-strip');
        exhibitionGallery.forEach((item, idx) => {
            const thumb = document.createElement('div');
            thumb.className = `exhibition-thumb-item ${idx === 0 ? 'active' : ''}`;
            thumb.innerHTML = `<img src="${item.img}" alt="${item.title}">`;
            thumb.addEventListener('click', () => {
                showExhibitionSlide(idx);
            });
            thumbStrip.appendChild(thumb);
        });

        // Event listeners
        document.getElementById('tour-close-btn').addEventListener('click', closeVirtualExhibition);
        document.getElementById('tour-prev-btn').addEventListener('click', () => showExhibitionSlide(currentTourIndex - 1));
        document.getElementById('tour-next-btn').addEventListener('click', () => showExhibitionSlide(currentTourIndex + 1));

        document.getElementById('tour-flute-toggle-btn').addEventListener('click', function () {
            toggleAmbientFlute();
        });

        document.getElementById('tour-play-pause-btn').addEventListener('click', toggleTourAutoplay);

        // Pronounce button on placard
        document.getElementById('tour-pronounce-btn').addEventListener('click', function () {
            const currentItem = exhibitionGallery[currentTourIndex];
            if (currentItem && currentItem.vocab) {
                playIndigenousPronunciation(currentItem.vocab);
            }
        });

        // Inspect Texture button
        document.getElementById('tour-inspect-zoom-btn').addEventListener('click', function () {
            const currentItem = exhibitionGallery[currentTourIndex];
            if (currentItem && currentItem.vocab) {
                openTextureZoomModal(currentItem.vocab);
            }
        });

        // Audio guide story narrator
        document.getElementById('tour-narrate-btn').addEventListener('click', function () {
            const currentItem = exhibitionGallery[currentTourIndex];
            if (currentItem) {
                const textToSpeak = `${currentItem.title}, from ${currentItem.state}. ${currentItem.story}`;
                speakIndigenousWord(textToSpeak);
            }
        });

        // Keyboard arrow navigation
        document.addEventListener('keydown', (e) => {
            if (overlay.classList.contains('active')) {
                if (e.key === 'ArrowRight') showExhibitionSlide(currentTourIndex + 1);
                if (e.key === 'ArrowLeft') showExhibitionSlide(currentTourIndex - 1);
                if (e.key === 'Escape') closeVirtualExhibition();
            }
        });
    }

    function showExhibitionSlide(index) {
        if (index < 0) index = exhibitionGallery.length - 1;
        if (index >= exhibitionGallery.length) index = 0;
        currentTourIndex = index;

        const item = exhibitionGallery[currentTourIndex];
        const img = document.getElementById('tour-current-img');

        img.src = item.img;
        document.getElementById('tour-form-badge').textContent = item.form;
        document.getElementById('tour-state-badge').textContent = item.state;
        document.getElementById('tour-title').textContent = item.title;
        document.getElementById('tour-artist').textContent = `Master Artisan: ${item.artist}`;
        document.getElementById('tour-story').textContent = item.story;
        document.getElementById('tour-curator-quote').textContent = item.curatorQuote;
        document.getElementById('tour-progress-info').textContent = `Exhibit ${currentTourIndex + 1} of ${exhibitionGallery.length} • ${item.form}`;

        // Update active thumbnail
        document.querySelectorAll('.exhibition-thumb-item').forEach((th, idx) => {
            th.classList.toggle('active', idx === currentTourIndex);
        });

        // Retrigger placard animation
        const placard = document.getElementById('tour-placard');
        placard.style.animation = 'none';
        placard.offsetHeight; // trigger reflow
        placard.style.animation = 'fadeInSlide 0.4s ease-out forwards';
    }

    function toggleTourAutoplay() {
        tourIsAutoplaying = !tourIsAutoplaying;
        const btn = document.getElementById('tour-play-pause-btn');
        if (tourIsAutoplaying) {
            btn.textContent = '⏸';
            btn.title = 'Pause Slideshow';
            tourAutoplayInterval = setInterval(() => {
                showExhibitionSlide(currentTourIndex + 1);
            }, 6500);
        } else {
            btn.textContent = '▶';
            btn.title = 'Autoplay Slideshow';
            clearInterval(tourAutoplayInterval);
        }
    }

    function openVirtualExhibition(startIdx = 0) {
        initVirtualExhibition();
        const overlay = document.getElementById('virtual-exhibition-overlay');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';

        showExhibitionSlide(startIdx);

        // Auto-start calming flute soundscape
        toggleAmbientFlute(true);
    }

    function closeVirtualExhibition() {
        const overlay = document.getElementById('virtual-exhibition-overlay');
        if (overlay) overlay.classList.remove('active');
        document.body.style.overflow = '';

        clearInterval(tourAutoplayInterval);
        tourIsAutoplaying = false;
        const btn = document.getElementById('tour-play-pause-btn');
        if (btn) btn.textContent = '▶';

        // Pause ambient flute
        toggleAmbientFlute(false);

        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
        }
    }

    window.openVirtualExhibition = openVirtualExhibition;

    // ----------------------------------------------------
    // 5. Automatic Page Wire-up on DOM Ready
    // ----------------------------------------------------
    document.addEventListener('DOMContentLoaded', function () {
        // Wire up all buttons with data-open-tour
        document.querySelectorAll('[data-open-tour], .btn-open-virtual-tour').forEach(el => {
            el.addEventListener('click', function (e) {
                e.preventDefault();
                openVirtualExhibition(0);
            });
        });

        // Wire up all buttons with data-open-zoom
        document.querySelectorAll('[data-open-zoom]').forEach(el => {
            el.addEventListener('click', function (e) {
                e.preventDefault();
                const artForm = this.getAttribute('data-open-zoom') || 'warli';
                openTextureZoomModal(artForm);
            });
        });

        // Wire up vocabulary speaker clicks
        document.querySelectorAll('.vocab-audio-tag, .vocab-speaker-btn').forEach(el => {
            el.addEventListener('click', function (e) {
                e.stopPropagation();
                const word = this.getAttribute('data-word') || this.textContent.replace('🔊', '').trim();
                playIndigenousPronunciation(word);
            });
        });
    });
})();
