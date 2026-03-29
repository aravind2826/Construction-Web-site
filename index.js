document.addEventListener('DOMContentLoaded', () => {
    // Initialise Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // Header Scroll Effect
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 80) {
            header.classList.add('shrink');
        } else {
            header.classList.remove('shrink');
        }
    });

    // Dropdown Project Filter Logic
    const projectDropdownLinks = document.querySelectorAll('.dropdown-menu a[data-filter]');
    projectDropdownLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const filterValue = link.getAttribute('data-filter');
            if (filterValue) {
                const filterBtn = document.querySelector(`.filter-btn[data-filter="${filterValue}"]`);
                if (filterBtn) {
                    setTimeout(() => {
                        filterBtn.click();
                    }, 500);
                }
            }
        });
    });

    // Mobile Menu
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileMenuBtn.classList.toggle('open');
        });
    }

    // Intersection Observer for Scroll Animations
    const observerOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    // Select elements to animate
    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) {
        setTimeout(() => {
            heroStats.classList.add('float-animation');
        }, 1500); // Wait for fadeInUp
    }

    const animatedElements = document.querySelectorAll(
        '.service-card, .project-card, .pricing-card, .process-step, .section-header, .about-text, .about-image, .feature-item, .why-stats .box, .cert-item, .review-card'
    );

    animatedElements.forEach((el, index) => {
        // Add base animation class
        el.classList.add('reveal-up');

        // Add staggered delay for grids
        if (el.parentElement.classList.contains('services-grid') ||
            el.parentElement.classList.contains('projects-grid') ||
            el.parentElement.classList.contains('pricing-grid') ||
            el.parentElement.classList.contains('process-timeline')) {
            const indexInParent = Array.from(el.parentElement.children).indexOf(el);
            el.style.transitionDelay = `${indexInParent * 0.15}s`;
        }

        observer.observe(el);
    });

    // Specific left/right animations for about section
    const aboutImg = document.querySelector('.about-image');
    const aboutTxt = document.querySelector('.about-text');

    if (aboutImg) {
        aboutImg.classList.remove('reveal-up');
        aboutImg.classList.add('reveal-left');
        observer.observe(aboutImg);
    }

    if (aboutTxt) {
        aboutTxt.classList.remove('reveal-up');
        aboutTxt.classList.add('reveal-right');
        observer.observe(aboutTxt);
    }

    // Counter Animation
    const stats = document.querySelectorAll('.stat-number');
    const statsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const targetAttr = counter.getAttribute('data-target');
                if (!targetAttr) {
                    observer.unobserve(counter);
                    return;
                }
                const target = parseInt(targetAttr);
                const suffix = counter.getAttribute('data-suffix') || '';

                let count = 0;
                const duration = 2000;
                const increment = target / (duration / 16);

                const updateCount = () => {
                    count += increment;
                    if (count < target) {
                        counter.innerText = Math.ceil(count) + suffix;
                        requestAnimationFrame(updateCount);
                    } else {
                        counter.innerText = target + suffix;
                    }
                }
                updateCount();
                observer.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });

    stats.forEach(stat => statsObserver.observe(stat));

    // Project Filtering Logic
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    if (filterButtons.length > 0 && projectCards.length > 0) {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all buttons
                filterButtons.forEach(b => b.classList.remove('active'));
                // Add active class to clicked button
                btn.classList.add('active');

                const filter = btn.getAttribute('data-filter');

                projectCards.forEach(card => {
                    const category = card.getAttribute('data-category');

                    if (filter === 'all' || category === filter) {
                        card.style.display = 'block';
                        setTimeout(() => {
                            card.classList.remove('fade-out');
                        }, 10);
                    } else {
                        card.classList.add('fade-out');
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 400); // Wait for transition
                    }
                });
            });
        });
    }

    // Modal Logic
    const estimateModal = document.getElementById('estimateModal');
    const openModalBtns = document.querySelectorAll('.cta-button.nav-cta, .hero-cta, .cta-button.primary[href="#contact-cta"]');
    const closeModalBtn = document.querySelector('.close-modal');
    const estimateForm = document.getElementById('estimateForm');

    const toggleModal = (show = true) => {
        if (show) {
            estimateModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        } else {
            estimateModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    }

    openModalBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            toggleModal(true);
        });
    });

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => toggleModal(false));
    }

    window.addEventListener('click', (e) => {
        if (e.target === estimateModal) toggleModal(false);
    });

    if (estimateForm) {
        estimateForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(estimateForm);
            console.log('Form Submitted:', Object.fromEntries(formData));

            // Show success state
            const btn = estimateForm.querySelector('.submit-btn');
            const originalText = btn.innerText;
            btn.innerText = 'Request Sent!';
            btn.style.background = 'var(--secondary-green)';

            setTimeout(() => {
                toggleModal(false);
                estimateForm.reset();
                btn.innerText = originalText;
                btn.style.background = 'var(--primary)';
            }, 2000);
        });
    }
});
