// DOM Elements
const nameInput = document.getElementById('nameInput');
const greetBtn = document.getElementById('greetBtn');
const greetingDisplay = document.getElementById('greeting');
const animationContainer = document.getElementById('animation-container');

// Animation colors
const confettiColors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#6c5ce7', '#a29bfe', '#fd79a8', '#00b894'];
const particleColors = ['#ff6b6b', '#4ecdc4', '#ffeaa7', '#fd79a8', '#a29bfe'];

// State
let isAnimating = false;

// Clear all animations
function clearAnimations() {
    animationContainer.innerHTML = '';
}

// Confetti Animation
function createConfetti() {
    clearAnimations();
    
    const confettiCount = 150;
    
    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.classList.add('confetti');
            
            // Random properties
            const size = Math.random() * 10 + 5;
            const color = confettiColors[Math.floor(Math.random() * confettiColors.length)];
            const left = Math.random() * 100;
            const delay = Math.random() * 0.5;
            const duration = Math.random() * 2 + 2;
            
            confetti.style.width = `${size}px`;
            confetti.style.height = `${size}px`;
            confetti.style.backgroundColor = color;
            confetti.style.left = `${left}%`;
            confetti.style.top = '-20px';
            confetti.style.animationDelay = `${delay}s`;
            confetti.style.animationDuration = `${duration}s`;
            
            // Add some rotation
            confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
            
            animationContainer.appendChild(confetti);
            
            // Remove after animation
            setTimeout(() => {
                if (confetti.parentNode) {
                    confetti.parentNode.removeChild(confetti);
                }
            }, (duration + delay) * 1000);
        }, i * 20);
    }
    
    // Clear container after all confetti finish
    setTimeout(() => {
        clearAnimations();
        isAnimating = false;
    }, 4000);
}

// Party Popper Animation
function createPartyPopper() {
    clearAnimations();
    
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    const particleCount = 100;
    
    for (let i = 0; i < particleCount; i++) {
        setTimeout(() => {
            const particle = document.createElement('div');
            particle.classList.add('party-particle');
            
            // Random properties
            const color = particleColors[Math.floor(Math.random() * particleColors.length)];
            const angle = (Math.PI * 2 * i) / particleCount;
            const velocity = Math.random() * 300 + 200;
            const tx = Math.cos(angle) * velocity;
            const ty = Math.sin(angle) * velocity + 200; // Add downward gravity effect
            
            particle.style.backgroundColor = color;
            particle.style.left = `${centerX}px`;
            particle.style.top = `${centerY}px`;
            particle.style.setProperty('--tx', `${tx}px`);
            particle.style.setProperty('--ty', `${ty}px`);
            
            animationContainer.appendChild(particle);
            
            // Remove after animation
            setTimeout(() => {
                if (particle.parentNode) {
                    particle.parentNode.removeChild(particle);
                }
            }, 2000);
        }, i * 10);
    }
    
    // Clear container after all particles finish
    setTimeout(() => {
        clearAnimations();
        isAnimating = false;
    }, 3000);
}

// Glowing Burst Animation
function createGlowingBurst() {
    clearAnimations();
    
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    const ringCount = 8;
    
    // Create glow center
    const glowCenter = document.createElement('div');
    glowCenter.classList.add('glow-center');
    glowCenter.style.left = `${centerX - 50}px`;
    glowCenter.style.top = `${centerY - 50}px`;
    animationContainer.appendChild(glowCenter);
    
    // Remove center glow after animation
    setTimeout(() => {
        if (glowCenter.parentNode) {
            glowCenter.parentNode.removeChild(glowCenter);
        }
    }, 1000);
    
    // Create expanding rings
    for (let i = 0; i < ringCount; i++) {
        setTimeout(() => {
            const ring = document.createElement('div');
            ring.classList.add('glow-ring');
            
            const color = `hsla(${Math.random() * 360}, 100%, 70%, 0.8)`;
            ring.style.borderColor = color;
            ring.style.left = `${centerX - 300}px`;
            ring.style.top = `${centerY - 300}px`;
            
            animationContainer.appendChild(ring);
            
            // Remove after animation
            setTimeout(() => {
                if (ring.parentNode) {
                    ring.parentNode.removeChild(ring);
                }
            }, 1500);
        }, i * 150);
    }
    
    // Clear container after all rings finish
    setTimeout(() => {
        clearAnimations();
        isAnimating = false;
    }, 2500);
}

// Random Animation Selector
function triggerRandomAnimation() {
    if (isAnimating) return;
    
    isAnimating = true;
    
    const animations = [createConfetti, createPartyPopper, createGlowingBurst];
    const randomIndex = Math.floor(Math.random() * animations.length);
    const selectedAnimation = animations[randomIndex];
    
    selectedAnimation();
}

// Greet Button Handler
function handleGreet() {
    const name = nameInput.value.trim();
    
    if (name) {
        // Update greeting text
        greetingDisplay.textContent = `Welcome ${name}!`;
        
        // Trigger random animation
        triggerRandomAnimation();
        
        // Clear input
        nameInput.value = '';
    } else {
        // Shake animation for empty input
        const card = document.querySelector('.card');
        card.style.animation = 'shake 0.5s ease-in-out';
        
        setTimeout(() => {
            card.style.animation = '';
        }, 500);
        
        // Add shake keyframes dynamically
        if (!document.getElementById('shake-style')) {
            const style = document.createElement('style');
            style.id = 'shake-style';
            style.textContent = `
                @keyframes shake {
                    0%, 100% { transform: translateX(0); }
                    10%, 30%, 50%, 70%, 90% { transform: translateX(-10px); }
                    20%, 40%, 60%, 80% { transform: translateX(10px); }
                }
            `;
            document.head.appendChild(style);
        }
    }
}

// Event Listeners
greetBtn.addEventListener('click', handleGreet);

nameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleGreet();
    }
});

// Focus input on load
window.addEventListener('load', () => {
    nameInput.focus();
});
