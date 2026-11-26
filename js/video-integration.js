// Video Integration for Art Forms
document.addEventListener('DOMContentLoaded', function() {
    // Video player functionality
    const videoPlaceholders = document.querySelectorAll('.video-placeholder');
    
    videoPlaceholders.forEach(placeholder => {
        placeholder.addEventListener('click', function() {
            const artForm = this.dataset.artForm || 'pithora';
            const videoSrc = `videos/animations/${artForm}-animation.mp4`;
            
            // Create video element
            const video = document.createElement('video');
            video.src = videoSrc;
            video.controls = true;
            video.autoplay = true;
            video.style.width = '100%';
            video.style.height = '100%';
            video.style.borderRadius = '10px';
            
            // Replace placeholder with video
            this.innerHTML = '';
            this.appendChild(video);
            
            // Add error handling
            video.addEventListener('error', () => {
                this.innerHTML = `
                    <div class="video-error">
                        <p>🎬 Animation Coming Soon</p>
                        <small>Video will be available once uploaded</small>
                    </div>
                `;
            });
        });
    });
});