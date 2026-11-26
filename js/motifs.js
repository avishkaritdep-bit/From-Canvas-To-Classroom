// Symbol & Motif Library Search & Filter Engine - From Canvas To Classroom
document.addEventListener('DOMContentLoaded', function () {
    const searchInput = document.getElementById('motif-search');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const motifCards = document.querySelectorAll('.motif-card');
    const motifsGrid = document.getElementById('motifs-grid');

    let currentCategory = 'all';
    let searchQuery = '';

    function filterMotifs() {
        let visibleCount = 0;

        motifCards.forEach(card => {
            const category = card.getAttribute('data-category') || '';
            const art = (card.getAttribute('data-art') || '').toLowerCase();
            const title = (card.querySelector('h3')?.textContent || '').toLowerCase();
            const origin = (card.querySelector('.art-origin')?.textContent || '').toLowerCase();
            const meaning = (card.querySelector('.meaning')?.textContent || '').toLowerCase();

            const matchesCategory = currentCategory === 'all' || category === currentCategory;
            const matchesSearch = !searchQuery || 
                                  title.includes(searchQuery) || 
                                  origin.includes(searchQuery) || 
                                  meaning.includes(searchQuery) || 
                                  art.includes(searchQuery);

            if (matchesCategory && matchesSearch) {
                card.style.display = 'block';
                card.style.animation = 'fadeInUp 0.3s ease-out forwards';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });

        // Show empty state if nothing found
        let noResultsEl = document.getElementById('motifs-no-results');
        if (visibleCount === 0) {
            if (!noResultsEl) {
                noResultsEl = document.createElement('div');
                noResultsEl.id = 'motifs-no-results';
                noResultsEl.style.cssText = 'grid-column: 1 / -1; text-align: center; padding: 3rem 1rem; color: #718096;';
                noResultsEl.innerHTML = `
                    <div style="font-size: 3rem; margin-bottom: 0.5rem;">🔍</div>
                    <h3 style="font-size: 1.3rem; color: #2d3748; margin-bottom: 0.3rem;">No motifs found</h3>
                    <p>Try searching for a different keyword like "horse", "snake", "lotus", or "tree".</p>
                `;
                if (motifsGrid) motifsGrid.appendChild(noResultsEl);
            }
            noResultsEl.style.display = 'block';
        } else if (noResultsEl) {
            noResultsEl.style.display = 'none';
        }
    }

    // Filter Buttons Click
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function () {
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentCategory = this.getAttribute('data-category') || 'all';
            filterMotifs();
        });
    });

    // Search Input
    if (searchInput) {
        searchInput.addEventListener('input', function () {
            searchQuery = this.value.toLowerCase().trim();
            filterMotifs();
        });
    }

    // Add subtle card hover interaction
    motifCards.forEach(card => {
        card.style.cursor = 'pointer';
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-6px)';
            card.style.transition = 'transform 0.25s ease, box-shadow 0.25s ease';
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
        });
    });
});
