// NFC Landing Page Dynamic Functionality
class ReviewLandingPage {
    constructor() {
        this.urlParams = new URLSearchParams(window.location.search);
        this.businessName = this.urlParams.get('business') || 'our business';
        this.logoUrl = this.urlParams.get('logo');
        this.reviewUrl = this.urlParams.get('review');
        this.socialLinks = {
            facebook: this.urlParams.get('facebook'),
            instagram: this.urlParams.get('instagram'),
            twitter: this.urlParams.get('twitter'),
            website: this.urlParams.get('website')
        };
        
        console.log('URL Parameters loaded:', {
            business: this.businessName,
            logo: this.logoUrl,
            review: this.reviewUrl,
            social: this.socialLinks
        });
    }
    
    init() {
        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                this.performUpdates();
            });
        } else {
            this.performUpdates();
        }
    }
    
    performUpdates() {
        this.updateBusinessName();
        this.updateLogo();
        this.updateSocialLinks();
        this.setupFormHandling();
        this.setupFormValidation();
        console.log('All updates completed');
    }
    
    updateBusinessName() {
        const headline = document.getElementById('businessHeadline');
        if (headline) {
            const newText = `Thanks for visiting ${this.businessName}! Leave us a review`;
            headline.textContent = newText;
            console.log('Updated business name to:', this.businessName);
            console.log('Headline text set to:', newText);
        } else {
            console.error('Headline element not found');
        }
    }
    
    updateLogo() {
        const logoContainer = document.getElementById('businessLogo');
        if (this.logoUrl && logoContainer) {
            console.log('Loading logo from:', this.logoUrl);
            logoContainer.classList.add('logo-loading');
            
            const img = document.createElement('img');
            img.src = this.logoUrl;
            img.alt = `${this.businessName} logo`;
            img.style.width = '100%';
            img.style.height = '100%';
            img.style.objectFit = 'cover';
            img.style.borderRadius = '50%';
            
            img.onload = () => {
                logoContainer.innerHTML = '';
                logoContainer.appendChild(img);
                logoContainer.classList.remove('logo-loading');
                console.log('Logo loaded successfully');
            };
            
            img.onerror = () => {
                logoContainer.classList.remove('logo-loading');
                console.warn('Failed to load logo:', this.logoUrl);
            };
        } else if (this.logoUrl) {
            console.error('Logo container not found');
        }
    }
    
    updateSocialLinks() {
        const socialLinksContainer = document.getElementById('socialLinks');
        let hasVisibleLinks = false;
        
        console.log('Updating social links:', this.socialLinks);
        
        Object.entries(this.socialLinks).forEach(([platform, url]) => {
            const linkElement = document.getElementById(`${platform}Link`);
            console.log(`Processing ${platform}:`, { url, element: !!linkElement });
            
            if (linkElement) {
                if (url && url.trim()) {
                    linkElement.href = url;
                    linkElement.style.display = 'flex';
                    linkElement.target = '_blank';
                    linkElement.rel = 'noopener noreferrer';
                    hasVisibleLinks = true;
                    console.log(`✓ Enabled ${platform} link:`, url);
                } else {
                    linkElement.style.display = 'none';
                    console.log(`✗ Hidden ${platform} link (no URL)`);
                }
            } else {
                console.error(`Social link element not found: ${platform}Link`);
            }
        });
        
        if (socialLinksContainer) {
            if (hasVisibleLinks) {
                socialLinksContainer.style.display = 'flex';
                console.log('Social links container shown');
            } else {
                socialLinksContainer.style.display = 'none';
                console.log('Social links container hidden (no links)');
            }
        } else {
            console.error('Social links container not found');
        }
    }
    
    setupFormHandling() {
        const form = document.getElementById('reviewForm');
        if (form) {
            // Remove existing listeners to prevent duplicates
            form.removeEventListener('submit', this.handleFormSubmitBound);
            
            // Bind the method to preserve 'this' context
            this.handleFormSubmitBound = (e) => {
                e.preventDefault();
                this.handleFormSubmit(e);
            };
            
            form.addEventListener('submit', this.handleFormSubmitBound);
            console.log('Form submit handler attached');
        } else {
            console.error('Form element not found');
        }
    }
    
    setupFormValidation() {
        const nameInput = document.getElementById('customerName');
        const emailInput = document.getElementById('customerEmail');
        
        [nameInput, emailInput].forEach(input => {
            if (input) {
                input.addEventListener('blur', () => this.validateField(input));
                input.addEventListener('input', () => this.clearFieldError(input));
                input.addEventListener('focus', () => this.clearFieldError(input));
            }
        });
        console.log('Form validation handlers attached');
    }
    
    validateField(field) {
        if (!field || !field.value) return false;
        
        const isValid = field.checkValidity() && field.value.trim().length > 0;
        
        if (!isValid) {
            this.showFieldError(field);
        } else {
            this.clearFieldError(field);
        }
        
        return isValid;
    }
    
    showFieldError(field) {
        if (field) {
            field.classList.add('error');
        }
    }
    
    clearFieldError(field) {
        if (field) {
            field.classList.remove('error');
        }
    }
    
    validateForm() {
        const nameInput = document.getElementById('customerName');
        const emailInput = document.getElementById('customerEmail');
        
        let isValid = true;
        
        if (!nameInput || !nameInput.value.trim()) {
            this.showFieldError(nameInput);
            isValid = false;
        }
        
        if (!emailInput || !emailInput.checkValidity() || !emailInput.value.trim()) {
            this.showFieldError(emailInput);
            isValid = false;
        }
        
        console.log('Form validation result:', isValid);
        return isValid;
    }
    
    handleFormSubmit(e) {
        console.log('Form submission started');
        
        if (!this.validateForm()) {
            this.showNotification('Please fill in all required fields correctly.', 'error');
            return;
        }
        
        const nameInput = document.getElementById('customerName');
        const emailInput = document.getElementById('customerEmail');
        const consentCheckbox = document.getElementById('consentCheckbox');
        
        const customerData = {
            name: nameInput ? nameInput.value : '',
            email: emailInput ? emailInput.value : '',
            consent: consentCheckbox ? consentCheckbox.checked : false,
            business: this.businessName,
            timestamp: new Date().toISOString()
        };
        
        console.log('Customer data collected:', customerData);
        
        // Show success notification
        this.showNotification('Thank you! Redirecting to review page...', 'success');
        
        // Update submit button
        const submitBtn = document.querySelector('.submit-btn');
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Processing...';
        }
        
        // Redirect after delay
        setTimeout(() => {
            this.redirectToReview();
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = 'Continue to Review';
            }
        }, 2000);
    }
    
    redirectToReview() {
        let reviewUrl = this.reviewUrl;
        
        if (!reviewUrl || !reviewUrl.trim()) {
            reviewUrl = this.generateDefaultReviewUrl();
        }
        
        console.log('Attempting redirect to:', reviewUrl);
        
        try {
            window.open(reviewUrl, '_blank', 'noopener,noreferrer');
            console.log('Redirect successful');
        } catch (error) {
            console.error('Redirect failed:', error);
            this.showNotification('Unable to open review page. Please try again.', 'error');
        }
    }
    
    generateDefaultReviewUrl() {
        const searchQuery = encodeURIComponent(`${this.businessName} review`);
        return `https://www.google.com/search?q=${searchQuery}`;
    }
    
    showNotification(message, type = 'info') {
        // Remove any existing notifications
        const existingNotifications = document.querySelectorAll('.notification');
        existingNotifications.forEach(n => n.remove());
        
        const notification = document.createElement('div');
        notification.className = `notification notification--${type}`;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        // Force reflow and show notification
        requestAnimationFrame(() => {
            notification.classList.add('show');
        });
        
        // Remove after delay
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 4000); // Slightly longer display time
    }
    
    // Manual refresh method for testing
    refresh() {
        this.performUpdates();
        console.log('Manual refresh completed');
    }
    
    getCollectedData() {
        return {
            businessName: this.businessName,
            logoUrl: this.logoUrl,
            reviewUrl: this.reviewUrl,
            socialLinks: this.socialLinks,
            urlParams: Object.fromEntries(this.urlParams)
        };
    }
}

// Initialize the application
let reviewLandingPage = null;

function initializeApp() {
    console.log('Initializing NFC Landing Page...');
    reviewLandingPage = new ReviewLandingPage();
    reviewLandingPage.init();
    
    // Expose globally for debugging
    window.reviewLandingPage = reviewLandingPage;
    
    // Add interactive enhancements
    addInteractiveEnhancements();
    
    console.log('Application initialized successfully');
    console.log('Debug commands: reviewLandingPage.getCollectedData(), reviewLandingPage.refresh()');
}

function addInteractiveEnhancements() {
    // Add keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && e.target && e.target.matches && e.target.matches('input:not([type="submit"])')) {
            const form = e.target.closest('form');
            if (form) {
                const inputs = form.querySelectorAll('input:not([type="hidden"]):not([type="checkbox"])');
                const currentIndex = Array.from(inputs).indexOf(e.target);
                const nextInput = inputs[currentIndex + 1];
                
                if (nextInput) {
                    nextInput.focus();
                } else {
                    const submitBtn = form.querySelector('.submit-btn');
                    if (submitBtn) {
                        submitBtn.click();
                    }
                }
            }
        }
    });
    
    // Add visual feedback for form interactions
    const formInputs = document.querySelectorAll('.form-input');
    formInputs.forEach(input => {
        input.addEventListener('focus', () => {
            const formGroup = input.closest('.form-group');
            if (formGroup) {
                formGroup.style.transform = 'scale(1.02)';
            }
        });
        
        input.addEventListener('blur', () => {
            const formGroup = input.closest('.form-group');
            if (formGroup) {
                formGroup.style.transform = 'scale(1)';
            }
        });
    });
    
    // Log URL parameters for debugging
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.toString()) {
        console.log('Current URL Parameters:', Object.fromEntries(urlParams));
    } else {
        console.log('No URL parameters detected');
        console.log('Test with: ?business=Test%20Coffee&facebook=https://facebook.com&review=https://google.com');
    }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
} else {
    initializeApp();
}