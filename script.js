// ============================================
// HoneyBadger Paint Company - JavaScript
// ============================================

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function () {

    // ============================================
    // Mobile Menu Toggle
    // ============================================
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function () {
            navMenu.classList.toggle('active');

            // Animate hamburger menu
            const spans = menuToggle.querySelectorAll('span');
            spans[0].style.transform = navMenu.classList.contains('active')
                ? 'rotate(45deg) translate(7px, 7px)'
                : 'none';
            spans[1].style.opacity = navMenu.classList.contains('active') ? '0' : '1';
            spans[2].style.transform = navMenu.classList.contains('active')
                ? 'rotate(-45deg) translate(7px, -7px)'
                : 'none';
        });
    }

    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                const spans = menuToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    });

    // ============================================
    // Sticky Header on Scroll
    // ============================================
    const header = document.getElementById('header');

    window.addEventListener('scroll', function () {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // ============================================
    // Active Navigation Link
    // ============================================
    const sections = document.querySelectorAll('section[id]');

    function updateActiveNav() {
        const scrollPosition = window.scrollY + 200;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-menu a[href="#${sectionId}"]`);

            if (navLink) {
                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    navLinks.forEach(link => link.classList.remove('active'));
                    navLink.classList.add('active');
                }
            }
        });
    }

    window.addEventListener('scroll', updateActiveNav);

    // ============================================
    // Smooth Scroll for Anchor Links
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');

            // Only prevent default if it's a section link (not just #)
            if (href !== '#' && document.querySelector(href)) {
                e.preventDefault();

                const targetSection = document.querySelector(href);
                const headerOffset = 80;
                const elementPosition = targetSection.offsetTop;
                const offsetPosition = elementPosition - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ============================================
    // Paint Catalog Filter System
    // ============================================
    const filterButtons = document.querySelectorAll('.filter-btn');
    const catalogItems = document.querySelectorAll('.catalog-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', function () {
            const filterValue = this.getAttribute('data-filter');

            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            // Filter catalog items
            catalogItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');

                if (filterValue === 'all') {
                    // Show all items
                    item.style.display = 'block';
                    item.style.animation = 'fadeIn 0.5s ease';
                } else if (itemCategory === filterValue) {
                    // Show matching items
                    item.style.display = 'block';
                    item.style.animation = 'fadeIn 0.5s ease';
                } else {
                    // Hide non-matching items
                    item.style.display = 'none';
                }
            });
        });
    });

    // ============================================
    // Contact Form Handling with WhatsApp Integration
    // ============================================
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // Get form values
            const name = document.getElementById('name').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const email = document.getElementById('email').value.trim();
            const service = document.getElementById('service').value;
            const message = document.getElementById('message').value.trim();

            // Validate required fields
            if (!name || !phone) {
                alert('Please fill in all required fields (Name and Phone Number).');
                return;
            }

            // Validate phone number (basic Indian phone validation)
            const phoneRegex = /^[\+]?[(]?[0-9]{1,4}[)]?[-\s\.]?[(]?[0-9]{1,5}[)]?[-\s\.]?[0-9]{4,6}$/;
            if (!phoneRegex.test(phone)) {
                alert('Please enter a valid phone number.');
                return;
            }

            // Create WhatsApp message
            const whatsappNumber = '917010880890'; // HoneyBadger WhatsApp number
            let whatsappMessage = `Hi HoneyBadger Paints!%0A%0A`;
            whatsappMessage += `*Name:* ${encodeURIComponent(name)}%0A`;
            whatsappMessage += `*Phone:* ${encodeURIComponent(phone)}%0A`;

            if (email) {
                whatsappMessage += `*Email:* ${encodeURIComponent(email)}%0A`;
            }

            whatsappMessage += `*Interested in:* ${encodeURIComponent(getServiceName(service))}%0A`;

            if (message) {
                whatsappMessage += `%0A*Message:*%0A${encodeURIComponent(message)}`;
            }

            // Open WhatsApp with pre-filled message
            const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;
            window.open(whatsappUrl, '_blank');

            // Show success message
            alert('Thank you! You will be redirected to WhatsApp to complete your enquiry.');

            // Reset form
            contactForm.reset();
        });
    }

    // Helper function to get service name
    function getServiceName(serviceValue) {
        const services = {
            'residential': 'Residential Painting',
            'commercial': 'Commercial Painting',
            'consultation': 'Color Consultation',
            'bulk': 'Bulk Order',
            'other': 'Other Enquiry'
        };
        return services[serviceValue] || serviceValue;
    }

    // ============================================
    // Scroll Animations
    // ============================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe catalog items, about features, and other animated elements
    const animatedElements = document.querySelectorAll(
        '.catalog-item, .about-feature, .room-preview-item, .contact-info-item'
    );

    animatedElements.forEach(element => {
        observer.observe(element);
    });

    // ============================================
    // Catalog Item Click - Show Details (Optional Enhancement)
    // ============================================
    catalogItems.forEach(item => {
        item.addEventListener('click', function () {
            const title = this.querySelector('.catalog-item-title').textContent;
            const code = this.querySelector('.catalog-item-code').textContent;

            // Create WhatsApp message for this specific paint
            const whatsappNumber = '917010880890';
            const message = `Hi HoneyBadger Paints!%0A%0AI'm interested in:%0A*${encodeURIComponent(title)}*%0A${encodeURIComponent(code)}%0A%0APlease provide more details.`;
            const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;

            // Open WhatsApp for enquiry
            window.open(whatsappUrl, '_blank');
        });
    });

    // ============================================
    // Performance: Lazy Load Images (Optional)
    // ============================================
    const images = document.querySelectorAll('img[data-src]');

    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));

    // ============================================
    // Add Loading Animation on Page Load
    // ============================================
    window.addEventListener('load', function () {
        document.body.style.opacity = '0';
        setTimeout(() => {
            document.body.style.transition = 'opacity 0.5s ease';
            document.body.style.opacity = '1';
        }, 100);
    });

    // ============================================
    // Console Welcome Message
    // ============================================
    console.log('%cHoneyBadger Paints 🎨', 'font-size: 24px; font-weight: bold; color: #E63946;');
    console.log('%cColour Your World!', 'font-size: 16px; color: #2A9D8F;');
    console.log('Website developed with ❤️ for premium paint experiences.');

});

// ============================================
// Utility Functions
// ============================================

// Debounce function for performance optimization
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function () {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}
