/**
 * LAXICA - Core Interaction Engine v2.0
 * Approach: Precision Interactions, Mouse-Driven Micro-Dynamics
 */

document.addEventListener('DOMContentLoaded', () => {

    // 1. Refined Splash Loader
    const loader = document.getElementById('loader');
    setTimeout(() => {
        if (loader) {
            loader.style.opacity = '0';
            setTimeout(() => loader.style.display = 'none', 800);
        }
    }, 1500);

    // 2. High-Precision Scroll Progress
    const progress = document.getElementById('scroll-progress');
    window.addEventListener('scroll', () => {
        const h = document.documentElement;
        const b = document.body;
        const st = 'scrollTop';
        const sh = 'scrollHeight';
        const percent = (h[st] || b[st]) / ((h[sh] || b[sh]) - h.clientHeight) * 100;
        if (progress) progress.style.width = percent + '%';
    });

    // 3. Apple-Grade Scroll Reveal
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { 
        threshold: 0.1, 
        rootMargin: "0px 0px -100px 0px" 
    });

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    // 4. Stagger Delays Injection
    document.querySelectorAll('.stagger-parent').forEach(parent => {
        parent.querySelectorAll('.stagger-item').forEach((item, i) => {
            item.style.transitionDelay = `${(i + 1) * 0.1}s`;
        });
    });

    // 5. Dynamic Navbar & Mobile Menu
    const nav = document.querySelector('header');
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = menuToggle.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.setAttribute('data-lucide', 'x');
            } else {
                icon.setAttribute('data-lucide', 'menu');
            }
            lucide.createIcons();
        });

        // Close menu on link click
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                menuToggle.querySelector('i').setAttribute('data-lucide', 'menu');
                lucide.createIcons();
            });
        });
    }

    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // 6. Smooth Scroll with Offset
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const id = link.getAttribute('href');
            if (id === '#') return;
            const target = document.querySelector(id);
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 7. Cursor Aura / Magnetic Effect (Optional, for high-end feel)
    // This adds a subtle glow that follows the cursor on cards
    const cards = document.querySelectorAll('.glow-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            card.style.setProperty('--x', `${x}px`);
            card.style.setProperty('--y', `${y}px`);
        });
    });

});

// Inject Glow CSS for Mouse Move
const auraStyle = document.createElement('style');
auraStyle.textContent = `
    .glow-card::before {
        content: '';
        position: absolute;
        inset: 0;
        background: radial-gradient(400px circle at var(--x) var(--y), rgba(226, 55, 68, 0.12), transparent 40%);
        opacity: 0;
        transition: opacity 0.3s var(--expo-out);
        pointer-events: none;
    }
    .glow-card:hover::before {
        opacity: 1;
    }
`;
document.head.appendChild(auraStyle);
