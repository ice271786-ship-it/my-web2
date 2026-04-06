// script.js - COMPLETE dealership functionality
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚗 Elite Auto - Script loaded!');

    // 1. SMOOTH SCROLLING (Home, Inventory links)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // 2. CTA "Browse Inventory" button (index.html)
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector('#inventory');
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }

    // 3. BACK TO INVENTORY BUTTON (car1.html, car2.html, etc.)
    document.querySelectorAll('.btn-back').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            window.location.href = 'index.html';  // GO TO HOMEPAGE
        });
    });

    // 4. HERO SLIDESHOW (index.html only)
    const slides = document.querySelectorAll('.hero-slide');
    if (slides.length > 0) {
        let currentSlide = 0;
        function nextSlide() {
            slides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add('active');
        }
        setInterval(nextSlide, 5000);  // 5 seconds
    }

    // 5. TEST DRIVE FORM (car detail pages)
    const testDriveForms = document.querySelectorAll('#testDriveForm');
    testDriveForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const submitBtn = this.querySelector('.submit-btn');
            const originalText = submitBtn.innerHTML;
            
            // Show loading
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Scheduling...';
            submitBtn.disabled = true;
            
            // Simulate server response
            setTimeout(() => {
                alert('🎉 Test drive booked!\n\nWe\'ll call you within 1 hour.');
                closeModal();
                this.reset();
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 2000);
        });
    });

    // 6. CONTACT FORM (contact.html)
    const contactForm = document.querySelector('#contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const submitBtn = this.querySelector('.submit-btn');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                alert('📧 Message sent!\n\nWe\'ll reply within 24 hours.');
                this.reset();
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 2000);
        });
    }

    // 7. MODAL FUNCTIONS (test drive modals)
    window.scheduleTestDrive = function() {
        const modal = document.getElementById('testDriveModal');
        if (modal) modal.style.display = 'flex';
    };

    window.closeModal = function() {
        const modal = document.getElementById('testDriveModal');
        if (modal) modal.style.display = 'none';
    };

    window.contactSales = function() {
        window.location.href = 'tel:+14155550123';
    };

    // 8. Close modal on outside click
    window.onclick = function(event) {
        const modal = document.getElementById('testDriveModal');
        if (event.target === modal) {
            closeModal();
        }
    };

    // 9. Set min date to tomorrow (test drive forms)
    const dateInputs = document.querySelectorAll('#tdDate');
    dateInputs.forEach(input => {
        input.min = new Date(new Date().getTime() + 24*60*60*1000).toISOString().split('T')[0];
    });
});










// INSIDE your script.js (in DOMContentLoaded):
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number[data-target]');
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const increment = target / 100;
        let current = 0;
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.floor(current) + '+';
                setTimeout(updateCounter, 25);
            } else {
                counter.textContent = target + '+';
            }
        };
        updateCounter();
    });
}

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            statsObserver.unobserve(entry.target);
        }
    });
});

const statsSection = document.querySelector('#stats');
if (statsSection) {
    statsObserver.observe(statsSection);
}