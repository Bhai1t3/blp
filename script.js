// Array of love quotes
const loveQuotes = [
    {
        text: "Love is not just looking at each other, it's looking in the same direction.",
        author: "Unknown"
    },
    {
        text: "The greatest happiness of life is the conviction that we are loved.",
        author: "Victor Hugo"
    },
    {
        text: "Love will always be a leap of faith into the unknown. You can't fake it or force it.",
        author: "David Viscott"
    },
    {
        text: "I am my beloved's, and my beloved is mine.",
        author: "Song of Solomon"
    },
    {
        text: "More than words is all you have to do to make it real.",
        author: "Christina Perri"
    },
    {
        text: "Love never dies, it only grows stronger with time.",
        author: "Unknown"
    },
    {
        text: "In your eyes I found my home, in your heart I found my love.",
        author: "Unknown"
    },
    {
        text: "You are my today and all of my tomorrows.",
        author: "Leo Christopher"
    },
    {
        text: "Love is a friendship set to music.",
        author: "Joseph Campbell"
    },
    {
        text: "Whatever our souls are made of, his and mine are the same.",
        author: "Emily Brontë"
    }
];

// Celebrate Love function with confetti effect
function celebrateLove() {
    createConfetti();
    showNotification("Love is in the air! ❤️💕✨");
}

// Create confetti effect
function createConfetti() {
    const floatingHeartsContainer = document.querySelector('.floating-hearts');
    const hearts = ['❤️', '💕', '💖', '💗', '💓', '💞', '💝'];
    
    for (let i = 0; i < 20; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.fontSize = (1 + Math.random()) + 'rem';
        heart.style.animationDuration = (4 + Math.random() * 3) + 's';
        heart.style.animationDelay = Math.random() * 0.5 + 's';
        
        floatingHeartsContainer.appendChild(heart);
        
        // Remove heart after animation
        setTimeout(() => {
            heart.remove();
        }, 8000);
    }
}

// Get random love quote
function getNewQuote() {
    const randomIndex = Math.floor(Math.random() * loveQuotes.length);
    const quote = loveQuotes[randomIndex];
    
    const quoteText = document.getElementById('quote-text');
    const quoteAuthor = document.getElementById('quote-author');
    
    // Fade out
    quoteText.style.opacity = '0';
    quoteAuthor.style.opacity = '0';
    
    setTimeout(() => {
        quoteText.textContent = `"${quote.text}"`;
        quoteAuthor.textContent = `- ${quote.author}`;
        
        // Fade in
        quoteText.style.opacity = '1';
        quoteAuthor.style.opacity = '1';
    }, 200);
}

// Send message function
function sendMessage() {
    const messageInput = document.getElementById('messageInput');
    const messageText = messageInput.value.trim();
    
    if (messageText === '') {
        showNotification('Please write a message! 💌');
        return;
    }
    
    const messagesList = document.getElementById('messagesList');
    const messageItem = document.createElement('div');
    messageItem.className = 'message-item';
    
    const timestamp = new Date().toLocaleTimeString();
    messageItem.innerHTML = `
        <strong>💕 You:</strong> ${messageText}<br>
        <small style="opacity: 0.8;">at ${timestamp}</small>
    `;
    
    messagesList.insertBefore(messageItem, messagesList.firstChild);
    messageInput.value = '';
    
    showNotification('Message sent with love! 💌');
    createConfetti();
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #ff1493, #ff69b4);
        color: white;
        padding: 1rem 2rem;
        border-radius: 50px;
        box-shadow: 0 4px 15px rgba(255, 20, 147, 0.4);
        z-index: 1000;
        animation: slideIn 0.3s ease;
        font-weight: bold;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add animation for notification removal
const style = document.createElement('style');
style.textContent = `
    @keyframes slideOut {
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }
`;
document.head.appendChild(style);

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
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

// Add keyboard event for sending messages
document.addEventListener('DOMContentLoaded', function() {
    const messageInput = document.getElementById('messageInput');
    if (messageInput) {
        messageInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' && e.ctrlKey) {
                sendMessage();
            }
        });
    }
});

// Mouse follower - creates small hearts where mouse moves
let mouseX = 0;
let mouseY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

// Occasionally create hearts at mouse position
setInterval(() => {
    if (Math.random() > 0.9) {
        const heart = document.createElement('div');
        heart.textContent = '✨';
        heart.style.cssText = `
            position: fixed;
            left: ${mouseX}px;
            top: ${mouseY}px;
            pointer-events: none;
            font-size: 1rem;
            animation: fadeOut 1s ease-out forwards;
            z-index: 999;
        `;
        document.body.appendChild(heart);
        
        setTimeout(() => heart.remove(), 1000);
    }
}, 100);

// Add fadeOut animation
const fadeOutStyle = document.createElement('style');
fadeOutStyle.textContent = `
    @keyframes fadeOut {
        to {
            opacity: 0;
            transform: translateY(-30px);
        }
    }
`;
document.head.appendChild(fadeOutStyle);

// Create ambient background animation
function startAmbientAnimation() {
    setInterval(() => {
        createSmallHearts();
    }, 3000);
}

function createSmallHearts() {
    const floatingHeartsContainer = document.querySelector('.floating-hearts');
    if (!floatingHeartsContainer) return;
    
    const hearts = ['❤️', '💕', '💖'];
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    heart.style.left = Math.random() * 100 + '%';
    heart.style.fontSize = (0.8 + Math.random() * 0.5) + 'rem';
    heart.style.animationDuration = (5 + Math.random() * 3) + 's';
    
    floatingHeartsContainer.appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 9000);
}

// Start ambient animation when page loads
window.addEventListener('load', startAmbientAnimation);

// Add some interactivity to gallery items
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', function() {
        createConfetti();
        showNotification('Love captured! 💕");
    });
});

// Add interactivity to moment cards
document.querySelectorAll('.moment-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.background = 'linear-gradient(135deg, #fff0f5, #ffe4e1)';
    });
    card.addEventListener('mouseleave', function() {
        this.style.background = 'white';
    });
});

console.log('💕 Welcome to Love Paradise! 💕');
