// Initialize Lenis for Smooth Scrolling
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    direction: 'vertical',
    gestureDirection: 'vertical',
    smooth: true,
    mouseMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
    infinite: false,
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Custom Cursor Logic
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

if (cursorDot && cursorOutline && window.innerWidth > 768) {
    window.addEventListener('mousemove', (e) => {
        const posX = e.clientX;
        const posY = e.clientY;

        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 500, fill: "forwards" });
    });

    // Hover effect on links and buttons
    const hoverElements = document.querySelectorAll('a, button, .magnetic-btn');
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorOutline.style.width = '60px';
            cursorOutline.style.height = '60px';
            cursorOutline.style.borderColor = 'rgba(157, 78, 221, 0.8)';
            cursorDot.style.backgroundColor = 'rgba(157, 78, 221, 1)';
        });
        el.addEventListener('mouseleave', () => {
            cursorOutline.style.width = '40px';
            cursorOutline.style.height = '40px';
            cursorOutline.style.borderColor = 'rgba(0, 240, 255, 0.5)';
            cursorDot.style.backgroundColor = 'var(--accent-cyan)';
        });
    });
}

// Initial Loading Animation
window.addEventListener('load', () => {
    const tl = gsap.timeline();

    tl.to('#hero-badge', { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" })
      .fromTo('.hero-title', { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power3.out" }, "-=0.4")
      .to('.hero-subtitle', { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }, "-=0.6")
      .to('.hero-cta', { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }, "-=0.6");

    // Floating Elements Animation
    gsap.to('.ai-chip', { y: -20, rotation: 5, duration: 3, repeat: -1, yoyo: true, ease: "sine.inOut" });
    gsap.to('.data-chart', { y: 20, rotation: -10, duration: 4, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 0.5 });
    gsap.to('.python-logo', { y: -15, rotation: 15, duration: 3.5, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 1 });
});

// Scroll Animations

// Navbar Blur Effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.padding = '0.5rem 0';
        navbar.style.background = 'rgba(5, 5, 5, 0.8)';
    } else {
        navbar.style.padding = '1rem 0';
        navbar.style.background = 'rgba(5, 5, 5, 0.6)';
    }
});

// About Section Reveal
gsap.from('.about-text-reveal > *', {
    scrollTrigger: {
        trigger: '#about',
        start: 'top 80%',
    },
    y: 30,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2,
    ease: "power2.out"
});

gsap.from('.about-img-wrapper', {
    scrollTrigger: {
        trigger: '#about',
        start: 'top 80%',
    },
    x: 50,
    opacity: 0,
    duration: 1,
    ease: "power2.out"
});

// Skills Section Reveal
gsap.from('.skill-category', {
    scrollTrigger: {
        trigger: '#skills',
        start: 'top 80%',
    },
    y: 50,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2,
    ease: "power3.out"
});

// Projects Reveal (Alternating)
const projects = document.querySelectorAll('.project-item');
projects.forEach((project, index) => {
    const isEven = index % 2 === 0;
    
    gsap.from(project.querySelector('.project-info'), {
        scrollTrigger: {
            trigger: project,
            start: 'top 80%',
        },
        x: isEven ? -50 : 50,
        opacity: 0,
        duration: 1,
        ease: "power2.out"
    });

    gsap.from(project.querySelector('.project-image'), {
        scrollTrigger: {
            trigger: project,
            start: 'top 80%',
        },
        x: isEven ? 50 : -50,
        opacity: 0,
        duration: 1,
        ease: "power2.out"
    });
});

// Experience Card Reveal
gsap.from('.experience-card', {
    scrollTrigger: {
        trigger: '#experience',
        start: 'top 80%',
    },
    y: 40,
    opacity: 0,
    scale: 0.95,
    duration: 1,
    ease: "power3.out"
});

// Mobile Menu Toggle
const mobileBtn = document.getElementById('mobile-menu-btn');
mobileBtn.addEventListener('click', () => {
    // Simple toggle logic for demo - in production this would animate a fullscreen menu
    alert('Mobile menu toggle');
});

// Magnetic Buttons
const magneticBtns = document.querySelectorAll('.magnetic-btn');
magneticBtns.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        gsap.to(btn, {
            x: x * 0.3,
            y: y * 0.3,
            duration: 0.3,
            ease: "power2.out"
        });
    });
    
    btn.addEventListener('mouseleave', () => {
        gsap.to(btn, {
            x: 0,
            y: 0,
            duration: 0.3,
            ease: "power2.out"
        });
    });
});
