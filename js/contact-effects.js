// Contact Page Surprise Effects
document.addEventListener('DOMContentLoaded', function() {
    // Create floating elements on page load
    setTimeout(createWelcomeSurprise, 1000);
    
    // Add form field animations
    const inputs = document.querySelectorAll('input, textarea, select');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.style.transform = 'scale(1.02)';
            createSparkles(this);
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.style.transform = 'scale(1)';
        });
    });
    
    // Add typing effect to placeholders
    const nameInput = document.getElementById('name');
    if (nameInput) {
        nameInput.addEventListener('input', function() {
            if (this.value.length > 0) {
                createTypingEffect(this);
            }
        });
    }
});

function createWelcomeSurprise() {
    const surpriseElements = ['🎨', '✨', '🌟', '💫', '🎭', '🖌️', '🎪'];
    
    for (let i = 0; i < 8; i++) {
        setTimeout(() => {
            const element = document.createElement('div');
            element.className = 'surprise-element';
            element.textContent = surpriseElements[Math.floor(Math.random() * surpriseElements.length)];
            element.style.left = Math.random() * 100 + '%';
            element.style.animationDelay = Math.random() * 2 + 's';
            document.body.appendChild(element);
            
            setTimeout(() => element.remove(), 3000);
        }, i * 200);
    }
}

function createSurprise(event) {
    event.preventDefault();
    
    // Create success animation
    const button = event.target;
    const originalText = button.innerHTML;
    
    button.innerHTML = '🎉 Sending...';
    button.style.background = 'linear-gradient(135deg, #48bb78, #38a169)';
    
    // Create confetti effect
    createConfetti();
    
    setTimeout(() => {
        button.innerHTML = '✅ Message Sent!';
        createSuccessHearts();
        
        setTimeout(() => {
            button.innerHTML = originalText;
            button.style.background = 'linear-gradient(135deg, #667eea, #764ba2)';
        }, 2000);
    }, 1500);
}

function createHearts(element) {
    const heartsContainer = document.createElement('div');
    heartsContainer.className = 'floating-hearts';
    element.appendChild(heartsContainer);
    
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'heart';
            heart.textContent = '💖';
            heart.style.left = Math.random() * 100 + '%';
            heart.style.animationDelay = Math.random() * 0.5 + 's';
            heartsContainer.appendChild(heart);
            
            setTimeout(() => heart.remove(), 2000);
        }, i * 100);
    }
    
    setTimeout(() => heartsContainer.remove(), 2500);
}

function createSparkles(element) {
    const sparkles = ['✨', '⭐', '🌟', '💫'];
    
    for (let i = 0; i < 3; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            sparkle.style.position = 'absolute';
            sparkle.style.pointerEvents = 'none';
            sparkle.style.fontSize = '1rem';
            sparkle.style.zIndex = '1000';
            sparkle.textContent = sparkles[Math.floor(Math.random() * sparkles.length)];
            
            const rect = element.getBoundingClientRect();
            sparkle.style.left = (rect.left + Math.random() * rect.width) + 'px';
            sparkle.style.top = (rect.top + Math.random() * rect.height) + 'px';
            
            sparkle.style.animation = 'floatUp 1s ease-out forwards';
            document.body.appendChild(sparkle);
            
            setTimeout(() => sparkle.remove(), 1000);
        }, i * 200);
    }
}

function createConfetti() {
    const colors = ['🎨', '🌈', '🎭', '✨', '🎪', '🎨', '🖌️'];
    
    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'surprise-element';
            confetti.textContent = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.fontSize = '1.5rem';
            confetti.style.animationDuration = '2s';
            document.body.appendChild(confetti);
            
            setTimeout(() => confetti.remove(), 2000);
        }, i * 50);
    }
}

function createSuccessHearts() {
    const hearts = ['💖', '💝', '💕', '💗', '💓'];
    
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'surprise-element';
            heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.left = Math.random() * 100 + '%';
            heart.style.animationDuration = '3s';
            document.body.appendChild(heart);
            
            setTimeout(() => heart.remove(), 3000);
        }, i * 100);
    }
}

function createTypingEffect(input) {
    const rect = input.getBoundingClientRect();
    const effect = document.createElement('div');
    effect.textContent = '✍️';
    effect.style.position = 'absolute';
    effect.style.left = (rect.right - 30) + 'px';
    effect.style.top = rect.top + 'px';
    effect.style.fontSize = '1.2rem';
    effect.style.pointerEvents = 'none';
    effect.style.zIndex = '1000';
    effect.style.animation = 'bounce 0.5s ease-out';
    
    document.body.appendChild(effect);
    setTimeout(() => effect.remove(), 500);
}