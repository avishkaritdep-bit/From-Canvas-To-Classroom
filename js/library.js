// Art Library Interactive Features
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('search');
    const regionFilter = document.getElementById('region-filter');
    const themeFilter = document.getElementById('theme-filter');
    const artCards = document.querySelectorAll('.art-card');

    // Enhanced search functionality
    function filterCards() {
        const searchTerm = searchInput.value.toLowerCase();
        const selectedRegion = regionFilter.value;
        const selectedTheme = themeFilter.value;

        artCards.forEach((card, index) => {
            const title = card.querySelector('h3').textContent.toLowerCase();
            const location = card.querySelector('.location').textContent.toLowerCase();
            const description = card.querySelector('.description').textContent.toLowerCase();
            const region = card.dataset.region;
            const theme = card.dataset.theme;

            const matchesSearch = title.includes(searchTerm) || 
                                location.includes(searchTerm) || 
                                description.includes(searchTerm);
            const matchesRegion = !selectedRegion || region === selectedRegion;
            const matchesTheme = !selectedTheme || theme === selectedTheme;

            if (matchesSearch && matchesRegion && matchesTheme) {
                card.style.display = 'block';
                card.style.animation = `slideInUp 0.6s ease-out ${index * 0.1}s both`;
            } else {
                card.style.display = 'none';
            }
        });
    }

    // Add event listeners
    searchInput.addEventListener('input', filterCards);
    regionFilter.addEventListener('change', filterCards);
    themeFilter.addEventListener('change', filterCards);

    // Preview button functionality
    document.querySelectorAll('.preview-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const card = this.closest('.art-card');
            const title = card.querySelector('h3').textContent;
            
            // Create preview modal
            const modal = document.createElement('div');
            modal.className = 'preview-modal';
            modal.innerHTML = `
                <div class="modal-content">
                    <button class="close-modal">&times;</button>
                    <h3>${title}</h3>
                    <div class="preview-animation">
                        <div class="loading-spinner"></div>
                        <p>Loading preview...</p>
                    </div>
                </div>
            `;
            
            document.body.appendChild(modal);
            modal.style.display = 'flex';
            
            // Close modal functionality
            modal.querySelector('.close-modal').addEventListener('click', () => {
                modal.remove();
            });
            
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.remove();
                }
            });
        });
    });

    // Add hover sound effect (optional)
    artCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            // Add subtle hover sound if audio is enabled
            card.style.transform = 'translateY(-10px) rotateY(5deg)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) rotateY(0)';
        });
    });
});