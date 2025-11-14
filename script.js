// ========================================
// MARKETOZE - ADVANCED ANIMATIONS & INTERACTIONS
// ========================================

// Initialize GSAP and ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// ========================================
// DOCUMENT READY
// ========================================

document.addEventListener('DOMContentLoaded', function () {
    console.log('Marketoze Website Loaded Successfully');
    
    initializeAnimations();
    initializeCounters();
    initializeChatbot();
    initializeToastNotifications();
    initializeFormHandling();
    initializeFancybox();
    initializeStickyButtons();
    initializeScrollAnimations();
});

// ========================================
// ANIMATION INITIALIZATION
// ========================================

function initializeAnimations() {
    // Hero Section Animations
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        gsap.from('.fade-in-up', {
            duration: 1,
            y: 30,
            opacity: 0,
            stagger: 0.15,
            ease: 'power3.out'
        });
    }

    // Floating Cards Animation
    gsap.from('.floating-card', {
        duration: 1.2,
        opacity: 0,
        scale: 0.8,
        stagger: 0.2,
        ease: 'back.out'
    });

    // Scroll Animations for Cards
    const cards = document.querySelectorAll('.value-card, .service-card, .portfolio-card, .testimonial-card');
    cards.forEach((card, index) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 80%',
                end: 'top 60%',
                scrub: 1,
                once: true
            },
            duration: 0.8,
            y: 50,
            opacity: 0,
            ease: 'power3.out'
        });
    });

    // Section Title Animation
    const sectionTitles = document.querySelectorAll('.section-title');
    sectionTitles.forEach((title) => {
        gsap.from(title, {
            scrollTrigger: {
                trigger: title,
                start: 'top 80%',
                once: true
            },
            duration: 0.8,
            y: 30,
            opacity: 0,
            ease: 'power3.out'
        });
    });
}

// ========================================
// COUNTER ANIMATION
// ========================================

function initializeCounters() {
    const counters = document.querySelectorAll('.counter');
    let counterStarted = false;

    // Create Intersection Observer for counters
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !counterStarted) {
                counterStarted = true;
                counters.forEach(counter => {
                    const target = parseInt(counter.getAttribute('data-target'));
                    animateCounter(counter, target);
                });
            }
        });
    }, { threshold: 0.5 });

    if (counters.length > 0) {
        counterObserver.observe(counters[0].closest('.hero-stats'));
    }
}

function animateCounter(element, target) {
    let current = 0;
    const increment = target / 50;
    
    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.floor(current);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    };
    
    updateCounter();
}

// ========================================
// CHATBOT FUNCTIONALITY
// ========================================

function initializeChatbot() {
    const chatbotToggle = document.getElementById('chatbotToggle');
    const chatbotWidget = document.getElementById('chatbot');
    const closeChatbot = document.querySelector('.chatbot-close');
    const chatbotSend = document.getElementById('chatbotSend');
    const chatbotInput = document.getElementById('chatbotInput');

    // Toggle Chatbot
    if (chatbotToggle) {
        chatbotToggle.addEventListener('click', function () {
            chatbotWidget.classList.toggle('active');
            if (chatbotWidget.classList.contains('active')) {
                chatbotInput.focus();
            }
        });
    }

    // Close Chatbot
    if (closeChatbot) {
        closeChatbot.addEventListener('click', function () {
            chatbotWidget.classList.remove('active');
        });
    }

    // Send Message
    if (chatbotSend) {
        chatbotSend.addEventListener('click', sendChatbotMessage);
        chatbotInput.addEventListener('keypress', function (e) {
            if (e.key === 'Enter') {
                sendChatbotMessage();
            }
        });
    }
}

function sendChatbotMessage() {
    const chatbotInput = document.getElementById('chatbotInput');
    const chatbotMessages = document.getElementById('chatbotMessages');
    const message = chatbotInput.value.trim();

    if (message) {
        // Add user message
        const userMsg = document.createElement('div');
        userMsg.className = 'message user-message';
        userMsg.innerHTML = `<p>${escapeHtml(message)}</p>`;
        chatbotMessages.appendChild(userMsg);

        // Clear input
        chatbotInput.value = '';

        // Simulate bot response
        setTimeout(() => {
            const botMsg = document.createElement('div');
            botMsg.className = 'message bot-message';
            
            let response = getBotResponse(message.toLowerCase());
            botMsg.innerHTML = `<p>${response}</p>`;
            
            chatbotMessages.appendChild(botMsg);
            chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
        }, 500);

        // Auto scroll
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }
}

function getBotResponse(userMessage) {
    const responses = {
        'services': 'We offer Website Development, SEO Services, Social Media Marketing, and Digital Marketing. Which service are you interested in?',
        'pricing': 'Our plans are: Basic ($20), Balanced ($105), Premium ($199), and Extended ($270). Would you like more details about any plan?',
        'website': 'Our Website Development service includes responsive design, fast loading, SEO-friendly architecture, and mobile optimization.',
        'seo': 'Our SEO Services include keyword research, on-page optimization, link building, and technical SEO to get you ranked #1 on Google.',
        'contact': 'You can reach us at +92 336 9295 295 or mailmarketoze@gmail.com. We\'re available 24/7!',
        'consultation': 'I\'d love to help you get a free consultation! Please provide your details and we\'ll contact you shortly.',
        'payment': 'We have a unique no-advance payment policy. You only pay when you\'re satisfied with our services!',
        'support': 'We provide 24/7 customer support via phone, email, WhatsApp, and live chat. How can we help you?',
        'hi': 'Hello! How can I assist you today? You can ask about our services, pricing, or schedule a consultation.',
        'hello': 'Hi there! Welcome to Marketoze. What can I help you with?',
        'thanks': 'You\'re welcome! Is there anything else I can help you with?',
        'thank you': 'You\'re welcome! Feel free to reach out if you have any other questions.'
    };

    for (let key in responses) {
        if (userMessage.includes(key)) {
            return responses[key];
        }
    }

    return 'That\'s a great question! For more detailed information, please call us at +92 336 9295 295 or email mailmarketoze@gmail.com. We\'re here 24/7 to help! 😊';
}

function handleChatbotReply(message) {
    const chatbotInput = document.getElementById('chatbotInput');
    chatbotInput.value = message;
    const chatbotSend = document.getElementById('chatbotSend');
    chatbotSend.click();
}

function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

// ========================================
// TOASTIFY NOTIFICATIONS
// ========================================

function initializeToastNotifications() {
    // Country data with flags and local businesses
    const countries = [
        { name: 'USA', flag: '🇺🇸', businesses: ['Golden Fitness Gym', 'Sunset Restaurant', 'Beauty Glow Salon', 'Adventure Travel Agency', 'Cozy Coffee Shop', 'Fresh Juice Bar', 'Hair Studio Pro'] },
        { name: 'UK', flag: '🇬🇧', businesses: ['Fitness Elite Gym', 'Tasty Burger Restaurant', 'London Beauty Salon', 'Global Travel Agency', 'Tea House Cafe', 'Organic Smoothie Bar', 'Hair Cutting Studio'] },
        { name: 'Canada', flag: '🇨🇦', businesses: ['Mountain Fitness Gym', 'Italian Restaurant', 'Spa Beauty Salon', 'Travel Dreams Agency', 'Maple Cafe', 'Health Juice Bar', 'Modern Hair Studio'] },
        { name: 'Australia', flag: '🇦🇺', businesses: ['Beach Gym Studio', 'Aussie Grill Restaurant', 'Luxury Beauty Salon', 'Outback Travel Agency', 'Beach Cafe', 'Fresh Juice Bar', 'Premium Hair Salon'] },
        { name: 'Germany', flag: '🇩🇪', businesses: ['Fit Gym Berlin', 'Traditional Restaurant', 'Beauty Care Salon', 'Europe Travel Agency', 'German Bakery Cafe', 'Natural Juice Bar', 'Hair Design Studio'] },
        { name: 'France', flag: '🇫🇷', businesses: ['Paris Fitness Gym', 'French Restaurant', 'Salon de Beauté', 'Voyages Travel Agency', 'Boulangerie Cafe', 'Fruits Juice Bar', 'Coiffure Studio'] },
        { name: 'Japan', flag: '🇯🇵', businesses: ['Tokyo Fitness Gym', 'Ramen Restaurant', 'Beauty Spa Salon', 'Japan Tours Agency', 'Matcha Tea Cafe', 'Smoothie Bar', 'Hair Cutting Salon'] },
        { name: 'India', flag: '🇮🇳', businesses: ['Fit India Gym', 'Rajasthani Restaurant', 'Beauty Parlor', 'Travel India Agency', 'Chai Cafe', 'Fresh Juice Bar', 'Hair Salon'] },
        { name: 'Brazil', flag: '🇧🇷', businesses: ['Rio Fitness Gym', 'Brazilian Churrascaria', 'Salão de Beleza', 'Travel Brasil Agency', 'Acai Cafe', 'Juice Bar Natural', 'Studio de Cabelo'] },
        { name: 'UAE', flag: '🇦🇪', businesses: ['Dubai Fitness Gym', 'Arabian Restaurant', 'Luxury Beauty Salon', 'Emirates Travel Agency', 'Arabic Cafe', 'Fresh Juice Bar', 'Hair Studio Dubai'] },
        { name: 'Pakistan', flag: '🇵🇰', businesses: ['Karachi Fitness Gym', 'Lahore Biryani House', 'Beauty Parlor Islamabad', 'Pakistan Tours Agency', 'Chai House', 'Fresh Juice Corner', 'Hair Salon Multan'] },
        { name: 'Singapore', flag: '🇸🇬', businesses: ['Singapore Gym', 'Hawker Restaurant', 'Beauty Salon Singapore', 'Travel Booking Agency', 'Kopitiam Cafe', 'Juice Bar', 'Hair Studio'] }
    ];

    const firstNames = ['Ahmed', 'Sara', 'Fatima', 'Aisha', 'Zainab', 'Hassan', 'Layla', 'Noor', 'Rajesh', 'Arjun', 'Priya', 'Amit', 'Deepak', 'Ananya', 'Muhammad', 'Ali', 'Omar', 'Yasmin', 'Zahra', 'Ibrahim'];
    const lastNames = ['Hassan', 'Khan', 'Ali', 'Ahmed', 'Ibrahim', 'Hussein', 'Mohammed', 'Abdullah', 'Malik', 'Rahman', 'Sharma', 'Patel', 'Singh', 'Verma', 'Gupta', 'Karim', 'Rashid', 'Noor', 'Saeed', 'Aziz'];
    
    const services = [
        'Website Development package',
        'SEO Optimization service',
        'Social Media Marketing campaign',
        'Digital Marketing strategy',
        'Premium Support plan',
        'Extended hosting package',
        'ChatBot integration',
        'Mobile app development'
    ];

    function createNotification() {
        const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
        const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
        const country = countries[Math.floor(Math.random() * countries.length)];
        const business = country.businesses[Math.floor(Math.random() * country.businesses.length)];
        const service = services[Math.floor(Math.random() * services.length)];

        // Create notification element with HTML content
        const notificationHtml = `
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 10px; width: 100%;">
                <div style="display: flex; align-items: center; gap: 10px; flex: 1;">
                    <i class="fas fa-check-circle" style="font-size: 24px; color: white;"></i>
                    <div>
                        <div style="font-weight: 600; margin-bottom: 2px;">${country.flag} ${firstName} ${lastName}</div>
                        <div style="font-size: 13px; opacity: 0.95;"><strong>${business}</strong> - ${service}</div>
                    </div>
                </div>
                <button id="toast-close-btn" style="
                    background: rgba(255,255,255,0.3);
                    border: none;
                    color: white;
                    width: 28px;
                    height: 28px;
                    border-radius: 50%;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 18px;
                    transition: all 0.2s;
                    flex-shrink: 0;
                " onmouseover="this.style.background='rgba(255,255,255,0.5)'" onmouseout="this.style.background='rgba(255,255,255,0.3)'">
                    ✕
                </button>
            </div>
        `;

        const toast = Toastify({
            text: notificationHtml,
            duration: 5000,
            gravity: "bottom",
            position: "center",
            backgroundColor: "linear-gradient(135deg, #6366f1 0%, #ec4899 100%)",
            stopOnFocus: true,
            className: "custom-toast",
            escapeMarkup: false
        }).showToast();

        // Add close button functionality
        setTimeout(() => {
            const closeBtn = document.getElementById('toast-close-btn');
            if (closeBtn) {
                closeBtn.addEventListener('click', function() {
                    toast.hideToast();
                });
            }
        }, 100);
    }

    // Show notifications every 8 seconds
    setInterval(() => {
        createNotification();
    }, 8000);

    // Initial notification
    setTimeout(() => {
        createNotification();
    }, 3000);
}

// ========================================
// FORM HANDLING
// ========================================

function initializeFormHandling() {
    const contactForm = document.getElementById('contactForm');
    const modalContactForm = document.getElementById('modalContactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            handleFormSubmit(this);
        });
    }

    if (modalContactForm) {
        modalContactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            handleFormSubmit(this);
        });
    }
}

function handleFormSubmit(form) {
    // Get form data
    const formData = new FormData(form);
    
    // Show success toast
    Toastify({
        text: '✅ Thank you for your message! We\'ll get back to you within 24 hours.',
        duration: 5000,
        gravity: "bottom",
        position: "center",
        backgroundColor: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
        stopOnFocus: true
    }).showToast();

    // Reset form
    form.reset();

    // Close modal if it's a modal form
    const modal = form.closest('.modal');
    if (modal) {
        const bootstrapModal = bootstrap.Modal.getInstance(modal);
        if (bootstrapModal) {
            bootstrapModal.hide();
        }
    }

    // Here you would typically send the data to your server
    // Example:
    // fetch('/api/contact', { method: 'POST', body: formData })
    //     .then(response => response.json())
    //     .then(data => console.log('Success:', data))
    //     .catch((error) => console.error('Error:', error));
}

// ========================================
// FANCYBOX INITIALIZATION
// ========================================

function initializeFancybox() {
    Fancybox.bind('[data-fancybox]', {
        on: {
            reveal: (fancybox, $slide) => {
                // Animation on reveal
                gsap.from($slide.$content, {
                    duration: 0.4,
                    opacity: 0,
                    scale: 0.8,
                    ease: 'back.out'
                });
            }
        }
    });
}

// ========================================
// STICKY BUTTONS FUNCTIONALITY
// ========================================

function initializeStickyButtons() {
    // Call Button (Navbar)
    const navCallBtn = document.getElementById('navCallBtn');
    if (navCallBtn) {
        navCallBtn.addEventListener('click', function () {
            callUs();
        });
    }

    // Sticky Call Button
    const stickyCallBtn = document.getElementById('stickyCallBtn');
    if (stickyCallBtn) {
        stickyCallBtn.addEventListener('click', function () {
            callUs();
        });
    }

    // Smooth scroll for contact buttons
    const contactBtns = document.querySelectorAll('[data-bs-toggle="modal"][data-bs-target="#contactModal"]');
    contactBtns.forEach(btn => {
        btn.addEventListener('click', function (e) {
            // Bootstrap will handle modal opening
        });
    });
}

function callUs() {
    window.location.href = 'tel:+923369295295';
}

// ========================================
// SCROLL ANIMATIONS
// ========================================

function initializeScrollAnimations() {
    // Navbar background on scroll
    window.addEventListener('scroll', function () {
        const navbar = document.querySelector('.navbar-gradient');
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.15)';
        } else {
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        }
    });

    // Reveal animation for sections
    const revealElements = document.querySelectorAll('[data-reveal]');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                gsap.from(entry.target, {
                    duration: 0.8,
                    y: 50,
                    opacity: 0,
                    ease: 'power3.out'
                });
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(element => revealObserver.observe(element));
}

// ========================================
// NAVBAR ACTIVE LINK HANDLING
// ========================================

document.addEventListener('DOMContentLoaded', function () {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });

    // Smooth scroll for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        });
    });
});

// ========================================
// HOVER EFFECTS FOR CARDS
// ========================================

document.addEventListener('DOMContentLoaded', function () {
    const interactiveElements = document.querySelectorAll('.hover-lift, .service-card, .portfolio-card, .value-card');

    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', function () {
            gsap.to(this, {
                duration: 0.3,
                y: -10,
                ease: 'power2.out'
            });
        });

        element.addEventListener('mouseleave', function () {
            gsap.to(this, {
                duration: 0.3,
                y: 0,
                ease: 'power2.out'
            });
        });
    });
});

// ========================================
// RESPONSIVE ADJUSTMENTS
// ========================================

function handleResponsive() {
    const isMobile = window.innerWidth < 768;
    const chatbotWidget = document.getElementById('chatbot');

    if (isMobile && chatbotWidget && chatbotWidget.classList.contains('active')) {
        // Adjust for mobile if needed
    }
}

window.addEventListener('resize', handleResponsive);

// ========================================
// PRELOADER (OPTIONAL)
// ========================================

window.addEventListener('load', function () {
    // All resources loaded
    console.log('All resources loaded');
});

// ========================================
// KEYBOARD SHORTCUTS
// ========================================

document.addEventListener('keydown', function (e) {
    // Alt + C to call
    if (e.altKey && e.key === 'c') {
        callUs();
    }

    // Alt + W to open WhatsApp
    if (e.altKey && e.key === 'w') {
        window.open('https://wa.me/923369295295', '_blank');
    }

    // Alt + E to scroll to contact
    if (e.altKey && e.key === 'e') {
        document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    }
});

// ========================================
// LAZY LOADING IMAGES
// ========================================

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}

// ========================================
// UTILITY FUNCTIONS
// ========================================

// Add ripple effect on button clicks
document.addEventListener('click', function (e) {
    if (e.target.classList.contains('btn') || e.target.closest('.btn')) {
        const btn = e.target.classList.contains('btn') ? e.target : e.target.closest('.btn');
        
        const ripple = document.createElement('span');
        ripple.classList.add('ripple');
        
        const rect = btn.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        
        btn.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    }
});

// ========================================
// CONSOLE MESSAGES
// ========================================

console.log('%c🚀 MARKETOZE - Premium Digital Marketing & Web Development', 'color: #6366f1; font-size: 16px; font-weight: bold;');
console.log('%cWebsite: https://marketoze.com', 'color: #ec4899; font-size: 12px;');
console.log('%cPhone: +92 336 9295 295', 'color: #10b981; font-size: 12px;');
console.log('%cEmail: mailmarketoze@gmail.com', 'color: #0ea5e9; font-size: 12px;');
console.log('%cDesigned & Developed by Dilawar Pro ❤️', 'color: #f59e0b; font-size: 12px;');