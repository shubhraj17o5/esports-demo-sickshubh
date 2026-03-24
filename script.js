document.addEventListener("DOMContentLoaded", () => {

    // 0. Live Time Display
    function updateClock() {
        const timeDisplay = document.getElementById('live-time');
        const dateDisplay = document.getElementById('live-date');
        if (!timeDisplay || !dateDisplay) return;
        
        const now = new Date();
        timeDisplay.textContent = now.toLocaleTimeString('en-US', { hour12: true, hour: '2-digit', minute: '2-digit', second: '2-digit' });
        
        const options = { weekday: 'short', month: 'short', day: '2-digit' };
        const dateString = now.toLocaleDateString('en-US', options).toUpperCase().replace(/,/g, '');
        dateDisplay.textContent = dateString;
    }
    updateClock();
    setInterval(updateClock, 1000);
    
    // 1. Cursor Glow Logic
    const glow = document.querySelector('.cursor-glow');
    if (window.innerWidth > 768 && glow) {
        document.addEventListener('mousemove', e => {
            const x = e.clientX;
            const y = e.clientY;
            glow.animate({ left: `${x}px`, top: `${y}px` }, { duration: 500, fill: "forwards" });
        });
    }
    
    // 3. 3D Tilt Effect on Tech Stack
    const tiltElements = document.querySelectorAll('.hover-tilt');
    tiltElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            if (window.innerWidth <= 768) return;
            el.style.transition = 'transform 0.15s ease-out, box-shadow 0.15s ease-out, border-color 0.15s ease-out';
        });

        el.addEventListener('mousemove', e => {
            if (window.innerWidth <= 768) return;
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const xRotation = -((y - rect.height / 2) / rect.height) * 15; 
            const yRotation = ((x - rect.width / 2) / rect.width) * 15;
            el.style.transform = `perspective(1000px) rotateX(${xRotation}deg) rotateY(${yRotation}deg) scale(1.02)`;
            
            const icon = el.querySelector('.icon');
            if(icon) {
                icon.style.transition = 'color 0.15s ease-out';
                icon.style.color = 'var(--accent)';
            }
            el.style.borderColor = 'rgba(255,0,60,0.3)';
            el.style.boxShadow = '0 15px 35px rgba(0,0,0,0.8), 0 0 20px rgba(255, 0, 60, 0.1)';
        });

        el.addEventListener('mouseleave', () => {
            el.style.transition = 'transform 0.6s cubic-bezier(0.165, 0.84, 0.44, 1), box-shadow 0.6s ease, border-color 0.6s ease';
            el.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)`;
            
            const icon = el.querySelector('.icon');
            if(icon) {
                icon.style.transition = 'color 0.6s ease';
                icon.style.color = 'var(--text-secondary)';
            }
            el.style.borderColor = 'rgba(255,255,255,0.05)';
            el.style.boxShadow = 'none';
        });
    });

    // 4. Custom Hover Tooltips for Tech Stack
    // 4. Gear Specs Toggle
    // 4. Gear Hub Expansion Logic
    const gearBtns = document.querySelectorAll('.view-specs-btn');
    gearBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const list = this.previousElementSibling;
            
            // Toggle active class
            list.classList.toggle('active');
            
            // Update button text
            if (list.classList.contains('active')) {
                this.textContent = 'CLOSE SPECS';
            } else {
                this.textContent = 'VIEW SPECS';
            }
        });
    });

    // Socials Expansion Logic
    const socialItems = document.querySelectorAll('.social-item');
    socialItems.forEach(item => {
        item.addEventListener('click', function(e) {
            // Don't toggle if clicking the follow link itself
            if (e.target.classList.contains('social-follow-link')) return;

            // Close others
            socialItems.forEach(other => {
                if (other !== this) other.classList.remove('active');
            });

            // Toggle current
            this.classList.toggle('active');
        });
    });

    // 5. Scroll Reveal Observer with Blur Effect
    const reveals = document.querySelectorAll('.scroll-reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15, rootMargin: "0px 0px -50px 0px" });

    reveals.forEach(reveal => revealObserver.observe(reveal));
    
    // 6. SPA Curtain Transition Routing
    const navLinks = document.querySelectorAll('.nav-links .hover-link, .hero-actions .btn, .navbar .btn-outline[href^="#"], .mobile-only');
    const curtain = document.querySelector('.transition-curtain');
    const allSections = document.querySelectorAll('.page-section');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (!targetId || targetId === '#') return;
            const targetSection = document.querySelector(targetId);
            
            if (!targetSection || targetSection.classList.contains('is-active')) return;
            
            if (curtain) {
                curtain.classList.add('active');
                
                setTimeout(() => {
                    allSections.forEach(s => s.classList.remove('is-active'));
                    targetSection.classList.add('is-active');
                    targetSection.scrollTop = 0;
                    
                    // Re-trigger scroll reveals
                    const reveals = targetSection.querySelectorAll('.scroll-reveal');
                    reveals.forEach(r => {
                        r.classList.remove('active');
                        setTimeout(() => r.classList.add('active'), 100);
                    });
                }, 600);
                
                setTimeout(() => {
                    curtain.classList.remove('active');
                    // Clean URL: Remove trailing hash
                    window.history.replaceState(null, null, ' ');
                }, 1300);
            }
        });
    });

    // 7. Mobile Hamburger Menu
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.querySelector('.nav-links');
    
    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            menuBtn.classList.toggle('active');
            mobileMenu.classList.toggle('active');
        });

        const menuLinks = mobileMenu.querySelectorAll('a');
        menuLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuBtn.classList.remove('active');
                mobileMenu.classList.remove('active');
            });
        });
    }

    // 9. Games - Roster Panel Toggle
    const rosterToggles = document.querySelectorAll('.roster-toggle');
    rosterToggles.forEach(btn => {
        btn.addEventListener('click', () => {
            const rosterId = btn.getAttribute('data-roster');
            const panel = document.getElementById(rosterId);
            
            if (panel) {
                const isOpen = panel.classList.contains('open');
                // Close all panels first
                document.querySelectorAll('.roster-panel').forEach(p => p.classList.remove('open'));
                document.querySelectorAll('.roster-toggle').forEach(b => b.textContent = 'View Roster');
                
                // Toggle clicked one
                if (!isOpen) {
                    panel.classList.add('open');
                    btn.textContent = 'Hide Roster';
                }
            }
        });
    });
});
