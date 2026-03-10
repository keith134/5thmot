// ==== ENHANCED NIGHT THEME ANIMATIONS ====

// Create dynamic stars on load
function createDynamicStars() {
    const starsContainer = document.querySelector('.stars');
    for (let i = 0; i < 100; i++) {
        const star = document.createElement('div');
        star.className = 'dynamic-star';
        star.style.width = Math.random() * 3 + 'px';
        star.style.height = star.style.width;
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.backgroundColor = '#fff';
        star.style.position = 'absolute';
        star.style.borderRadius = '50%';
        star.style.opacity = Math.random() * 0.7 + 0.3;
        star.style.animation = `twinkle ${Math.random() * 3 + 2}s ease-in-out infinite`;
        star.style.boxShadow = `0 0 ${Math.random() * 10 + 5}px rgba(255, 107, 157, ${Math.random() * 0.5 + 0.2})`;
        starsContainer.appendChild(star);
    }
}

// Add glow effect to text elements
function addGlowEffect() {
    const glowElements = document.querySelectorAll('.hero-title, .section-title, .dedication-title');
    glowElements.forEach(el => {
        el.style.textShadow = `
            0 0 10px rgba(231, 76, 140, 0.3),
            0 0 20px rgba(255, 107, 157, 0.2),
            0 0 30px rgba(231, 76, 140, 0.1)
        `;
    });
}

// Scroll Reveal Animation
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-' + (entry.target.classList.contains('fade-in-left') ? 'left' : 'right'));
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe timeline items
document.querySelectorAll('.timeline-item').forEach((item, index) => {
    if (index % 2 === 0) {
        item.classList.add('fade-in-left');
    } else {
        item.classList.add('fade-in-right');
    }
    observer.observe(item);
});

// Celebrate Button - Falling Hearts with Enhanced Effects
const celebrationBtn = document.getElementById('celebrationBtn');
const heartsContainer = document.getElementById('heartsContainer');

celebrationBtn.addEventListener('click', function() {
    createHearts();
    createPulseEffect(event);
});

function createHearts() {
    const heartEmojis = ['❤️', '💕', '💖', '💗', '💝'];
    
    for (let i = 0; i < 40; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'falling-heart';
            heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
            heart.style.left = Math.random() * 100 + '%';
            heart.style.animationDuration = (2 + Math.random() * 2) + 's';
            heart.style.animationDelay = Math.random() * 0.3 + 's';
            heart.style.filter = `drop-shadow(0 0 ${Math.random() * 10 + 5}px rgba(231, 76, 140, 0.6))`;
            
            heartsContainer.appendChild(heart);
            
            setTimeout(() => heart.remove(), 4000);
        }, i * 40);
    }
}

// Pulse effect on button click
function createPulseEffect(event) {
    const pulse = document.createElement('div');
    pulse.style.cssText = `
        position: fixed;
        left: ${event.clientX}px;
        top: ${event.clientY}px;
        width: 20px;
        height: 20px;
        background: radial-gradient(circle, rgba(231, 76, 140, 0.8) 0%, transparent 70%);
        border-radius: 50%;
        pointer-events: none;
        z-index: 1000;
        animation: pulsate 0.8s ease-out forwards;
    `;
    document.body.appendChild(pulse);
    setTimeout(() => pulse.remove(), 800);
}

// Smooth scroll to sections
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Enhanced parallax effect on scroll
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    
    // Parallax for hero section
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
    
    // Update background glow based on scroll
    const glowIntensity = Math.min(scrolled / 500, 1);
    const body = document.body;
    body.style.boxShadow = `inset 0 0 ${glowIntensity * 100}px rgba(231, 76, 140, ${glowIntensity * 0.05})`;
});

// Add more interactivity - floating animation on hover
const messageCards = document.querySelectorAll('.message-card');
messageCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.animation = 'none';
        setTimeout(() => {
            this.style.animation = '';
        }, 10);
        createCardGlow(this);
    });
});

// Create glow effect around cards on hover
function createCardGlow(card) {
    const rect = card.getBoundingClientRect();
    const glow = document.createElement('div');
    glow.style.cssText = `
        position: fixed;
        top: ${rect.top}px;
        left: ${rect.left}px;
        width: ${rect.width}px;
        height: ${rect.height}px;
        background: radial-gradient(ellipse, rgba(231, 76, 140, 0.2) 0%, transparent 70%);
        border-radius: 20px;
        pointer-events: none;
        z-index: -1;
        filter: blur(20px);
        animation: fadeInUp 0.3s ease-out;
    `;
    card.appendChild(glow);
    setTimeout(() => glow.remove(), 1000);
}

// Animate numbers counting up
function animateValue(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        element.textContent = Math.floor(progress * (end - start) + start);
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Page load animations
window.addEventListener('load', function() {
    createDynamicStars();
    addGlowEffect();
    document.body.style.opacity = '1';
    
    // Trigger initial animations
    setTimeout(() => {
        createSubtleHearts();
    }, 500);
});

function createSubtleHearts() {
    const heartEmojis = ['💕', '💖', '✨'];
    
    for (let i = 0; i < 8; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'falling-heart';
            heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
            heart.style.left = Math.random() * 100 + '%';
            heart.style.fontSize = '20px';
            heart.style.animationDuration = (5 + Math.random() * 3) + 's';
            heart.style.opacity = '0.4';
            heart.style.filter = `drop-shadow(0 0 5px rgba(231, 76, 140, 0.4))`;
            
            document.getElementById('heartsContainer').appendChild(heart);
            
            setTimeout(() => heart.remove(), 8000);
        }, i * 300);
    }
}

// Add keyboard navigation
document.addEventListener('keydown', function(event) {
    if (event.key === 'ArrowDown') {
        window.scrollBy({ top: 200, behavior: 'smooth' });
    } else if (event.key === 'ArrowUp') {
        window.scrollBy({ top: -200, behavior: 'smooth' });
    }
});

// Mobile touch handling
let touchStartY = 0;
document.addEventListener('touchstart', (e) => {
    touchStartY = e.touches[0].clientY;
});

document.addEventListener('touchend', (e) => {
    const touchEndY = e.changedTouches[0].clientY;
    if (touchStartY - touchEndY > 50) {
        window.scrollBy({ top: 200, behavior: 'smooth' });
    } else if (touchEndY - touchStartY > 50) {
        window.scrollBy({ top: -200, behavior: 'smooth' });
    }
});

// Emoji rain on special occasions
function triggerEmojiRain() {
    const emojis = ['❤️', '💕', '💖', '💗', '💝', '✨', '🌹'];
    
    for (let i = 0; i < 60; i++) {
        setTimeout(() => {
            const elem = document.createElement('div');
            elem.className = 'falling-heart';
            elem.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            elem.style.left = Math.random() * 100 + '%';
            elem.style.animationDuration = (3 + Math.random() * 2) + 's';
            elem.style.fontSize = (Math.random() * 30 + 20) + 'px';
            elem.style.filter = `drop-shadow(0 0 ${Math.random() * 15 + 5}px rgba(231, 76, 140, 0.7))`;
            
            document.getElementById('heartsContainer').appendChild(elem);
            
            setTimeout(() => elem.remove(), 5500);
        }, i * 25);
    }
}

// Easter egg: Type special message
let secretCode = '';
const secretSequence = 'iloveher';
document.addEventListener('keydown', (e) => {
    secretCode += e.key.toLowerCase();
    secretCode = secretCode.slice(-secretSequence.length);
    
    if (secretCode === secretSequence) {
        triggerEmojiRain();
        showHiddenMessage();
        secretCode = '';
    }
});

function showHiddenMessage() {
    const message = document.createElement('div');
    message.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, rgba(26, 42, 74, 0.9) 0%, rgba(45, 27, 78, 0.9) 100%);
        padding: 60px 40px;
        border-radius: 20px;
        box-shadow: 0 20px 80px rgba(231, 76, 140, 0.4), inset 0 0 30px rgba(255, 107, 157, 0.1);
        z-index: 10000;
        text-align: center;
        animation: slideInUp 0.5s ease-out;
        max-width: 500px;
        border: 2px solid rgba(231, 76, 140, 0.4);
        backdrop-filter: blur(10px);
    `;
    
    message.innerHTML = `
        <h2 style="color: #ff6b9d; font-size: 28px; margin-bottom: 20px; font-family: 'Playfair Display', serif;">
            💕 You Found It! 💕
        </h2>
        <p style="color: #e0e0e0; font-size: 16px; line-height: 1.8; margin-bottom: 20px;">
            This secret message is just for you. <br><br>
            Thank you for being the strongest, kindest, and most loving person. <br><br>
            You mean everything to me. Every moment with you is precious. ❤️
        </p>
        <button onclick="this.parentElement.remove()" style="
            padding: 12px 40px;
            background: linear-gradient(135deg, #e74c8c 0%, #ff6b9d 100%);
            color: white;
            border: none;
            border-radius: 25px;
            cursor: pointer;
            font-weight: 600;
            transition: all 0.3s ease;
            box-shadow: 0 5px 20px rgba(231, 76, 140, 0.3);
        " onmouseover="this.style.transform='scale(1.05)'; this.style.boxShadow='0 8px 30px rgba(231, 76, 140, 0.5)'" 
        onmouseout="this.style.transform='scale(1)'; this.style.boxShadow='0 5px 20px rgba(231, 76, 140, 0.3)'">
            Close
        </button>
    `;
    
    document.body.appendChild(message);
    
    setTimeout(() => {
        if (message.parentElement) {
            message.remove();
        }
    }, 6000);
}

// Add CSS animations to document
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translate(-50%, 50%);
        }
        to {
            opacity: 1;
            transform: translate(-50%, -50%);
        }
    }
    
    @keyframes pulsate {
        0% {
            width: 20px;
            height: 20px;
            opacity: 1;
        }
        100% {
            width: 100px;
            height: 100px;
            opacity: 0;
        }
    }
    
    @keyframes shimmer {
        0%, 100% {
            opacity: 0.5;
        }
        50% {
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);

// Add active state to buttons with enhanced effects
document.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.08)';
        this.style.filter = 'drop-shadow(0 0 20px rgba(231, 76, 140, 0.5))';
    });
    
    btn.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
        this.style.filter = 'drop-shadow(0 0 10px rgba(231, 76, 140, 0.3))';
    });
});

// Console Easter Egg with enhanced styling
console.log('%c❤️ HAPPY 5TH MONTHSARY! ❤️', 'color: #ff6b9d; font-size: 24px; font-weight: bold; text-shadow: 0 0 10px rgba(231, 76, 140, 0.5);');
console.log('%c⭐ Night Theme Activated ⭐', 'color: #e74c8c; font-size: 18px; font-weight: bold;');
console.log('%cThis website is made with all my love. Check out the special message by typing "iloveher" on your keyboard!', 'color: #ff6b9d; font-size: 14px;');
console.log('%cTo the person reading this - you are loved and appreciated more than words can express. Every moment with you is special. 💕', 'color: #e74c8c; font-size: 12px; font-style: italic;');

// Mouse tracking for ambient glow effect
document.addEventListener('mousemove', (e) => {
    // Create subtle sparkles on mouse movement (limited for performance)
    if (Math.random() > 0.95) {
        const sparkle = document.createElement('div');
        sparkle.style.cssText = `
            position: fixed;
            left: ${e.clientX}px;
            top: ${e.clientY}px;
            width: 8px;
            height: 8px;
            background: radial-gradient(circle, rgba(255, 107, 157, 0.8) 0%, transparent 70%);
            border-radius: 50%;
            pointer-events: none;
            animation: sparkleFloat 1s ease-out forwards;
            z-index: 999;
        `;
        document.body.appendChild(sparkle);
        setTimeout(() => sparkle.remove(), 1000);
    }
});

// Add sparkle animation
const sparkleStyle = document.createElement('style');
sparkleStyle.textContent = `
    @keyframes sparkleFloat {
        0% {
            opacity: 1;
            transform: translate(0, 0) scale(1);
        }
        100% {
            opacity: 0;
            transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) scale(0);
        }
    }
`;
document.head.appendChild(sparkleStyle);

// Preload animations
window.addEventListener('DOMContentLoaded', function() {
    // Trigger scroll reveal on load for visible elements
    const allElements = document.querySelectorAll('.fade-in, .fade-in-up, .fade-in-down, .fade-in-left, .fade-in-right');
    allElements.forEach(el => {
        const observerInitial = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                }
            });
        });
        observerInitial.observe(el);
    });
});

// Cursor particle effect on hover of special elements with enhanced effects
document.querySelectorAll('.hero-title, .section-title, .dedication-title').forEach(el => {
    el.addEventListener('mousemove', function(e) {
        const particle = document.createElement('span');
        particle.textContent = '✨';
        particle.style.cssText = `
            position: fixed;
            left: ${e.clientX}px;
            top: ${e.clientY}px;
            pointer-events: none;
            font-size: 24px;
            animation: particleFloat ${Math.random() * 1.5 + 0.8}s ease-out forwards;
            z-index: 999;
            filter: drop-shadow(0 0 5px rgba(231, 76, 140, 0.6));
        `;
        document.body.appendChild(particle);
        setTimeout(() => particle.remove(), 2000);
    });
});

// Add particle float animation
const particleStyle = document.createElement('style');
particleStyle.textContent = `
    @keyframes particleFloat {
        0% {
            opacity: 1;
            transform: translate(0, 0) scale(1);
        }
        100% {
            opacity: 0;
            transform: translate(${Math.random() * 200 - 100}px, -100px) scale(0);
        }
    }
`;
document.head.appendChild(particleStyle);

// Enhanced Memory Section Animations
function enhanceMemoryCard() {
    const memoryCard = document.querySelector('.memory-card');
    const memoryImage = document.querySelector('.memory-image');
    const memoryContent = document.querySelector('.memory-content');
    
    if (!memoryCard) return;
    
    // Add glow on hover
    memoryCard.addEventListener('mouseenter', function() {
        if (memoryImage) {
            const glow = document.createElement('div');
            glow.style.cssText = `
                position: absolute;
                inset: -10px;
                background: radial-gradient(circle, rgba(231, 76, 140, 0.2) 0%, transparent 70%);
                border-radius: 25px;
                pointer-events: none;
                z-index: -1;
                filter: blur(20px);
                animation: fadeInUp 0.3s ease-out;
            `;
            memoryCard.appendChild(glow);
            setTimeout(() => glow.remove(), 1000);
        }
    });
    
    // Add sparkles when image is hovered
    if (memoryImage) {
        memoryImage.addEventListener('mousemove', (e) => {
            if (Math.random() > 0.85) {
                const sparkle = document.createElement('div');
                const rect = memoryImage.getBoundingClientRect();
                sparkle.style.cssText = `
                    position: fixed;
                    left: ${e.clientX}px;
                    top: ${e.clientY}px;
                    font-size: 20px;
                    pointer-events: none;
                    animation: sparkleFloat 0.8s ease-out forwards;
                    z-index: 999;
                `;
                sparkle.textContent = '✨';
                document.body.appendChild(sparkle);
                setTimeout(() => sparkle.remove(), 800);
            }
        });
        
        // Add heart sparkles on click
        memoryImage.addEventListener('click', function() {
            const rect = memoryImage.getBoundingClientRect();
            for (let i = 0; i < 8; i++) {
                setTimeout(() => {
                    const heart = document.createElement('div');
                    const angle = (i / 8) * Math.PI * 2;
                    const distance = 100;
                    const x = rect.left + rect.width / 2 + Math.cos(angle) * distance;
                    const y = rect.top + rect.height / 2 + Math.sin(angle) * distance;
                    
                    heart.style.cssText = `
                        position: fixed;
                        left: ${x}px;
                        top: ${y}px;
                        font-size: 30px;
                        pointer-events: none;
                        animation: heartBurst 1s ease-out forwards;
                        z-index: 999;
                    `;
                    heart.textContent = '💕';
                    document.body.appendChild(heart);
                    setTimeout(() => heart.remove(), 1000);
                }, i * 50);
            }
        });
    }
}

// Add heart burst animation
const heartBurstStyle = document.createElement('style');
heartBurstStyle.textContent = `
    @keyframes heartBurst {
        0% {
            opacity: 1;
            transform: scale(1) translate(0, 0);
        }
        100% {
            opacity: 0;
            transform: scale(0) translate(var(--tx), var(--ty));
        }
    }
`;
document.head.appendChild(heartBurstStyle);

// Trigger memory card animations on load
window.addEventListener('DOMContentLoaded', function() {
    enhanceMemoryCard();
});

// Scroll reveal for memory card
const memoryObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.animation = 'fadeInUp 1s ease-out';
            memoryObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });

window.addEventListener('load', () => {
    const memoryCard = document.querySelector('.memory-card');
    if (memoryCard) {
        memoryObserver.observe(memoryCard);
    }
    
    // Initialize gallery
    initializeGallery();
});

// Gallery Functionality
function initializeGallery() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            openGalleryModal(index);
        });
    });
}

function openGalleryModal(index) {
    const items = document.querySelectorAll('.gallery-item');
    const item = items[index];
    const img = item.querySelector('img');
    
    // Create backdrop
    const backdrop = document.createElement('div');
    backdrop.className = 'gallery-backdrop';
    
    // Create modal image container
    const modal = document.createElement('div');
    modal.className = 'gallery-modal';
    modal.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 90vw;
        height: 90vh;
        max-width: 800px;
        max-height: 800px;
        z-index: 5000;
        background: linear-gradient(135deg, rgba(26, 42, 74, 0.95) 0%, rgba(45, 27, 78, 0.95) 100%);
        border-radius: 25px;
        border: 3px solid rgba(231, 76, 140, 0.5);
        box-shadow: 0 30px 100px rgba(231, 76, 140, 0.4);
        overflow: hidden;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 20px;
        backdrop-filter: blur(10px);
        animation: slideInUp 0.4s ease-out;
    `;
    
    // Create image element
    const modalImg = document.createElement('img');
    modalImg.src = img.src;
    modalImg.style.cssText = `
        max-width: 100%;
        max-height: 100%;
        object-fit: contain;
        border-radius: 15px;
    `;
    
    // Create close button
    const closeBtn = document.createElement('button');
    closeBtn.innerHTML = '✕';
    closeBtn.style.cssText = `
        position: absolute;
        top: 20px;
        right: 20px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #e74c8c 0%, #ff6b9d 100%);
        color: white;
        border: none;
        border-radius: 50%;
        font-size: 28px;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.3s ease;
        box-shadow: 0 5px 20px rgba(231, 76, 140, 0.4);
        z-index: 5001;
    `;
    
    closeBtn.addEventListener('mouseenter', () => {
        closeBtn.style.transform = 'scale(1.1)';
        closeBtn.style.boxShadow = '0 8px 30px rgba(231, 76, 140, 0.6)';
    });
    
    closeBtn.addEventListener('mouseleave', () => {
        closeBtn.style.transform = 'scale(1)';
        closeBtn.style.boxShadow = '0 5px 20px rgba(231, 76, 140, 0.4)';
    });
    
    closeBtn.addEventListener('click', () => {
        backdrop.remove();
        modal.remove();
    });
    
    // Create navigation
    const navContainer = document.createElement('div');
    navContainer.style.cssText = `
        position: absolute;
        bottom: 20px;
        display: flex;
        gap: 20px;
        z-index: 5001;
    `;
    
    // Previous button
    const prevBtn = document.createElement('button');
    prevBtn.innerHTML = '❮';
    prevBtn.style.cssText = `
        width: 45px;
        height: 45px;
        background: linear-gradient(135deg, #e74c8c 0%, #ff6b9d 100%);
        color: white;
        border: none;
        border-radius: 50%;
        font-size: 24px;
        cursor: pointer;
        transition: all 0.3s ease;
        box-shadow: 0 5px 15px rgba(231, 76, 140, 0.3);
    `;
    
    prevBtn.addEventListener('click', () => {
        backdrop.remove();
        modal.remove();
        const newIndex = (index - 1 + document.querySelectorAll('.gallery-item').length) % document.querySelectorAll('.gallery-item').length;
        openGalleryModal(newIndex);
    });
    
    // Next button
    const nextBtn = document.createElement('button');
    nextBtn.innerHTML = '❯';
    nextBtn.style.cssText = `
        width: 45px;
        height: 45px;
        background: linear-gradient(135deg, #e74c8c 0%, #ff6b9d 100%);
        color: white;
        border: none;
        border-radius: 50%;
        font-size: 24px;
        cursor: pointer;
        transition: all 0.3s ease;
        box-shadow: 0 5px 15px rgba(231, 76, 140, 0.3);
    `;
    
    nextBtn.addEventListener('click', () => {
        backdrop.remove();
        modal.remove();
        const newIndex = (index + 1) % document.querySelectorAll('.gallery-item').length;
        openGalleryModal(newIndex);
    });
    
    navContainer.appendChild(prevBtn);
    navContainer.appendChild(nextBtn);
    
    modal.appendChild(modalImg);
    modal.appendChild(closeBtn);
    modal.appendChild(navContainer);
    
    document.body.appendChild(backdrop);
    document.body.appendChild(modal);
    
    // Close on backdrop click
    backdrop.addEventListener('click', () => {
        backdrop.remove();
        modal.remove();
    });
    
    // Close on escape key
    const handleEscape = (e) => {
        if (e.key === 'Escape') {
            backdrop.remove();
            modal.remove();
            document.removeEventListener('keydown', handleEscape);
        }
    };
    document.addEventListener('keydown', handleEscape);
}

