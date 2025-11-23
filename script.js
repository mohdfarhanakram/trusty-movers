/* ==========================================================================
   Trusty Movers - Main JavaScript
   ========================================================================== */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // =========================================================================
    // Navigation Toggle (Mobile)
    // =========================================================================
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
        
        // Close menu when clicking on a nav link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
                navMenu.classList.remove('active');
            }
        });
    }
    
    // =========================================================================
    // Sticky Header
    // =========================================================================
    const header = document.getElementById('header');
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.08)';
        }
        
        lastScroll = currentScroll;
    });
    
    // =========================================================================
    // Smooth Scroll for Anchor Links
    // =========================================================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && document.querySelector(href)) {
                e.preventDefault();
                const target = document.querySelector(href);
                const headerHeight = header.offsetHeight;
                const targetPosition = target.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // =========================================================================
    // Scroll to Top Button
    // =========================================================================
    const scrollTopBtn = document.getElementById('scrollTop');
    
    if (scrollTopBtn) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                scrollTopBtn.classList.add('visible');
            } else {
                scrollTopBtn.classList.remove('visible');
            }
        });
        
        scrollTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // =========================================================================
    // Price Calculator
    // =========================================================================
    const priceCalculatorForm = document.getElementById('priceCalculator');
    const calculatorResult = document.getElementById('calculatorResult');
    const priceEstimate = document.getElementById('priceEstimate');
    
    if (priceCalculatorForm) {
        priceCalculatorForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const moveType = document.getElementById('moveType').value;
            const distance = document.getElementById('distance').value;
            const packing = document.getElementById('packing').checked;
            const dismantling = document.getElementById('dismantling').checked;
            const handyman = document.getElementById('handyman').checked;
            const storage = document.getElementById('storage').checked;
            
            // Base prices in AED
            const basePrices = {
                'studio': { min: 800, max: 1200 },
                '1bed': { min: 1200, max: 1800 },
                '2bed': { min: 1800, max: 2500 },
                '3bed': { min: 2500, max: 3500 },
                'villa': { min: 4000, max: 6000 },
                'large-villa': { min: 6000, max: 10000 },
                'office-small': { min: 1500, max: 2500 },
                'office-medium': { min: 3000, max: 5000 },
                'office-large': { min: 5000, max: 10000 }
            };
            
            // Distance multipliers
            const distanceMultipliers = {
                'local': 1,
                'city': 1.3,
                'intercity': 1.6
            };
            
            // Additional service costs
            const additionalCosts = {
                packing: 400,
                dismantling: 300,
                handyman: 250,
                storage: 500
            };
            
            if (!moveType || !distance) {
                showNotification('Please select move type and distance', 'error');
                return;
            }
            
            let minPrice = basePrices[moveType].min * distanceMultipliers[distance];
            let maxPrice = basePrices[moveType].max * distanceMultipliers[distance];
            
            // Add additional services
            if (packing) {
                minPrice += additionalCosts.packing;
                maxPrice += additionalCosts.packing;
            }
            if (dismantling) {
                minPrice += additionalCosts.dismantling;
                maxPrice += additionalCosts.dismantling;
            }
            if (handyman) {
                minPrice += additionalCosts.handyman;
                maxPrice += additionalCosts.handyman;
            }
            if (storage) {
                minPrice += additionalCosts.storage;
                maxPrice += additionalCosts.storage;
            }
            
            // Round to nearest 100
            minPrice = Math.round(minPrice / 100) * 100;
            maxPrice = Math.round(maxPrice / 100) * 100;
            
            // Display result
            priceEstimate.textContent = `AED ${minPrice.toLocaleString()} - AED ${maxPrice.toLocaleString()}`;
            priceCalculatorForm.style.display = 'none';
            calculatorResult.style.display = 'block';
            
            // Scroll to result
            calculatorResult.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
    }
    
    // Reset calculator
    window.resetCalculator = function() {
        priceCalculatorForm.reset();
        priceCalculatorForm.style.display = 'block';
        calculatorResult.style.display = 'none';
    };
    
    // =========================================================================
    // Contact Form with Firebase Integration
    // =========================================================================
    const contactForm = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');
    const successMessage = document.getElementById('successMessage');
    
    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            // Basic validation
            if (!validateForm()) {
                return;
            }
            
            // Show loading state
            submitBtn.classList.add('loading');
            submitBtn.disabled = true;
            
            try {
                // Get reCAPTCHA token
                const recaptchaToken = await executeRecaptcha();
                
                if (!recaptchaToken) {
                    throw new Error('reCAPTCHA verification failed');
                }
                
                // Prepare form data
                const formData = {
                    fullName: document.getElementById('fullName').value.trim(),
                    phone: document.getElementById('phone').value.trim(),
                    email: document.getElementById('email').value.trim(),
                    serviceType: document.getElementById('serviceType').value,
                    movingFrom: document.getElementById('movingFrom').value.trim(),
                    movingTo: document.getElementById('movingTo').value.trim(),
                    movingDate: document.getElementById('movingDate').value || 'Not specified',
                    message: document.getElementById('message').value.trim() || 'No additional details',
                    timestamp: new Date().toISOString(),
                    userAgent: navigator.userAgent,
                    recaptchaToken: recaptchaToken
                };
                
                // Sanitize data
                const sanitizedData = sanitizeFormData(formData);
                
                // Save to Firebase
                await saveToFirebase(sanitizedData);
                
                // Show success message
                contactForm.style.display = 'none';
                successMessage.style.display = 'flex';
                
                // Send notification email (you can implement this with Firebase Cloud Functions)
                // await sendNotificationEmail(sanitizedData);
                
                showNotification('Thank you! We will contact you soon.', 'success');
                
            } catch (error) {
                console.error('Form submission error:', error);
                showNotification('Something went wrong. Please try again or contact us directly.', 'error');
            } finally {
                submitBtn.classList.remove('loading');
                submitBtn.disabled = false;
            }
        });
    }
    
    // Form validation
    function validateForm() {
        const fullName = document.getElementById('fullName').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const email = document.getElementById('email').value.trim();
        const serviceType = document.getElementById('serviceType').value;
        const movingFrom = document.getElementById('movingFrom').value.trim();
        const movingTo = document.getElementById('movingTo').value.trim();
        
        // Name validation
        if (fullName.length < 3) {
            showNotification('Please enter your full name', 'error');
            document.getElementById('fullName').focus();
            return false;
        }
        
        // Phone validation
        const phoneRegex = /^[\d\s\+\-\(\)]+$/;
        if (!phoneRegex.test(phone) || phone.length < 8) {
            showNotification('Please enter a valid phone number', 'error');
            document.getElementById('phone').focus();
            return false;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showNotification('Please enter a valid email address', 'error');
            document.getElementById('email').focus();
            return false;
        }
        
        // Service type validation
        if (!serviceType) {
            showNotification('Please select a service type', 'error');
            document.getElementById('serviceType').focus();
            return false;
        }
        
        // Location validation
        if (movingFrom.length < 3) {
            showNotification('Please enter your current location', 'error');
            document.getElementById('movingFrom').focus();
            return false;
        }
        
        if (movingTo.length < 3) {
            showNotification('Please enter your destination', 'error');
            document.getElementById('movingTo').focus();
            return false;
        }
        
        return true;
    }
    
    // Execute reCAPTCHA
    function executeRecaptcha() {
        return new Promise((resolve, reject) => {
            if (typeof grecaptcha === 'undefined') {
                // reCAPTCHA not loaded, proceed anyway
                console.warn('reCAPTCHA not loaded');
                resolve('no-recaptcha');
                return;
            }
            
            try {
                grecaptcha.ready(function() {
                    grecaptcha.execute('YOUR_RECAPTCHA_SITE_KEY', { action: 'submit' })
                        .then(function(token) {
                            resolve(token);
                        })
                        .catch(function(error) {
                            console.error('reCAPTCHA error:', error);
                            reject(error);
                        });
                });
            } catch (error) {
                console.error('reCAPTCHA execution error:', error);
                resolve('recaptcha-error');
            }
        });
    }
    
    // Sanitize form data to prevent XSS
    function sanitizeFormData(data) {
        const sanitized = {};
        for (const key in data) {
            if (typeof data[key] === 'string') {
                sanitized[key] = sanitizeString(data[key]);
            } else {
                sanitized[key] = data[key];
            }
        }
        return sanitized;
    }
    
    // Sanitize string
    function sanitizeString(str) {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }
    
    // Save to Firebase
    async function saveToFirebase(data) {
        try {
            if (!window.firebaseDatabase || !window.firebaseRef || !window.firebasePush || !window.firebaseSet) {
                throw new Error('Firebase not initialized');
            }
            
            const database = window.firebaseDatabase;
            const enquiriesRef = window.firebaseRef(database, 'enquiries');
            const newEnquiryRef = window.firebasePush(enquiriesRef);
            
            await window.firebaseSet(newEnquiryRef, data);
            
            console.log('Data saved to Firebase successfully');
            return true;
        } catch (error) {
            console.error('Firebase save error:', error);
            throw error;
        }
    }
    
    // Reset contact form
    window.resetContactForm = function() {
        contactForm.reset();
        contactForm.style.display = 'block';
        successMessage.style.display = 'none';
    };
    
    // =========================================================================
    // Notification System
    // =========================================================================
    function showNotification(message, type = 'info') {
        // Remove existing notifications
        const existingNotifications = document.querySelectorAll('.notification');
        existingNotifications.forEach(notif => notif.remove());
        
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-icon">${type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ'}</span>
                <span class="notification-message">${message}</span>
            </div>
            <button class="notification-close" onclick="this.parentElement.remove()">×</button>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            z-index: 10000;
            display: flex;
            align-items: center;
            gap: 1rem;
            animation: slideIn 0.3s ease-out;
            max-width: 400px;
        `;
        
        document.body.appendChild(notification);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease-out';
            setTimeout(() => notification.remove(), 300);
        }, 5000);
    }
    
    // Add notification animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
        
        .notification-content {
            display: flex;
            align-items: center;
            gap: 0.75rem;
            flex: 1;
        }
        
        .notification-icon {
            font-size: 1.25rem;
            font-weight: bold;
        }
        
        .notification-close {
            background: transparent;
            border: none;
            color: white;
            font-size: 1.5rem;
            cursor: pointer;
            padding: 0;
            width: 24px;
            height: 24px;
            display: flex;
            align-items: center;
            justify-content: center;
            opacity: 0.8;
            transition: opacity 0.2s;
        }
        
        .notification-close:hover {
            opacity: 1;
        }
        
        @media (max-width: 768px) {
            .notification {
                right: 10px;
                left: 10px;
                max-width: calc(100% - 20px);
            }
        }
    `;
    document.head.appendChild(style);
    
    // =========================================================================
    // Form Input Enhancement
    // =========================================================================
    
    // Phone number formatting
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            // Allow only numbers, spaces, +, -, (, )
            this.value = this.value.replace(/[^\d\s\+\-\(\)]/g, '');
        });
    }
    
    // Email lowercase
    const emailInput = document.getElementById('email');
    if (emailInput) {
        emailInput.addEventListener('blur', function() {
            this.value = this.value.toLowerCase().trim();
        });
    }
    
    // Moving date - set minimum date to today
    const movingDateInput = document.getElementById('movingDate');
    if (movingDateInput) {
        const today = new Date().toISOString().split('T')[0];
        movingDateInput.setAttribute('min', today);
    }
    
    // =========================================================================
    // Lazy Loading for Images
    // =========================================================================
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
    
    // =========================================================================
    // Animate on Scroll
    // =========================================================================
    const animateElements = document.querySelectorAll('.service-card, .feature-card, .testimonial-card');
    
    if ('IntersectionObserver' in window) {
        const animateObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '0';
                    entry.target.style.transform = 'translateY(30px)';
                    
                    setTimeout(() => {
                        entry.target.style.transition = 'all 0.6s ease-out';
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, 100);
                    
                    animateObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        
        animateElements.forEach(el => animateObserver.observe(el));
    }
    
    // =========================================================================
    // Performance Monitoring
    // =========================================================================
    if ('PerformanceObserver' in window) {
        // Monitor Core Web Vitals
        const observer = new PerformanceObserver((list) => {
            for (const entry of list.getEntries()) {
                console.log(`${entry.name}: ${entry.value}`);
            }
        });
        
        try {
            observer.observe({ entryTypes: ['measure', 'navigation'] });
        } catch (e) {
            console.warn('Performance monitoring not supported');
        }
    }
    
    // =========================================================================
    // Anti-Bot Measures (Additional to reCAPTCHA)
    // =========================================================================
    
    // Honeypot field (invisible to users, visible to bots)
    const honeypot = document.createElement('input');
    honeypot.type = 'text';
    honeypot.name = 'website';
    honeypot.style.display = 'none';
    honeypot.tabIndex = -1;
    honeypot.autocomplete = 'off';
    
    if (contactForm) {
        contactForm.appendChild(honeypot);
        
        // Check honeypot on submit
        contactForm.addEventListener('submit', function(e) {
            if (honeypot.value !== '') {
                e.preventDefault();
                console.warn('Bot detected via honeypot');
                showNotification('Form submission failed. Please try again.', 'error');
                return false;
            }
        });
    }
    
    // Time-based validation (forms filled too quickly are likely bots)
    const formLoadTime = Date.now();
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            const submitTime = Date.now();
            const timeDiff = (submitTime - formLoadTime) / 1000; // in seconds
            
            if (timeDiff < 3) {
                e.preventDefault();
                console.warn('Form submitted too quickly');
                showNotification('Please take a moment to review your information.', 'error');
                return false;
            }
        });
    }
    
    // =========================================================================
    // Console Welcome Message
    // =========================================================================
    console.log('%c🚚 Trusty Movers Transport', 'color: #005BEA; font-size: 24px; font-weight: bold;');
    console.log('%cProfessional Moving Services in UAE', 'color: #666; font-size: 14px;');
    console.log('%cWebsite developed with ❤️ for seamless user experience', 'color: #999; font-size: 12px;');
    
});

// =========================================================================
// Service Worker Registration (Optional - for PWA features)
// =========================================================================
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment to enable service worker
        // navigator.serviceWorker.register('/sw.js')
        //     .then(registration => console.log('SW registered:', registration))
        //     .catch(error => console.log('SW registration failed:', error));
    });
}
