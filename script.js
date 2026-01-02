// Ticket Prices
const ticketPrices = {
    adult: 45,
    child: 30,
    senior: 35
};

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    // Initialize date picker
    const visitDateInput = document.getElementById('visitDate');
    if (visitDateInput) {
        const today = new Date().toISOString().split('T')[0];
        visitDateInput.setAttribute('min', today);
        visitDateInput.value = today;
    }

    // Initialize calculations
    updateTotal();

    // Setup quantity buttons
    setupQuantityButtons();

    // Setup addon checkboxes
    setupAddonCheckboxes();

    // Setup form submission
    setupFormSubmission();

    // Setup scroll animations
    setupScrollAnimations();

    // Setup smooth scrolling for anchor links
    setupSmoothScrolling();
});

// Setup quantity buttons
function setupQuantityButtons() {
    const qtyButtons = document.querySelectorAll('.qty-btn');
    
    qtyButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const ticketType = this.getAttribute('data-ticket');
            const input = document.getElementById(ticketType + 'Qty');
            if (!input) return;
            
            let currentValue = parseInt(input.value) || 0;
            
            if (this.classList.contains('plus')) {
                currentValue++;
                // Add animation feedback
                this.style.transform = 'scale(0.9)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 150);
            } else if (this.classList.contains('minus') && currentValue > 0) {
                currentValue--;
                // Add animation feedback
                this.style.transform = 'scale(0.9)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 150);
            }
            
            input.value = currentValue;
            updateTotal();
            
            // Animate ticket card
            const ticketCard = input.closest('.ticket-card');
            if (ticketCard && currentValue > 0) {
                ticketCard.style.animation = 'pulse 0.3s ease';
                setTimeout(() => {
                    ticketCard.style.animation = '';
                }, 300);
            }
        });
    });

    // Listen to direct input changes
    const qtyInputs = document.querySelectorAll('[id$="Qty"]');
    qtyInputs.forEach(input => {
        input.addEventListener('change', function() {
            if (this.value < 0) this.value = 0;
            updateTotal();
        });
    });
}

// Setup addon checkboxes
function setupAddonCheckboxes() {
    const addonCheckboxes = document.querySelectorAll('input[name="addons"]');
    
    addonCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            updateTotal();
            
            // Add animation feedback
            const addonContent = this.nextElementSibling;
            if (addonContent) {
                if (this.checked) {
                    addonContent.style.animation = 'scaleIn 0.3s ease';
                }
            }
        });
    });
}

// Update total calculation
function updateTotal() {
    let ticketSubtotal = 0;
    
    // Calculate ticket subtotal
    Object.keys(ticketPrices).forEach(ticketType => {
        const input = document.getElementById(ticketType + 'Qty');
        if (input) {
            const qty = parseInt(input.value) || 0;
            ticketSubtotal += qty * ticketPrices[ticketType];
        }
    });
    
    // Calculate addons total
    let addonsTotal = 0;
    const selectedAddons = document.querySelectorAll('input[name="addons"]:checked');
    selectedAddons.forEach(addon => {
        addonsTotal += parseFloat(addon.getAttribute('data-price'));
    });
    
    // Update display with animation
    const ticketSubtotalEl = document.getElementById('ticketSubtotal');
    const addonsTotalEl = document.getElementById('addonsTotal');
    const totalAmountEl = document.getElementById('totalAmount');
    
    if (ticketSubtotalEl) {
        animateValue(ticketSubtotalEl, ticketSubtotal);
    }
    if (addonsTotalEl) {
        animateValue(addonsTotalEl, addonsTotal);
    }
    if (totalAmountEl) {
        const totalAmount = ticketSubtotal + addonsTotal;
        animateValue(totalAmountEl, totalAmount);
        
        // Add pulse animation to total
        totalAmountEl.style.animation = 'pulse 0.5s ease';
        setTimeout(() => {
            totalAmountEl.style.animation = '';
        }, 500);
    }
}

// Animate value change
function animateValue(element, targetValue) {
    const currentValue = parseFloat(element.textContent.replace('$', '')) || 0;
    const duration = 300;
    const startTime = performance.now();
    
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const current = currentValue + (targetValue - currentValue) * easeOutCubic(progress);
        
        element.textContent = '$' + current.toFixed(2);
        
        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            element.textContent = '$' + targetValue.toFixed(2);
        }
    }
    
    requestAnimationFrame(update);
}

// Easing function
function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
}

// Setup form submission
function setupFormSubmission() {
    const form = document.getElementById('bookingForm');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validate form
        if (!validateForm()) {
            return;
        }
        
        // Check if at least one ticket is selected
        const totalTickets = getTotalTickets();
        if (totalTickets === 0) {
            showAlert('Please select at least one ticket to proceed.', 'warning');
            return;
        }
        
        // Get form data
        const formData = getFormData();
        
        // Store in sessionStorage for confirmation page
        sessionStorage.setItem('bookingData', JSON.stringify(formData));
        
        // Show loading state
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Processing...';
        
        // Simulate processing delay
        setTimeout(() => {
            window.location.href = 'confirmation.html';
        }, 1000);
    });
}

// Validate form
function validateForm() {
    const requiredFields = ['firstName', 'lastName', 'email', 'phone', 'visitDate', 'visitTime'];
    let isValid = true;
    
    requiredFields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (field) {
            if (!field.value.trim()) {
                field.classList.add('is-invalid');
                isValid = false;
            } else {
                field.classList.remove('is-invalid');
            }
        }
    });
    
    // Validate email format
    const email = document.getElementById('email');
    if (email && email.value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.value)) {
            email.classList.add('is-invalid');
            showAlert('Please enter a valid email address.', 'danger');
            isValid = false;
        }
    }
    
    // Validate phone format (basic)
    const phone = document.getElementById('phone');
    if (phone && phone.value) {
        const phoneRegex = /^[\d\s\-\+\(\)]+$/;
        if (!phoneRegex.test(phone.value)) {
            phone.classList.add('is-invalid');
            showAlert('Please enter a valid phone number.', 'danger');
            isValid = false;
        }
    }
    
    if (!isValid) {
        showAlert('Please fill in all required fields correctly.', 'danger');
    }
    
    return isValid;
}

// Get total tickets
function getTotalTickets() {
    let total = 0;
    Object.keys(ticketPrices).forEach(ticketType => {
        const input = document.getElementById(ticketType + 'Qty');
        if (input) {
            const qty = parseInt(input.value) || 0;
            total += qty;
        }
    });
    return total;
}

// Get form data
function getFormData() {
    const selectedAddons = Array.from(document.querySelectorAll('input[name="addons"]:checked'))
        .map(checkbox => ({
            name: checkbox.value,
            price: parseFloat(checkbox.getAttribute('data-price'))
        }));
    
    return {
        firstName: document.getElementById('firstName')?.value || '',
        lastName: document.getElementById('lastName')?.value || '',
        email: document.getElementById('email')?.value || '',
        phone: document.getElementById('phone')?.value || '',
        visitDate: document.getElementById('visitDate')?.value || '',
        visitTime: document.getElementById('visitTime')?.value || '',
        tickets: {
            adult: parseInt(document.getElementById('adultQty')?.value) || 0,
            child: parseInt(document.getElementById('childQty')?.value) || 0,
            senior: parseInt(document.getElementById('seniorQty')?.value) || 0
        },
        addons: selectedAddons,
        ticketSubtotal: parseFloat(document.getElementById('ticketSubtotal')?.textContent.replace('$', '') || '0'),
        addonsTotal: parseFloat(document.getElementById('addonsTotal')?.textContent.replace('$', '') || '0'),
        totalAmount: parseFloat(document.getElementById('totalAmount')?.textContent.replace('$', '') || '0')
    };
}

// Setup scroll animations
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);
    
    // Observe all elements with animate-on-scroll class
    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });
}

// Setup smooth scrolling for anchor links
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const offsetTop = target.offsetTop - 80; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Show alert message
function showAlert(message, type = 'info') {
    // Remove existing alerts
    const existingAlert = document.querySelector('.custom-alert');
    if (existingAlert) {
        existingAlert.remove();
    }
    
    // Create alert element
    const alert = document.createElement('div');
    alert.className = `alert alert-${type} alert-dismissible fade show custom-alert position-fixed top-0 start-50 translate-middle-x mt-5 shadow-lg`;
    alert.style.zIndex = '9999';
    alert.style.minWidth = '300px';
    alert.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(alert);
    
    // Auto dismiss after 5 seconds
    setTimeout(() => {
        if (alert.parentNode) {
            alert.remove();
        }
    }, 5000);
}

// Add parallax effect to hero section
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        const rate = scrolled * 0.5;
        heroSection.style.transform = `translateY(${rate}px)`;
    }
});

// Add loading animation
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
});
