/**
 * Kochi Metro Rail Management System - Government Compliant
 * Complete responsive web application with enhanced functionality
 * Author: Government of India - Ministry of Housing and Urban Affairs
 * Version: 2.0.0
 * Compliance: WCAG 2.1 AA, Government of India Web Guidelines
 */

'use strict';

// ===== GLOBAL VARIABLES =====
let currentSlide = 0;
let slideInterval;
let currentTab = 'dashboard';
let currentVerifyTrain = null;
let isInitialized = false;

class CarouselManager {
    constructor() {
        this.currentSlide = 0;
        this.slides = document.querySelectorAll('.slide');
        this.dots = document.querySelectorAll('.dot');
        this.totalSlides = this.slides.length;
        
        if (this.totalSlides > 0) {
            this.init();
        }
    }
    
    init() {
        // Show first slide
        this.showSlide(0);
        
        // Auto-advance slides every 5 seconds
        this.startAutoSlide();
        
        // Add event listeners for navigation
        this.addEventListeners();
    }
    
    showSlide(index) {
        // Hide all slides
        this.slides.forEach(slide => slide.classList.remove('active'));
        this.dots.forEach(dot => dot.classList.remove('active'));
        
        // Show current slide
        if (this.slides[index]) {
            this.slides[index].classList.add('active');
        }
        if (this.dots[index]) {
            this.dots[index].classList.add('active');
        }
        
        this.currentSlide = index;
    }
    
    nextSlide() {
        const next = (this.currentSlide + 1) % this.totalSlides;
        this.showSlide(next);
    }
    
    prevSlide() {
        const prev = (this.currentSlide - 1 + this.totalSlides) % this.totalSlides;
        this.showSlide(prev);
    }
    
    goToSlide(index) {
        this.showSlide(index);
    }
    
    startAutoSlide() {
        this.autoSlideInterval = setInterval(() => {
            this.nextSlide();
        }, 5000);
    }
    
    stopAutoSlide() {
        if (this.autoSlideInterval) {
            clearInterval(this.autoSlideInterval);
        }
    }
    
    addEventListeners() {
        // Previous/Next buttons
        const prevBtn = document.querySelector('.slide-nav.prev');
        const nextBtn = document.querySelector('.slide-nav.next');
        
        if (prevBtn) {
            prevBtn.addEventListener('click', () => this.prevSlide());
        }
        if (nextBtn) {
            nextBtn.addEventListener('click', () => this.nextSlide());
        }
        
        // Dot indicators
        this.dots.forEach((dot, index) => {
            dot.addEventListener('click', () => this.goToSlide(index));
        });
        
        // Pause auto-slide on hover
        const container = document.querySelector('.slideshow-container');
        if (container) {
            container.addEventListener('mouseenter', () => this.stopAutoSlide());
            container.addEventListener('mouseleave', () => this.startAutoSlide());
        }
    }
}

// ===== APPLICATION INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    window.carousel = new CarouselManager();
    initializeApp();
    isInitialized = true;
});

/**
 * Initialize the complete application
 */
function initializeApp() {
    try {
        // Core functionality initialization
        initializeSlideshow();
        initializeNavigation();
        initializeModals();
        initializeNotifications();
        initializeTrainOperations();
        initializeLiveMap();
        initializeThemeToggle();
        initializeVerifyOperations();
        
        // Utility functions
        updateCurrentTime();
        initializeResponsiveFeatures();
        initializeAccessibility();
        initializeFormValidation();
        
        // Update time every minute
        setInterval(updateCurrentTime, 60000);
        
        // Start real-time updates simulation
        setTimeout(simulateRealTimeUpdates, 5000);
        
        // Initialize keyboard shortcuts
        initializeKeyboardShortcuts();
        
        console.log('Kochi Metro Management System initialized successfully');
    } catch (error) {
        console.error('Error initializing application:', error);
        showErrorMessage('Failed to initialize application. Please refresh the page.');
    }
}

// ===== SLIDESHOW FUNCTIONALITY =====
/**
 * Initialize hero slideshow with enhanced accessibility and touch support
 */
function initializeSlideshow() {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.getElementById('prev-slide');
    const nextBtn = document.getElementById('next-slide');
    const slideshowContainer = document.querySelector('.slideshow-container');
    
    if (!slides || slides.length === 0) {
        console.warn('No slides found for slideshow initialization');
        return;
    }
    
    // Auto-rotate slides
    slideInterval = setInterval(nextSlide, 6000);
    
    // Navigation buttons
    if (prevBtn) {
        prevBtn.addEventListener('click', (e) => {
            e.preventDefault();
            prevSlide();
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', (e) => {
            e.preventDefault();
            nextSlide();
        });
    }
    
    // Dot navigation
    dots.forEach((dot, index) => {
        dot.addEventListener('click', (e) => {
            e.preventDefault();
            goToSlide(index);
        });
        
        // Keyboard support for dots
        dot.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                goToSlide(index);
            }
        });
    });
    
    // Pause on hover/focus for accessibility
    if (slideshowContainer) {
        slideshowContainer.addEventListener('mouseenter', pauseSlideshow);
        slideshowContainer.addEventListener('mouseleave', resumeSlideshow);
        slideshowContainer.addEventListener('focusin', pauseSlideshow);
        slideshowContainer.addEventListener('focusout', resumeSlideshow);
    }
    
    // Touch support for mobile
    initializeTouchSupport(slideshowContainer);
    
    // Keyboard navigation
    document.addEventListener('keydown', handleSlideshowKeyboard);
    
    // Initialize first slide
    updateSlideshow();
}

/**
 * Enhanced touch support for slideshow with better error handling
 */
function initializeTouchSupport(container) {
    if (!container) {
        console.warn('No container provided for touch support');
        return;
    }
    
    let startX = 0;
    let startY = 0;
    let endX = 0;
    let endY = 0;
    let isTouch = false;
    
    container.addEventListener('touchstart', (e) => {
        isTouch = true;
        const touch = e.touches[0];
        if (touch) {
            startX = touch.clientX;
            startY = touch.clientY;
        }
    }, { passive: true });
    
    container.addEventListener('touchend', (e) => {
        if (!isTouch) return;
        
        const touch = e.changedTouches[0];
        if (touch) {
            endX = touch.clientX;
            endY = touch.clientY;
            handleSwipe();
        }
        isTouch = false;
    }, { passive: true });
    
    function handleSwipe() {
        const deltaX = endX - startX;
        const deltaY = endY - startY;
        const minSwipeDistance = 50;
        
        // Only handle horizontal swipes that are longer than vertical swipes
        if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > minSwipeDistance) {
            if (deltaX > 0) {
                prevSlide();
            } else {
                nextSlide();
            }
        }
    }
}

/**
 * Enhanced slide navigation with bounds checking and error handling
 */
function nextSlide() {
    const slides = document.querySelectorAll('.slide');
    if (!slides || slides.length === 0) {
        console.warn('No slides available for navigation');
        return;
    }
    
    currentSlide = (currentSlide + 1) % slides.length;
    updateSlideshow();
    announceSlideChange();
}

function prevSlide() {
    const slides = document.querySelectorAll('.slide');
    if (!slides || slides.length === 0) {
        console.warn('No slides available for navigation');
        return;
    }
    
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    updateSlideshow();
    announceSlideChange();
}

function goToSlide(index) {
    const slides = document.querySelectorAll('.slide');
    if (!slides || slides.length === 0 || index < 0 || index >= slides.length) {
        console.warn('Invalid slide index or no slides available');
        return;
    }
    
    currentSlide = index;
    updateSlideshow();
    announceSlideChange();
}

/**
 * Enhanced slideshow update with error handling
 */
function updateSlideshow() {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    
    if (!slides || slides.length === 0) {
        console.warn('No slides to update');
        return;
    }
    
    // Update slides
    slides.forEach((slide, index) => {
        slide.classList.toggle('active', index === currentSlide);
        slide.setAttribute('aria-hidden', index !== currentSlide);
    });
    
    // Update dots
    if (dots && dots.length > 0) {
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentSlide);
            dot.setAttribute('aria-pressed', index === currentSlide);
        });
    }
}

/**
 * Announce slide changes for screen readers
 */
function announceSlideChange() {
    const slides = document.querySelectorAll('.slide');
    if (slides && slides[currentSlide]) {
        const slideTitle = slides[currentSlide].querySelector('h1');
        if (slideTitle) {
            announceToScreenReader(`Slide ${currentSlide + 1} of ${slides.length}: ${slideTitle.textContent}`);
        }
    }
}

/**
 * Enhanced slideshow control with null checks
 */
function pauseSlideshow() {
    if (slideInterval) {
        clearInterval(slideInterval);
        slideInterval = null;
    }
}

function resumeSlideshow() {
    if (slideInterval) {
        clearInterval(slideInterval);
    }
    slideInterval = setInterval(nextSlide, 6000);
}

/**
 * Handle keyboard navigation for slideshow
 */
function handleSlideshowKeyboard(e) {
    if (currentTab !== 'dashboard') return;
    
    switch (e.key) {
        case 'ArrowLeft':
            e.preventDefault();
            prevSlide();
            break;
        case 'ArrowRight':
            e.preventDefault();
            nextSlide();
            break;
        case 'Home':
            e.preventDefault();
            goToSlide(0);
            break;
        case 'End':
            e.preventDefault();
            const slides = document.querySelectorAll('.slide');
            if (slides && slides.length > 0) {
                goToSlide(slides.length - 1);
            }
            break;
    }
}

// ===== NAVIGATION FUNCTIONALITY =====
/**
 * Enhanced navigation with improved accessibility and error handling
 */
function initializeNavigation() {
    // Desktop navigation
    const navItems = document.querySelectorAll('.nav-link');
    const navDropdownItems = document.querySelectorAll('.nav-dropdown-item');
    const navDropdowns = document.querySelectorAll('.nav-item.dropdown');
    
    // Mobile navigation
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const mobileNav = document.getElementById('mobile-nav');
    const mobileNavItems = document.querySelectorAll('.mobile-nav-item');
    
    // Quick access items
    const quickAccessItems = document.querySelectorAll('.quick-action-card, [data-tab]');
    
    // Desktop nav items
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            const tab = item.getAttribute('data-tab');
            if (tab && !item.classList.contains('dropdown-toggle')) {
                e.preventDefault();
                switchTab(tab);
                closeAllDropdowns();
            }
        });
        
        // Keyboard support
        item.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                const tab = item.getAttribute('data-tab');
                if (tab && !item.classList.contains('dropdown-toggle')) {
                    e.preventDefault();
                    switchTab(tab);
                    closeAllDropdowns();
                }
            }
        });
    });
    
    // Dropdown items
    navDropdownItems.forEach(item => {
        item.addEventListener('click', (e) => {
            const tab = item.getAttribute('data-tab');
            if (tab) {
                e.preventDefault();
                switchTab(tab);
                closeAllDropdowns();
            }
        });
    });
    
    // Dropdown toggles
    navDropdowns.forEach(dropdown => {
        const button = dropdown.querySelector('.dropdown-toggle');
        const dropdownMenu = dropdown.querySelector('.nav-dropdown');
        
        if (button && dropdownMenu) {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                const isOpen = dropdownMenu.classList.contains('show');
                closeAllDropdowns();
                
                if (!isOpen) {
                    dropdownMenu.classList.add('show');
                    button.setAttribute('aria-expanded', 'true');
                    dropdownMenu.setAttribute('aria-hidden', 'false');
                } else {
                    button.setAttribute('aria-expanded', 'false');
                    dropdownMenu.setAttribute('aria-hidden', 'true');
                }
            });
            
            // Keyboard support for dropdown
            button.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    button.click();
                } else if (e.key === 'Escape') {
                    closeAllDropdowns();
                    button.focus();
                }
            });
        }
    });
    
    // Mobile menu toggle
    if (mobileMenuToggle && mobileNav) {
        mobileMenuToggle.addEventListener('click', (e) => {
            e.preventDefault();
            const isOpen = mobileNav.classList.contains('show');
            mobileNav.classList.toggle('show');
            mobileMenuToggle.setAttribute('aria-expanded', !isOpen);
            mobileNav.setAttribute('aria-hidden', isOpen);
            
            const icon = mobileMenuToggle.querySelector('i');
            if (icon) {
                icon.className = mobileNav.classList.contains('show') ? 'fas fa-times' : 'fas fa-bars';
            }
        });
    }
    
    // Mobile nav items
    mobileNavItems.forEach(item => {
        item.addEventListener('click', (e) => {
            const tab = item.getAttribute('data-tab');
            if (tab) {
                e.preventDefault();
                switchTab(tab);
                closeMobileMenu();
            }
        });
    });
    
    // Quick access items
    quickAccessItems.forEach(item => {
        item.addEventListener('click', (e) => {
            const tab = item.getAttribute('data-tab');
            if (tab) {
                e.preventDefault();
                switchTab(tab);
            }
        });
        
        // Keyboard support
        item.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                const tab = item.getAttribute('data-tab');
                if (tab) {
                    e.preventDefault();
                    switchTab(tab);
                }
            }
        });
    });
    
    // Emergency button
    const emergencyBtn = document.getElementById('emergency-btn');
    if (emergencyBtn) {
        emergencyBtn.addEventListener('click', (e) => {
            e.preventDefault();
            showEmergencyContacts();
        });
    }
    
    // Close dropdowns when clicking outside
    document.addEventListener('click', closeAllDropdowns);
    
    // Enhanced keyboard navigation
    document.addEventListener('keydown', handleNavigationKeyboard);
}

/**
 * Enhanced keyboard navigation handling
 */
function handleNavigationKeyboard(e) {
    // ESC key closes dropdowns and mobile menu
    if (e.key === 'Escape') {
        closeAllDropdowns();
        closeMobileMenu();
        
        // Close modals if open
        const openModal = document.querySelector('.modal.show');
        if (openModal) {
            hideModal(openModal.id);
        }
    }
    
    // Alt + number keys for quick tab switching
    if (e.altKey && e.key >= '1' && e.key <= '7') {
        e.preventDefault();
        const tabMap = {
            '1': 'dashboard',
            '2': 'train-operations',
            '3': 'verify-operations',
            '4': 'staff-management',
            '5': 'schedule-management',
            '6': 'live-map',
            '7': 'reports'
        };
        
        const tab = tabMap[e.key];
        if (tab) {
            switchTab(tab);
        }
    }
}

/**
 * Enhanced tab switching with better error handling and accessibility
 */
function switchTab(tabName) {
    if (!tabName) {
        console.warn('No tab name provided');
        return;
    }
    
    // Hide all tab contents
    const tabContents = document.querySelectorAll('.tab-content');
    tabContents.forEach(content => {
        content.classList.remove('active');
        content.setAttribute('aria-hidden', 'true');
    });
    
    // Show selected tab
    const selectedTab = document.getElementById(`${tabName}-tab`);
    if (selectedTab) {
        selectedTab.classList.add('active');
        selectedTab.setAttribute('aria-hidden', 'false');
        
        // Scroll to top when switching tabs
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        // Update page title
        updatePageTitle(tabName);
        
        // Focus management for accessibility
        const firstFocusable = selectedTab.querySelector('button, input, select, textarea, [tabindex]:not([tabindex="-1"])');
        if (firstFocusable) {
            setTimeout(() => firstFocusable.focus(), 100);
        }
    } else {
        console.warn(`Tab content not found: ${tabName}-tab`);
        return;
    }
    
    // Update navigation active states
    updateNavActiveStates(tabName);
    
    currentTab = tabName;
    
    // Close mobile menu after navigation
    closeMobileMenu();
    
    // Announce tab change for screen readers
    announceTabChange(tabName);
    
    // Trigger custom event for other components
    window.dispatchEvent(new CustomEvent('tabChanged', { detail: { tab: tabName } }));
}

/**
 * Enhanced navigation state updates
 */
function updateNavActiveStates(activeTab) {
    // Desktop navigation
    const navItems = document.querySelectorAll('.nav-link');
    const navDropdownItems = document.querySelectorAll('.nav-dropdown-item');
    
    navItems.forEach(item => {
        const tab = item.getAttribute('data-tab');
        item.classList.toggle('active', tab === activeTab);
        item.setAttribute('aria-current', tab === activeTab ? 'page' : 'false');
    });
    
    navDropdownItems.forEach(item => {
        const tab = item.getAttribute('data-tab');
        item.classList.toggle('active', tab === activeTab);
        item.setAttribute('aria-current', tab === activeTab ? 'page' : 'false');
    });
    
    // Mobile navigation
    const mobileNavItems = document.querySelectorAll('.mobile-nav-item');
    mobileNavItems.forEach(item => {
        const tab = item.getAttribute('data-tab');
        item.classList.toggle('active', tab === activeTab);
        item.setAttribute('aria-current', tab === activeTab ? 'page' : 'false');
    });
}

function closeAllDropdowns() {
    const dropdowns = document.querySelectorAll('.nav-dropdown');
    dropdowns.forEach(dropdown => {
        dropdown.classList.remove('show');
        dropdown.setAttribute('aria-hidden', 'true');
        
        const button = dropdown.parentElement.querySelector('.dropdown-toggle');
        if (button) {
            button.setAttribute('aria-expanded', 'false');
        }
    });
}

function closeMobileMenu() {
    const mobileNav = document.getElementById('mobile-nav');
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    
    if (mobileNav) {
        mobileNav.classList.remove('show');
        mobileNav.setAttribute('aria-hidden', 'true');
    }
    
    if (mobileMenuToggle) {
        mobileMenuToggle.setAttribute('aria-expanded', 'false');
        const icon = mobileMenuToggle.querySelector('i');
        if (icon) {
            icon.className = 'fas fa-bars';
        }
    }
}

/**
 * Enhanced page title updates
 */
function updatePageTitle(tabName) {
    const titles = {
        'dashboard': 'Dashboard',
        'train-operations': 'Train Operations',
        'verify-operations': 'Verify Operations',
        'staff-management': 'Staff Management',
        'schedule-management': 'Schedule Management',
        'live-map': 'Live Map',
        'reports': 'Reports & Analytics'
    };
    
    const title = titles[tabName] || 'Dashboard';
    document.title = `${title} - Kochi Metro Rail Management System - Government of India`;
}

/**
 * Enhanced screen reader announcements
 */
function announceTabChange(tabName) {
    const titles = {
        'dashboard': 'Dashboard',
        'train-operations': 'Train Operations',
        'verify-operations': 'Verify Operations',
        'staff-management': 'Staff Management',
        'schedule-management': 'Schedule Management',
        'live-map': 'Live Map',
        'reports': 'Reports and Analytics'
    };
    
    const title = titles[tabName] || 'Dashboard';
    announceToScreenReader(`Navigated to ${title} section`);
}

// ===== MODAL FUNCTIONALITY =====
/**
 * Enhanced modal system with better accessibility and error handling
 */
function initializeModals() {
    // Verification Modal
    const verificationModal = document.getElementById('verification-modal');
    const verificationModalClose = document.getElementById('verification-modal-close');
    const cancelVerification = document.getElementById('cancel-verification');
    const confirmVerification = document.getElementById('confirm-verification');
    
    if (verificationModalClose) {
        verificationModalClose.addEventListener('click', () => hideModal('verification-modal'));
    }
    
    if (cancelVerification) {
        cancelVerification.addEventListener('click', () => hideModal('verification-modal'));
    }
    
    if (confirmVerification) {
        confirmVerification.addEventListener('click', () => {
            hideModal('verification-modal');
            showSuccessMessage('Operations verified successfully!');
        });
    }
    
    // Add Train Modal
    const addTrainBtn = document.getElementById('add-train-btn');
    const addTrainModal = document.getElementById('add-train-modal');
    const addTrainModalClose = document.getElementById('add-train-modal-close');
    const cancelAddTrain = document.getElementById('cancel-add-train');
    const submitTrain = document.getElementById('submit-train');
    
    if (addTrainBtn) {
        addTrainBtn.addEventListener('click', () => showModal('add-train-modal'));
    }
    
    if (addTrainModalClose) {
        addTrainModalClose.addEventListener('click', () => hideModal('add-train-modal'));
    }
    
    if (cancelAddTrain) {
        cancelAddTrain.addEventListener('click', () => hideModal('add-train-modal'));
    }
    
    if (submitTrain) {
        submitTrain.addEventListener('click', () => {
            if (validateAddTrainForm()) {
                hideModal('add-train-modal');
                showSuccessMessage('Train added successfully!');
                resetAddTrainForm();
            }
        });
    }
    
    // Close modals when clicking outside
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            hideModal(e.target.id);
        }
    });
    
    // Enhanced keyboard handling for modals
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const openModal = document.querySelector('.modal.show');
            if (openModal) {
                hideModal(openModal.id);
            }
        }
    });
}

/**
 * Enhanced modal display with focus management
 */
function showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) {
        console.warn(`Modal not found: ${modalId}`);
        return;
    }
    
    modal.classList.add('show');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    
    // Focus management
    const focusableElements = modal.querySelectorAll(
        'button, input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    
    if (focusableElements.length > 0) {
        focusableElements[0].focus();
    }
    
    // Trap focus within modal
    trapFocus(modal, focusableElements);
    
    // Announce modal opening
    const modalTitle = modal.querySelector('h2');
    if (modalTitle) {
        announceToScreenReader(`Dialog opened: ${modalTitle.textContent}`);
    }
}

/**
 * Enhanced modal hiding with focus restoration
 */
function hideModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) {
        console.warn(`Modal not found: ${modalId}`);
        return;
    }
    
    modal.classList.remove('show');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    
    // Return focus to trigger element if available
    const trigger = document.querySelector(`[data-modal="${modalId}"]`) || 
                   document.activeElement;
    
    if (trigger && typeof trigger.focus === 'function') {
        setTimeout(() => trigger.focus(), 100);
    }
    
    // Announce modal closing
    announceToScreenReader('Dialog closed');
}

/**
 * Enhanced focus trapping for modals
 */
function trapFocus(modal, focusableElements) {
    if (!focusableElements || focusableElements.length === 0) return;
    
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    
    const handleTabKey = (e) => {
        if (e.key === 'Tab') {
            if (e.shiftKey) {
                if (document.activeElement === firstElement) {
                    e.preventDefault();
                    lastElement.focus();
                }
            } else {
                if (document.activeElement === lastElement) {
                    e.preventDefault();
                    firstElement.focus();
                }
            }
        }
    };
    
    modal.addEventListener('keydown', handleTabKey);
    
    // Clean up event listener when modal is hidden
    const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.attributeName === 'class' && 
                !modal.classList.contains('show')) {
                modal.removeEventListener('keydown', handleTabKey);
                observer.disconnect();
            }
        });
    });
    
    observer.observe(modal, { attributes: true });
}

// ===== NOTIFICATION FUNCTIONALITY =====
/**
 * Enhanced notification system with better accessibility
 */
function initializeNotifications() {
    const notificationBtn = document.getElementById('notification-btn');
    const notificationDropdown = document.getElementById('notification-dropdown');
    const profileBtn = document.getElementById('profile-btn');
    const profileDropdown = document.getElementById('profile-dropdown');
    const logoutBtn = document.getElementById('logout-btn');
    const mobileLogoutBtn = document.getElementById('mobile-logout-btn');
    const profileSettings = document.getElementById('profile-settings');
    const changePassword = document.getElementById('change-password');
    const preferences = document.getElementById('preferences');
    const mobileProfileSettings = document.getElementById('mobile-profile-settings');
    
    // Notification dropdown
    if (notificationBtn && notificationDropdown) {
        notificationBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = notificationDropdown.classList.contains('show');
            closeAllDropdowns();
            hideProfileDropdown();
            
            if (!isOpen) {
                notificationDropdown.classList.add('show');
                notificationBtn.setAttribute('aria-expanded', 'true');
                notificationDropdown.setAttribute('aria-hidden', 'false');
                announceToScreenReader('Notifications menu opened');
            } else {
                notificationBtn.setAttribute('aria-expanded', 'false');
                notificationDropdown.setAttribute('aria-hidden', 'true');
            }
        });
        
        // Keyboard support
        notificationBtn.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                notificationBtn.click();
            }
        });
    }
    
    // Profile dropdown functionality
    if (profileBtn && profileDropdown) {
        profileBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = profileDropdown.classList.contains('show');
            
            // Close notification dropdown if open
            if (notificationDropdown) {
                notificationDropdown.classList.remove('show');
                if (notificationBtn) notificationBtn.setAttribute('aria-expanded', 'false');
            }
            
            // Toggle profile dropdown
            if (!isOpen) {
                profileDropdown.classList.add('show');
                profileBtn.classList.add('active');
                profileBtn.setAttribute('aria-expanded', 'true');
                profileDropdown.setAttribute('aria-hidden', 'false');
                announceToScreenReader('Profile menu opened');
            } else {
                hideProfileDropdown();
            }
        });
        
        // Keyboard support
        profileBtn.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                profileBtn.click();
            }
        });
    }
    
    // Logout functionality
    if (logoutBtn) logoutBtn.addEventListener('click', handleLogout);
    if (mobileLogoutBtn) mobileLogoutBtn.addEventListener('click', handleLogout);
    
    // Profile menu items
    if (profileSettings) {
        profileSettings.addEventListener('click', (e) => {
            e.preventDefault();
            hideProfileDropdown();
            showSuccessMessage('Profile settings opened');
        });
    }
    
    if (changePassword) {
        changePassword.addEventListener('click', (e) => {
            e.preventDefault();
            hideProfileDropdown();
            showSuccessMessage('Change password dialog opened');
        });
    }
    
    if (preferences) {
        preferences.addEventListener('click', (e) => {
            e.preventDefault();
            hideProfileDropdown();
            showSuccessMessage('Preferences opened');
        });
    }
    
    if (mobileProfileSettings) {
        mobileProfileSettings.addEventListener('click', (e) => {
            e.preventDefault();
            showSuccessMessage('Profile settings opened');
        });
    }
    
    // Close dropdowns when clicking outside
    document.addEventListener('click', () => {
        if (notificationDropdown) {
            notificationDropdown.classList.remove('show');
            if (notificationBtn) notificationBtn.setAttribute('aria-expanded', 'false');
        }
        hideProfileDropdown();
    });
}

function hideProfileDropdown() {
    const profileDropdown = document.getElementById('profile-dropdown');
    const profileBtn = document.getElementById('profile-btn');
    
    if (profileDropdown) {
        profileDropdown.classList.remove('show');
        profileDropdown.setAttribute('aria-hidden', 'true');
    }
    
    if (profileBtn) {
        profileBtn.classList.remove('active');
        profileBtn.setAttribute('aria-expanded', 'false');
    }
}

/**
 * Enhanced logout handling with confirmation
 */
function handleLogout() {
    // Show confirmation dialog
    if (confirm('Are you sure you want to log out?')) {
        // Clear any stored session data
        try {
            localStorage.clear();
            sessionStorage.clear();
        } catch (e) {
            console.warn('Could not clear storage:', e);
        }
        
        // Clear cookies (if using cookies for session management)
        try {
            document.cookie.split(";").forEach(function(c) { 
                document.cookie = c.replace(/^ +/, "").replace(/=.*/, "=;expires=" + new Date().toUTCString() + ";path=/"); 
            });
        } catch (e) {
            console.warn('Could not clear cookies:', e);
        }
        
        // Show logout message
        showSuccessMessage('Logged out successfully');
        
        // Simulate redirect to login page after a short delay
        setTimeout(() => {
            // In a real application, you would redirect to the login page
            // window.location.href = '/login';
            
            // For demo purposes, we'll just reload the page
            window.location.reload();
        }, 1500);
    }
}

// ===== THEME TOGGLE FUNCTIONALITY =====
/**
 * Enhanced theme toggle with system preference detection and persistence
 */
function initializeThemeToggle() {
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    
    if (!themeToggle) {
        console.warn('Theme toggle button not found');
        return;
    }
    
    // Load saved theme or detect system preference
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
    
    setTheme(initialTheme);
    
    themeToggle.addEventListener('click', (e) => {
        e.preventDefault();
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
        
        // Add a subtle animation to the button
        themeToggle.style.transform = 'scale(0.9)';
        setTimeout(() => {
            themeToggle.style.transform = 'scale(1)';
        }, 150);
    });
    
    // Keyboard support
    themeToggle.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            themeToggle.click();
        }
    });
    
    // Listen for system theme changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem('theme')) {
            setTheme(e.matches ? 'dark' : 'light');
        }
    });
}

/**
 * Enhanced theme setting with better error handling
 */
function setTheme(theme) {
    const themeIcon = document.getElementById('theme-icon');
    const themeToggle = document.getElementById('theme-toggle');
    
    if (!['light', 'dark'].includes(theme)) {
        console.warn('Invalid theme:', theme);
        return;
    }
    
    // Set the theme attribute on the document
    document.documentElement.setAttribute('data-theme', theme);
    
    // Update the icon and aria-label
    if (themeIcon && themeToggle) {
        if (theme === 'dark') {
            themeIcon.className = 'fas fa-moon theme-icon';
            themeToggle.setAttribute('aria-label', 'Switch to light theme');
            themeToggle.setAttribute('title', 'Switch to light theme');
        } else {
            themeIcon.className = 'fas fa-sun theme-icon';
            themeToggle.setAttribute('aria-label', 'Switch to dark theme');
            themeToggle.setAttribute('title', 'Switch to dark theme');
        }
    }
    
    // Update meta theme-color for mobile browsers
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
        metaThemeColor.setAttribute('content', theme === 'dark' ? '#1e293b' : '#000080');
    }
    
    // Save theme preference
    try {
        localStorage.setItem('theme', theme);
    } catch (e) {
        console.warn('Could not save theme preference:', e);
    }
    
    // Dispatch custom event for other components that might need to react to theme changes
    window.dispatchEvent(new CustomEvent('themeChanged', { detail: { theme } }));
    
    // Announce theme change
    announceToScreenReader(`Switched to ${theme} theme`);
}

function getCurrentTheme() {
    return document.documentElement.getAttribute('data-theme') || 'light';
}

// ===== TRAIN OPERATIONS FUNCTIONALITY =====
/**
 * Enhanced train operations with improved filtering and search
 */
function initializeTrainOperations() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const trainSearch = document.getElementById('train-search');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filter = btn.getAttribute('data-filter');
            filterTrains(filter);
            
            // Announce filter change
            announceToScreenReader(`Filtered trains by ${filter}`);
        });
        
        // Keyboard support
        btn.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                btn.click();
            }
        });
    });
    
    if (trainSearch) {
        trainSearch.addEventListener('input', debounce((e) => {
            searchTrains(e.target.value);
        }, 300));
        
        // Announce search results
        trainSearch.addEventListener('input', debounce((e) => {
            const term = e.target.value.trim();
            if (term) {
                const visibleTrains = document.querySelectorAll('.train-item[style*="flex"], .train-item:not([style*="none"])').length;
                announceToScreenReader(`${visibleTrains} trains found for "${term}"`);
            }
        }, 1000));
    }
}

/**
 * Enhanced train filtering with animation
 */
function filterTrains(filter) {
    const trainItems = document.querySelectorAll('.train-item');
    let visibleCount = 0;
    
    trainItems.forEach((item, index) => {
        const status = item.getAttribute('data-status');
        const shouldShow = filter === 'all' || status === filter;
        
        if (shouldShow) {
            visibleCount++;
            item.style.display = 'flex';
            
            // Add staggered animation
            item.style.opacity = '0';
            item.style.transform = 'translateY(20px)';
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
            }, index * 50);
        } else {
            item.style.display = 'none';
        }
    });
    
    // Update results count
    setTimeout(() => {
        announceToScreenReader(`Showing ${visibleCount} trains`);
    }, 500);
}

/**
 * Enhanced train search with highlighting
 */
function searchTrains(searchTerm) {
    const trainItems = document.querySelectorAll('.train-item');
    const term = searchTerm.toLowerCase().trim();
    let visibleCount = 0;
    
    trainItems.forEach(item => {
        const text = item.textContent.toLowerCase();
        const shouldShow = !term || text.includes(term);
        
        if (shouldShow) {
            visibleCount++;
            item.style.display = 'flex';
            
            // Highlight search terms
            if (term) {
                highlightSearchTerm(item, term);
            } else {
                removeHighlight(item);
            }
        } else {
            item.style.display = 'none';
            removeHighlight(item);
        }
    });
}

/**
 * Enhanced search term highlighting
 */
function highlightSearchTerm(element, term) {
    // Remove existing highlights
    removeHighlight(element);
    
    const textNodes = getTextNodes(element);
    textNodes.forEach(node => {
        const text = node.textContent;
        const regex = new RegExp(`(${escapeRegExp(term)})`, 'gi');
        
        if (regex.test(text)) {
            const highlightedText = text.replace(regex, '<mark class="search-highlight">$1</mark>');
            const wrapper = document.createElement('span');
            wrapper.innerHTML = highlightedText;
            
            // Replace text node with highlighted content
            const parent = node.parentNode;
            while (wrapper.firstChild) {
                parent.insertBefore(wrapper.firstChild, node);
            }
            parent.removeChild(node);
        }
    });
}

function removeHighlight(element) {
    const marks = element.querySelectorAll('.search-highlight');
    marks.forEach(mark => {
        const parent = mark.parentNode;
        parent.replaceChild(document.createTextNode(mark.textContent), mark);
        parent.normalize();
    });
}

function getTextNodes(element) {
    const textNodes = [];
    const walker = document.createTreeWalker(
        element,
        NodeFilter.SHOW_TEXT,
        {
            acceptNode: function(node) {
                // Skip script and style elements
                const parent = node.parentElement;
                if (parent && (parent.tagName === 'SCRIPT' || parent.tagName === 'STYLE')) {
                    return NodeFilter.FILTER_REJECT;
                }
                return NodeFilter.FILTER_ACCEPT;
            }
        },
        false
    );
    
    let node;
    while (node = walker.nextNode()) {
        textNodes.push(node);
    }
    
    return textNodes;
}

function escapeRegExp(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// ===== LIVE MAP FUNCTIONALITY =====
/**
 * Enhanced interactive live map with better accessibility
 */
function initializeLiveMap() {
    const stations = document.querySelectorAll('.station');
    const stationDetails = document.getElementById('station-details');
    
    stations.forEach(station => {
        station.addEventListener('click', (e) => {
            e.preventDefault();
            const stationName = station.getAttribute('data-station');
            showStationDetails(stationName);
            
            // Update active state
            stations.forEach(s => s.classList.remove('active'));
            station.classList.add('active');
        });
        
        // Enhanced keyboard support
        station.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                station.click();
            }
        });
        
        // Mouse hover for additional info
        station.addEventListener('mouseenter', () => {
            const stationName = station.getAttribute('data-station');
            station.setAttribute('title', `${stationName} Station - Click for details`);
        });
    });
}

/**
 * Enhanced station details display
 */
function showStationDetails(stationName) {
    const stationDetails = document.getElementById('station-details');
    const noSelection = stationDetails?.querySelector('.no-selection');
    const stationInfo = stationDetails?.querySelector('.station-info');
    const selectedStationName = document.getElementById('selected-station-name');
    
    if (!stationDetails) {
        console.warn('Station details container not found');
        return;
    }
    
    if (noSelection) noSelection.style.display = 'none';
    if (stationInfo) stationInfo.style.display = 'block';
    if (selectedStationName) selectedStationName.textContent = stationName;
    
    // Simulate loading station data with more realistic values
    const stationOfficers = document.getElementById('station-officers');
    const stationTrains = document.getElementById('station-trains');
    
    if (stationOfficers) {
        const officers = Math.floor(Math.random() * 5) + 2;
        stationOfficers.textContent = officers;
    }
    
    if (stationTrains) {
        const passengers = Math.floor(Math.random() * 5000) + 1000;
        stationTrains.textContent = passengers.toLocaleString();
    }
    
    // Announce station selection
    announceToScreenReader(`Selected ${stationName} station`);
}

// ===== VERIFY OPERATIONS FUNCTIONALITY =====
/**
 * Enhanced verification operations
 */
function initializeVerifyOperations() {
    const verifyBtns = document.querySelectorAll('.btn-verify');
    
    verifyBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const trainId = btn.getAttribute('data-train');
            showVerificationModal(trainId);
        });
        
        // Keyboard support
        btn.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                btn.click();
            }
        });
    });
}

function showVerificationModal(trainId) {
    currentVerifyTrain = trainId;
    const verifyTrainId = document.getElementById('verify-train-id');
    if (verifyTrainId) {
        verifyTrainId.textContent = trainId;
    }
    showModal('verification-modal');
}

// ===== FORM VALIDATION =====
/**
 * Enhanced form validation system
 */
function initializeFormValidation() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        const inputs = form.querySelectorAll('input, select, textarea');
        
        inputs.forEach(input => {
            input.addEventListener('blur', () => validateField(input));
            input.addEventListener('input', () => clearFieldError(input));
        });
        
        form.addEventListener('submit', (e) => {
            if (!validateForm(form)) {
                e.preventDefault();
            }
        });
    });
}

function validateField(field) {
    const value = field.value.trim();
    const isRequired = field.hasAttribute('required');
    const fieldType = field.type;
    
    clearFieldError(field);
    
    if (isRequired && !value) {
        showFieldError(field, 'This field is required');
        return false;
    }
    
    // Type-specific validation
    switch (fieldType) {
        case 'email':
            if (value && !isValidEmail(value)) {
                showFieldError(field, 'Please enter a valid email address');
                return false;
            }
            break;
        case 'tel':
            if (value && !isValidPhone(value)) {
                showFieldError(field, 'Please enter a valid phone number');
                return false;
            }
            break;
    }
    
    return true;
}

function validateForm(form) {
    const fields = form.querySelectorAll('input, select, textarea');
    let isValid = true;
    
    fields.forEach(field => {
        if (!validateField(field)) {
            isValid = false;
        }
    });
    
    return isValid;
}

function showFieldError(field, message) {
    clearFieldError(field);
    
    field.classList.add('error');
    field.setAttribute('aria-invalid', 'true');
    
    const errorElement = document.createElement('div');
    errorElement.className = 'field-error';
    errorElement.textContent = message;
    errorElement.setAttribute('role', 'alert');
    
    field.parentNode.appendChild(errorElement);
    
    // Announce error to screen readers
    announceToScreenReader(`Error: ${message}`);
}

function clearFieldError(field) {
    field.classList.remove('error');
    field.setAttribute('aria-invalid', 'false');
    
    const existingError = field.parentNode.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidPhone(phone) {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''));
}

function validateAddTrainForm() {
    const trainId = document.getElementById('train-id')?.value?.trim();
    const trainDriver = document.getElementById('train-driver')?.value;
    const trainRoute = document.getElementById('train-route')?.value;
    
    if (!trainId || !trainDriver || !trainRoute) {
        showErrorMessage('Please fill in all required fields.');
        return false;
    }
    
    // Check for duplicate train ID (in a real app, this would be server-side)
    const existingTrains = document.querySelectorAll('.train-id');
    const isDuplicate = Array.from(existingTrains).some(
        element => element.textContent.trim() === trainId
    );
    
    if (isDuplicate) {
        showErrorMessage('Train ID already exists. Please choose a different ID.');
        return false;
    }
    
    return true;
}

function resetAddTrainForm() {
    const form = document.getElementById('add-train-form');
    if (form) {
        form.reset();
        
        // Clear any validation errors
        const errorElements = form.querySelectorAll('.field-error');
        errorElements.forEach(error => error.remove());
        
        const errorFields = form.querySelectorAll('.error');
        errorFields.forEach(field => {
            field.classList.remove('error');
            field.setAttribute('aria-invalid', 'false');
        });
    }
}

// ===== RESPONSIVE FEATURES =====
/**
 * Enhanced responsive features and mobile optimizations
 */
function initializeResponsiveFeatures() {
    // Handle orientation changes
    window.addEventListener('orientationchange', () => {
        setTimeout(() => {
            // Recalculate layouts after orientation change
            window.dispatchEvent(new Event('resize'));
            handleViewportChange();
        }, 100);
    });
    
    // Handle viewport changes with debouncing
    window.addEventListener('resize', debounce(() => {
        handleViewportChange();
    }, 250));
    
    // Initialize touch-friendly interactions
    initializeTouchInteractions();
    
    // Handle reduced motion preferences
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        document.documentElement.style.setProperty('--transition-fast', '0.01ms');
        document.documentElement.style.setProperty('--transition-normal', '0.01ms');
        document.documentElement.style.setProperty('--transition-slow', '0.01ms');
        
        // Disable slideshow auto-rotation
        pauseSlideshow();
    }
    
    // Handle high contrast preferences
    if (window.matchMedia('(prefers-contrast: high)').matches) {
        document.documentElement.classList.add('high-contrast');
    }
}

function handleViewportChange() {
    const isMobile = window.innerWidth < 768;
    const isTablet = window.innerWidth >= 768 && window.innerWidth < 1024;
    
    // Close mobile menu on resize to desktop
    if (!isMobile) {
        closeMobileMenu();
        closeAllDropdowns();
    }
    
    // Update slideshow behavior based on screen size
    if (isMobile) {
        // Pause slideshow on mobile to save battery
        pauseSlideshow();
    } else {
        // Resume slideshow on desktop
        resumeSlideshow();
    }
    
    // Adjust grid layouts for different screen sizes
    adjustGridLayouts(isMobile, isTablet);
    
    // Update navigation behavior
    updateNavigationForViewport(isMobile);
}

function adjustGridLayouts(isMobile, isTablet) {
    const grids = document.querySelectorAll('.quick-actions-grid, .stats-grid, .staff-grid, .reports-grid');
    
    grids.forEach(grid => {
        if (isMobile) {
            grid.style.gridTemplateColumns = '1fr';
        } else if (isTablet) {
            grid.style.gridTemplateColumns = 'repeat(2, 1fr)';
        } else {
            grid.style.gridTemplateColumns = '';
        }
    });
}

function updateNavigationForViewport(isMobile) {
    const mainNav = document.querySelector('.main-nav');
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    
    if (mainNav) {
        mainNav.style.display = isMobile ? 'none' : 'block';
    }
    
    if (mobileMenuToggle) {
        mobileMenuToggle.style.display = isMobile ? 'flex' : 'none';
    }
}

function initializeTouchInteractions() {
    // Add touch-friendly hover effects for mobile
    const interactiveElements = document.querySelectorAll(
        'button, .nav-link, .quick-action-card, .train-item, .staff-card, .report-card'
    );
    
    interactiveElements.forEach(element => {
        element.addEventListener('touchstart', () => {
            element.classList.add('touch-active');
        }, { passive: true });
        
        element.addEventListener('touchend', () => {
            setTimeout(() => {
                element.classList.remove('touch-active');
            }, 150);
        }, { passive: true });
        
        element.addEventListener('touchcancel', () => {
            element.classList.remove('touch-active');
        }, { passive: true });
    });
}

// ===== ACCESSIBILITY FEATURES =====
/**
 * Enhanced accessibility features
 */
function initializeAccessibility() {
    // Skip to main content link is already in HTML
    
    // Add main content ID if not present
    const mainContent = document.querySelector('.main-content');
    if (mainContent && !mainContent.id) {
        mainContent.id = 'main-content';
    }
    
    // Initialize ARIA live region
    initializeAriaLiveRegion();
    
    // Handle focus management
    initializeFocusManagement();
    
    // Add landmark roles where missing
    addLandmarkRoles();
    
    // Initialize keyboard shortcuts help
    initializeKeyboardShortcuts();
}

function initializeAriaLiveRegion() {
    let liveRegion = document.getElementById('aria-live-region');
    
    if (!liveRegion) {
        liveRegion = document.createElement('div');
        liveRegion.setAttribute('aria-live', 'polite');
        liveRegion.setAttribute('aria-atomic', 'true');
        liveRegion.className = 'sr-only';
        liveRegion.id = 'aria-live-region';
        document.body.appendChild(liveRegion);
    }
}

function initializeFocusManagement() {
    // Ensure focus is visible when using keyboard
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-navigation');
        }
    });
    
    document.addEventListener('mousedown', () => {
        document.body.classList.remove('keyboard-navigation');
    });
    
    // Focus trap for modals is handled in modal functions
}

function addLandmarkRoles() {
    // Add roles to elements that might not have them
    const header = document.querySelector('header');
    if (header && !header.getAttribute('role')) {
        header.setAttribute('role', 'banner');
    }
    
    const main = document.querySelector('main');
    if (main && !main.getAttribute('role')) {
        main.setAttribute('role', 'main');
    }
    
    const footer = document.querySelector('footer');
    if (footer && !footer.getAttribute('role')) {
        footer.setAttribute('role', 'contentinfo');
    }
    
    const navs = document.querySelectorAll('nav');
    navs.forEach(nav => {
        if (!nav.getAttribute('role')) {
            nav.setAttribute('role', 'navigation');
        }
    });
}

function initializeKeyboardShortcuts() {
    // Keyboard shortcuts are handled in handleNavigationKeyboard
    // This function could be extended to show a help dialog
    
    document.addEventListener('keydown', (e) => {
        // Ctrl/Cmd + / to show keyboard shortcuts help
        if ((e.ctrlKey || e.metaKey) && e.key === '/') {
            e.preventDefault();
            showKeyboardShortcutsHelp();
        }
    });
}

function showKeyboardShortcutsHelp() {
    const shortcuts = [
        'Alt + 1-7: Switch between tabs',
        'Escape: Close modals and dropdowns',
        'Tab: Navigate through interactive elements',
        'Enter/Space: Activate buttons and links',
        'Arrow keys: Navigate slideshow (on dashboard)',
        'Ctrl/Cmd + /: Show this help'
    ];
    
    const message = 'Keyboard Shortcuts:\n\n' + shortcuts.join('\n');
    alert(message);
    
    // In a real application, this would show a proper modal
}

// ===== UTILITY FUNCTIONS =====
/**
 * Enhanced time display with better formatting
 */
function updateCurrentTime() {
    const timeElement = document.getElementById('current-time');
    if (timeElement) {
        const now = new Date();
        const options = {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            timeZone: 'Asia/Kolkata'
        };
        
        try {
            timeElement.textContent = now.toLocaleDateString('en-IN', options);
        } catch (e) {
            // Fallback for browsers that don't support all options
            timeElement.textContent = now.toLocaleString('en-IN');
        }
    }
}

/**
 * Enhanced success message with accessibility support
 */
function showSuccessMessage(message) {
    showToast(message, 'success');
    announceToScreenReader(message);
}

/**
 * Enhanced error message with accessibility support
 */
function showErrorMessage(message) {
    showToast(message, 'error');
    announceToScreenReader(`Error: ${message}`);
}

/**
 * Enhanced toast notification system
 */
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.setAttribute('role', 'alert');
    toast.setAttribute('aria-live', 'assertive');
    
    const colors = {
        success: '#10b981',
        error: '#ef4444',
        warning: '#f59e0b',
        info: '#3b82f6'
    };
    
    const icons = {
        success: 'fas fa-check-circle',
        error: 'fas fa-exclamation-circle',
        warning: 'fas fa-exclamation-triangle',
        info: 'fas fa-info-circle'
    };
    
    toast.innerHTML = `
        <i class="${icons[type] || icons.success}"></i>
        <span>${message}</span>
        <button class="toast-close" aria-label="Close notification">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${colors[type] || colors.success};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
        z-index: 1100;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 400px;
        font-size: 0.875rem;
        font-weight: 500;
        display: flex;
        align-items: center;
        gap: 0.75rem;
    `;
    
    // Mobile responsive positioning
    if (window.innerWidth <= 576) {
        toast.style.cssText += `
            top: 10px;
            right: 10px;
            left: 10px;
            max-width: none;
            transform: translateY(-100%);
        `;
    }
    
    // Close button functionality
    const closeBtn = toast.querySelector('.toast-close');
    closeBtn.style.cssText = `
        background: none;
        border: none;
        color: inherit;
        cursor: pointer;
        padding: 0.25rem;
        border-radius: 0.25rem;
        margin-left: auto;
    `;
    
    closeBtn.addEventListener('click', () => {
        hideToast(toast);
    });
    
    document.body.appendChild(toast);
    
    // Animate in
    setTimeout(() => {
        if (window.innerWidth <= 576) {
            toast.style.transform = 'translateY(0)';
        } else {
            toast.style.transform = 'translateX(0)';
        }
    }, 100);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        hideToast(toast);
    }, 5000);
}

function hideToast(toast) {
    if (!toast || !document.body.contains(toast)) return;
    
    if (window.innerWidth <= 576) {
        toast.style.transform = 'translateY(-100%)';
    } else {
        toast.style.transform = 'translateX(100%)';
    }
    
    setTimeout(() => {
        if (document.body.contains(toast)) {
            document.body.removeChild(toast);
        }
    }, 300);
}

/**
 * Enhanced screen reader announcements
 */
function announceToScreenReader(message) {
    const liveRegion = document.getElementById('aria-live-region');
    if (liveRegion) {
        liveRegion.textContent = message;
        setTimeout(() => {
            liveRegion.textContent = '';
        }, 1000);
    }
}

/**
 * Enhanced emergency contacts function
 */
function showEmergencyContacts() {
    const emergencyInfo = `
EMERGENCY CONTACTS - KOCHI METRO

🚨 IMMEDIATE EMERGENCY: 112

🚇 Metro Control Room: +91 484 400 6000
🔥 Fire Department: 101
👮 Police: 100
🏥 Medical Emergency: 108
🚉 Station Master: +91 484 400 6001
🛡️ Security: +91 484 400 6002

📧 Email: emergency@kochimetro.gov.in

For immediate assistance, contact the Metro Control Room.
This is a 24/7 service.
    `;
    
    alert(emergencyInfo);
    
    // In a real application, this would open a proper modal with better formatting
    // and possibly integrate with the device's emergency calling features
}

/**
 * Enhanced debounce function with immediate option
 */
function debounce(func, wait, immediate = false) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            timeout = null;
            if (!immediate) func(...args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func(...args);
    };
}

/**
 * Enhanced throttle function
 */
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ===== REAL-TIME UPDATES SIMULATION =====
/**
 * Enhanced real-time updates simulation
 */
function simulateRealTimeUpdates() {
    setInterval(() => {
        // Update train positions
        updateTrainPositions();
        
        // Update notification badge occasionally
        updateNotificationBadge();
        
        // Update statistics
        updateStatistics();
        
    }, 15000); // Update every 15 seconds
}

function updateTrainPositions() {
    const trains = document.querySelectorAll('.train');
    trains.forEach(train => {
        const currentLeft = parseFloat(train.style.left) || 25;
        
        // Small random movement to simulate real-time updates
        const newLeft = Math.max(10, Math.min(90, currentLeft + (Math.random() - 0.5) * 5));
        
        train.style.left = `${newLeft}%`;
        
        // Update train tooltip
        const trainId = train.getAttribute('title') || 'Train';
        train.setAttribute('title', `${trainId} - Position: ${Math.round(newLeft)}%`);
    });
}

function updateNotificationBadge() {
    if (Math.random() < 0.1) { // 10% chance
        const badge = document.querySelector('.notification-badge');
        if (badge) {
            const currentCount = parseInt(badge.textContent) || 0;
            const change = Math.random() < 0.7 ? 1 : -1; // 70% chance to increase
            const newCount = Math.max(0, currentCount + change);
            
            badge.textContent = newCount;
            badge.style.display = newCount > 0 ? 'block' : 'none';
            
            if (newCount > currentCount) {
                // Animate new notification
                badge.style.transform = 'scale(1.3)';
                setTimeout(() => {
                    badge.style.transform = 'scale(1)';
                }, 200);
            }
        }
    }
}

function updateStatistics() {
    // Update random statistics on dashboard
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(stat => {
        if (Math.random() < 0.2) { // 20% chance to update each stat
            const currentValue = parseInt(stat.textContent) || 0;
            const change = Math.floor(Math.random() * 3) - 1; // -1, 0, or 1
            const newValue = Math.max(0, currentValue + change);
            
            if (newValue !== currentValue) {
                stat.textContent = newValue;
                
                // Update corresponding change indicator
                const changeElement = stat.parentElement.querySelector('.stat-change');
                if (changeElement) {
                    const changeText = change > 0 ? `+${change} from yesterday` :
                                     change < 0 ? `${change} from yesterday` :
                                     'Same as yesterday';
                    
                    changeElement.textContent = changeText;
                    changeElement.className = `stat-change ${change > 0 ? 'positive' : change < 0 ? 'negative' : 'neutral'}`;
                }
            }
        }
    });
}

// ===== ERROR HANDLING =====
/**
 * Enhanced global error handler
 */
window.addEventListener('error', (event) => {
    console.error('Global error:', event.error);
    
    // Don't show error messages for script loading errors from external sources
    if (event.filename && !event.filename.includes(window.location.origin)) {
        return;
    }
    
    showErrorMessage('An unexpected error occurred. Please try refreshing the page.');
});

window.addEventListener('unhandledrejection', (event) => {
    console.error('Unhandled promise rejection:', event.reason);
    showErrorMessage('A network error occurred. Please check your connection and try again.');
});

// ===== PERFORMANCE MONITORING =====
/**
 * Enhanced performance monitoring
 */
window.addEventListener('load', () => {
    if ('performance' in window && performance.timing) {
        const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
        console.log(`Page load time: ${loadTime}ms`);
        
        // Report slow loading times
        if (loadTime > 3000) {
            console.warn('Slow page load detected:', loadTime + 'ms');
        }
        
        // Log other performance metrics
        const domContentLoaded = performance.timing.domContentLoadedEventEnd - performance.timing.navigationStart;
        console.log(`DOM Content Loaded: ${domContentLoaded}ms`);
    }
    
    // Monitor memory usage if available
    if ('memory' in performance) {
        console.log('Memory usage:', {
            used: Math.round(performance.memory.usedJSHeapSize / 1048576) + 'MB',
            total: Math.round(performance.memory.totalJSHeapSize / 1048576) + 'MB',
            limit: Math.round(performance.memory.jsHeapSizeLimit / 1048576) + 'MB'
        });
    }
});

// ===== SERVICE WORKER REGISTRATION =====
/**
 * Service worker registration for PWA capabilities
 */
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // In a production environment, you would register an actual service worker
        console.log('Service Worker support detected - ready for PWA implementation');
        
        // Example registration (commented out as no actual service worker file exists):
        /*
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
        */
    });
}

// ===== EXPORT FOR TESTING =====
// Export functions for testing purposes (would be removed in production)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        switchTab,
        setTheme,
        showSuccessMessage,
        showErrorMessage,
        filterTrains,
        searchTrains,
        debounce,
        throttle,
        validateField,
        validateForm,
        announceToScreenReader
    };
}