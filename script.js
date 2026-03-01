// Add scroll effect to navbar
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Simple intersection observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0) scale(1)";
        }
    });
}, observerOptions);

// Add initial styles for animation to product cards and packages
document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll('.product-card, .package-card, .section-header');
    cards.forEach((card, index) => {
        card.style.opacity = "0";
        card.style.transform = "translateY(40px) scale(0.98)";
        card.style.transition = `all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275) ${index * 0.1}s`;
        observer.observe(card);
    });

    // Add reveal-text to hero elements
    const heroElements = document.querySelectorAll('.hero-content > *');
    heroElements.forEach((el, index) => {
        el.classList.add('reveal-text');
        el.style.animationDelay = `${index * 0.15}s`;
    });
});

// Add interaction to buttons
const cartButtons = document.querySelectorAll('.btn-icon');
cartButtons.forEach(btn => {
    btn.addEventListener('click', function () {
        const originalIcon = this.innerHTML;
        this.innerHTML = '<i class="ph ph-check"></i>';
        this.style.background = '#00f0ff';
        this.style.color = '#000';

        setTimeout(() => {
            this.innerHTML = originalIcon;
            this.style.background = '';
            this.style.color = '';
        }, 2000);
    });
});
