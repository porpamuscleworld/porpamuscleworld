/**
 * PORPA MUSCLE WORLD GYM — Main Interactive Script
 * Features:
 * - Pricing Duration Switcher (1 Month, 3 Months, 6 Months, 1 Year)
 * - Lead Capture Modal & Toast Notifications
 * - Mobile Navigation Menu Toggle
 * - Scroll Header Effects & Active Section Link Highlighting
 */

document.addEventListener('DOMContentLoaded', () => {
  initPricingSwitcher();
  initMobileNav();
  initModalLogic();
  initScrollHeader();
  initSmoothScroll();
});

/**
 * Initialize Interactive Pricing Duration Switcher
 */
function initPricingSwitcher() {
  const tabs = document.querySelectorAll('.duration-tab');
  const gymPrice = document.getElementById('price-gym');
  const cardioPrice = document.getElementById('price-cardio');
  const groupPrice = document.getElementById('price-group');
  const fullPrice = document.getElementById('price-full');
  const periodEls = document.querySelectorAll('.plan-period-text');

  if (!tabs.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const duration = tab.getAttribute('data-duration');
      const data = tab.dataset;

      if (data) {
        // Animate price numbers transition
        animatePriceChange(gymPrice, data.gym);
        animatePriceChange(cardioPrice, data.cardio);
        animatePriceChange(groupPrice, data.group);
        animatePriceChange(fullPrice, data.full);

        periodEls.forEach(el => {
          el.textContent = data.period;
        });
      }
    });
  });
}

function animatePriceChange(element, newValue) {
  if (!element) return;
  element.style.opacity = '0';
  element.style.transform = 'translateY(-10px)';

  setTimeout(() => {
    element.textContent = newValue;
    element.style.opacity = '1';
    element.style.transform = 'translateY(0)';
  }, 150);
}

/**
 * Mobile Navigation Drawer Toggle
 */
function initMobileNav() {
  const toggleBtn = document.getElementById('mobile-toggle-btn');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!toggleBtn || !navMenu) return;

  function toggleMenu(show) {
    const isActive = show !== undefined ? show : !navMenu.classList.contains('active');
    navMenu.classList.toggle('active', isActive);

    const icon = toggleBtn.querySelector('i');
    if (icon) {
      icon.className = isActive ? 'ri-close-line' : 'ri-menu-line';
    }

    if (window.innerWidth <= 992) {
      document.body.style.overflow = isActive ? 'hidden' : '';
    }
  }

  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleMenu();
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      toggleMenu(false);
    });
  });

  document.addEventListener('click', (e) => {
    if (navMenu.classList.contains('active') && !navMenu.contains(e.target) && !toggleBtn.contains(e.target)) {
      toggleMenu(false);
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 992 && navMenu.classList.contains('active')) {
      toggleMenu(false);
    }
  });
}

/**
 * Lead Capture Modal & Toast Logic
 */
function initModalLogic() {
  const modalBackdrop = document.getElementById('lead-modal');
  const openModalBtns = document.querySelectorAll('.js-open-modal');
  const closeModalBtn = document.getElementById('close-modal-btn');
  const leadForm = document.getElementById('lead-form');
  const toastMsg = document.getElementById('toast-notification');
  const fullNameInput = document.getElementById('full-name');
  const phoneNumberInput = document.getElementById('phone-number');

  if (!modalBackdrop) return;

  if (fullNameInput) {
    fullNameInput.addEventListener('input', () => {
      const cursor = fullNameInput.selectionStart;
      const validBeforeCursor = fullNameInput.value
        .slice(0, cursor)
        .replace(/[^\p{L}\p{M}\s'-]/gu, '');
      fullNameInput.value = fullNameInput.value.replace(/[^\p{L}\p{M}\s'-]/gu, '');
      fullNameInput.setSelectionRange(validBeforeCursor.length, validBeforeCursor.length);
    });
  }

  if (phoneNumberInput) {
    phoneNumberInput.addEventListener('input', () => {
      const cursor = phoneNumberInput.selectionStart;
      const digitsBeforeCursor = phoneNumberInput.value.slice(0, cursor).replace(/\D/g, '');
      phoneNumberInput.value = phoneNumberInput.value.replace(/\D/g, '');
      phoneNumberInput.setSelectionRange(digitsBeforeCursor.length, digitsBeforeCursor.length);
    });
  }

  openModalBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();

      // Auto-select package if specified on button
      const pkg = btn.getAttribute('data-package');
      const packageSelect = document.getElementById('package-interest');
      if (pkg && packageSelect) {
        packageSelect.value = pkg;
      }

      // Auto-select duration based on active duration tab
      const activeDurationTab = document.querySelector('.duration-tab.active');
      const durationSelect = document.getElementById('membership-duration');
      if (activeDurationTab && durationSelect) {
        const activeDuration = activeDurationTab.getAttribute('data-duration');
        if (activeDuration) {
          durationSelect.value = activeDuration;
        }
      }

      modalBackdrop.classList.add('active');
    });
  });

  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', () => {
      modalBackdrop.classList.remove('active');
    });
  }

  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) {
      modalBackdrop.classList.remove('active');
    }
  });

  if (leadForm) {
    leadForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('full-name')?.value.trim() || '';
      const phone = document.getElementById('phone-number')?.value.trim() || '';
      const packageSelect = document.getElementById('package-interest');
      const packageText = packageSelect ? packageSelect.options[packageSelect.selectedIndex].text : '';
      const durationSelect = document.getElementById('membership-duration');
      const durationText = durationSelect ? durationSelect.options[durationSelect.selectedIndex].text : '';

      modalBackdrop.classList.remove('active');
      leadForm.reset();

      // Show toast
      if (toastMsg) {
        toastMsg.classList.add('show');
        setTimeout(() => {
          toastMsg.classList.remove('show');
        }, 4000);
      }

      // Open WhatsApp with pre-filled details
      const whatsappNumber = leadForm.dataset.whatsappNumber;
      const gymName = leadForm.dataset.gymName;
      const textMessage = `Hi ${gymName}! I would like to join.\n\n*Here are my details:*\n• *Name:* ${name}\n• *Phone:* ${phone}\n• *Package:* ${packageText}\n• *Duration:* ${durationText}`;
      const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(textMessage)}`;

      window.open(whatsappUrl, '_blank');
    });
  }
}

/**
 * Sticky Header Scroll Behavior & Active Links
 */
function initScrollHeader() {
  const header = document.getElementById('site-header');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    // Header scroll background
    if (header) {
      if (scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }

    // ScrollSpy active link update
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  });
}

/**
 * Smooth Scroll Anchor Link Handler
 */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const headerOffset = 90;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

