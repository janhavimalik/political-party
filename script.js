document.addEventListener('DOMContentLoaded', () => {
    
    // --- Mobile Menu Toggle ---
    const mobileMenuBtn = document.getElementById('mobile-menu');
    const navList = document.querySelector('.nav-list');
    const menuIconBars = document.querySelectorAll('.bar');

    mobileMenuBtn.addEventListener('click', () => {
        navList.classList.toggle('active');
        
        // Simple animation for hamburger to X
        if(navList.classList.contains('active')) {
            menuIconBars[0].style.transform = 'rotate(-45deg) translate(-5px, 6px)';
            menuIconBars[1].style.opacity = '0';
            menuIconBars[2].style.transform = 'rotate(45deg) translate(-5px, -6px)';
        } else {
            menuIconBars[0].style.transform = 'none';
            menuIconBars[1].style.opacity = '1';
            menuIconBars[2].style.transform = 'none';
        }
    });

    // Close menu when link is clicked
    document.querySelectorAll('.nav-list a').forEach(link => {
        link.addEventListener('click', () => {
            navList.classList.remove('active');
            menuIconBars[0].style.transform = 'none';
            menuIconBars[1].style.opacity = '1';
            menuIconBars[2].style.transform = 'none';
        });
    });


    // --- Smooth Scrolling for Anchor Links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70, // Offset for fixed header
                    behavior: 'smooth'
                });
            }
        });
    });


    // --- Scroll Animation Reveal ---
    const revealElements = document.querySelectorAll('.scroll-reveal');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 150;

        revealElements.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                el.classList.add('visible');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    // Trigger once on load
    revealOnScroll();


    // --- Form Validation ---
    const contactForm = document.getElementById('contactForm');
    const formFeedback = document.getElementById('formFeedback');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;
        
        // Field references
        const name = document.getElementById('name');
        const email = document.getElementById('email');
        const message = document.getElementById('message');
        
        // Helper to set error
        const setError = (element, hasError) => {
            const formGroup = element.parentElement;
            if(hasError) {
                formGroup.classList.add('error');
                isValid = false;
            } else {
                formGroup.classList.remove('error');
            }
        };

        // Validate Name
        setError(name, name.value.trim() === '');

        // Validate Email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        setError(email, !emailRegex.test(email.value.trim()));

        // Validate Message
        setError(message, message.value.trim() === '');

        if(isValid) {
            // Simulate form submission
            const btn = contactForm.querySelector('button');
            const originalText = btn.textContent;
            
            btn.textContent = 'TRANSMITTING...';
            btn.disabled = true;

            setTimeout(() => {
                btn.textContent = 'TRANSMISSION COMPLETE';
                btn.style.borderColor = '#00ff00';
                btn.style.color = '#00ff00';
                formFeedback.textContent = "Thank you. Your allegiance has been noted.";
                formFeedback.style.color = 'var(--primary)';
                contactForm.reset();
                
                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.disabled = false;
                    btn.style.borderColor = '';
                    btn.style.color = '';
                    formFeedback.textContent = '';
                }, 3000);
            }, 1500);
        }
    });

    // Glitch Text Effect (Optional enhanced random glitch)
    const glitchTexts = document.querySelectorAll('.glitch');
    glitchTexts.forEach(text => {
        setInterval(() => {
            if(Math.random() > 0.95) {
                text.style.textShadow = '2px 0 var(--accent), -2px 0 var(--primary)';
                setTimeout(() => {
                    text.style.textShadow = 'none';
                }, 100);
            }
        }, 2000);
    });
});
