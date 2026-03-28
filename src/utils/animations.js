// Animation Utilities for SAGMA x eduSYMS Proposal

class AnimationController {
  constructor() {
    this.observers = new Map();
    this.animatedElements = new Set();
    this.isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  // Initialize intersection observer for scroll animations
  initScrollAnimations() {
    if (this.isReducedMotion) return;

    const observerOptions = {
      threshold: 0.1,
      rootMargin: '50px 0px -50px 0px'
    };

    const scrollObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.animateElement(entry.target);
        }
      });
    }, observerOptions);

    // Observe all elements with animation classes
    document.querySelectorAll('.animate-on-scroll, .animate-on-scroll-left, .animate-on-scroll-right, .stagger-children').forEach(el => {
      scrollObserver.observe(el);
    });

    this.observers.set('scroll', scrollObserver);
  }

  // Animate individual element
  animateElement(element) {
    if (this.animatedElements.has(element)) return;

    this.animatedElements.add(element);

    // Add visible class to trigger animation
    element.classList.add('visible');

    // Handle staggered animations
    if (element.classList.contains('stagger-children')) {
      const children = element.children;
      Array.from(children).forEach((child, index) => {
        setTimeout(() => {
          child.classList.add('visible');
        }, index * 100);
      });
    }
  }

  // Initialize counter animations
  initCounterAnimations() {
    const counters = document.querySelectorAll('[data-counter]');
    
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(counter => counterObserver.observe(counter));
  }

  // Animate counter from 0 to target value
  animateCounter(element) {
    const target = parseInt(element.dataset.counter);
    const duration = 2000; // 2 seconds
    const step = target / (duration / 16); // 60fps
    let current = 0;

    const updateCounter = () => {
      current += step;
      if (current < target) {
        element.textContent = Math.floor(current);
        requestAnimationFrame(updateCounter);
      } else {
        element.textContent = target;
      }
    };

    updateCounter();
  }

  // Initialize progress bar animations
  initProgressAnimations() {
    const progressBars = document.querySelectorAll('[data-progress]');
    
    const progressObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.animateProgress(entry.target);
          progressObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    progressBars.forEach(bar => progressObserver.observe(bar));
  }

  // Animate progress bar
  animateProgress(element) {
    const target = parseInt(element.dataset.progress);
    element.style.width = '0%';
    
    setTimeout(() => {
      element.style.width = `${target}%`;
    }, 100);
  }

  // Initialize typewriter effect
  initTypewriter() {
    const elements = document.querySelectorAll('[data-typewriter]');
    
    elements.forEach(element => {
      const text = element.dataset.typewriter;
      const speed = parseInt(element.dataset.speed) || 50;
      this.typewriterEffect(element, text, speed);
    });
  }

  // Typewriter effect
  typewriterEffect(element, text, speed) {
    let i = 0;
    element.textContent = '';
    
    const type = () => {
      if (i < text.length) {
        element.textContent += text.charAt(i);
        i++;
        setTimeout(type, speed);
      }
    };
    
    type();
  }

  // Initialize floating animations
  initFloatingAnimations() {
    const floatingElements = document.querySelectorAll('.float, .float-delay-1, .float-delay-2, .float-delay-3');
    
    floatingElements.forEach(element => {
      this.addFloatingAnimation(element);
    });
  }

  // Add floating animation to element
  addFloatingAnimation(element) {
    const duration = 4000 + Math.random() * 4000; // 4-8 seconds
    const amplitude = 10 + Math.random() * 20; // 10-30px
    
    element.style.animation = `float ${duration}ms ease-in-out infinite`;
  }

  // Initialize parallax effects
  initParallax() {
    if (this.isReducedMotion) return;

    const parallaxElements = document.querySelectorAll('[data-parallax]');
    
    const handleScroll = () => {
      const scrolled = window.pageYOffset;
      
      parallaxElements.forEach(element => {
        const speed = parseFloat(element.dataset.parallax) || 0.5;
        const yPos = -(scrolled * speed);
        element.style.transform = `translateY(${yPos}px)`;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
  }

  // Initialize mouse parallax
  initMouseParallax() {
    if (this.isReducedMotion) return;

    const mouseParallaxElements = document.querySelectorAll('[data-mouse-parallax]');
    
    const handleMouseMove = (e) => {
      const mouseX = e.clientX / window.innerWidth - 0.5;
      const mouseY = e.clientY / window.innerHeight - 0.5;
      
      mouseParallaxElements.forEach(element => {
        const speed = parseFloat(element.dataset.mouseParallax) || 10;
        const x = mouseX * speed;
        const y = mouseY * speed;
        element.style.transform = `translate(${x}px, ${y}px)`;
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
  }

  // Initialize hover effects
  initHoverEffects() {
    const hoverElements = document.querySelectorAll('.hover-lift, .hover-glow, .hover-scale');
    
    hoverElements.forEach(element => {
      this.addHoverEffect(element);
    });
  }

  // Add hover effect to element
  addHoverEffect(element) {
    element.addEventListener('mouseenter', () => {
      element.style.transform = element.classList.contains('hover-lift') ? 'translateY(-5px)' :
                              element.classList.contains('hover-scale') ? 'scale(1.05)' : '';
    });
    
    element.addEventListener('mouseleave', () => {
      element.style.transform = '';
    });
  }

  // Initialize loading animations
  initLoadingAnimations() {
    const loadingElements = document.querySelectorAll('.loading-skeleton');
    
    loadingElements.forEach(element => {
      this.addLoadingAnimation(element);
    });
  }

  // Add loading animation
  addLoadingAnimation(element) {
    element.style.background = 'linear-gradient(90deg, var(--card-bg) 25%, var(--glass-bg) 50%, var(--card-bg) 75%)';
    element.style.backgroundSize = '200% 100%';
    element.style.animation = 'shimmer 1.5s ease-in-out infinite';
  }

  // Initialize scroll progress indicator
  initScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-indicator';
    document.body.appendChild(progressBar);
    
    const updateProgress = () => {
      const scrolled = window.pageYOffset;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrolled / height) * 100;
      progressBar.style.transform = `scaleX(${progress / 100})`;
    };
    
    window.addEventListener('scroll', updateProgress, { passive: true });
  }

  // Initialize navigation animations
  initNavigationAnimations() {
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Navbar scroll effect
    window.addEventListener('scroll', () => {
      if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
    
    // Active link animation
    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      });
    });
  }

  // Initialize modal animations
  initModalAnimations() {
    const modalTriggers = document.querySelectorAll('[data-modal]');
    const modalOverlay = document.getElementById('modal-overlay');
    const modalContent = document.getElementById('modal-content');
    
    modalTriggers.forEach(trigger => {
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        this.openModal(trigger.dataset.modal);
      });
    });
    
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        this.closeModal();
      }
    });
  }

  // Open modal with animation
  openModal(content) {
    const modalOverlay = document.getElementById('modal-overlay');
    const modalContent = document.getElementById('modal-content');
    
    modalContent.innerHTML = content;
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  // Close modal with animation
  closeModal() {
    const modalOverlay = document.getElementById('modal-overlay');
    
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  // Initialize all animations
  init() {
    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => {
        this.startAnimations();
      });
    } else {
      this.startAnimations();
    }
  }

  // Start all animations
  startAnimations() {
    this.initScrollAnimations();
    this.initCounterAnimations();
    this.initProgressAnimations();
    this.initTypewriter();
    this.initFloatingAnimations();
    this.initParallax();
    this.initMouseParallax();
    this.initHoverEffects();
    this.initLoadingAnimations();
    this.initScrollProgress();
    this.initNavigationAnimations();
    this.initModalAnimations();
  }

  // Cleanup animations
  cleanup() {
    this.observers.forEach(observer => observer.disconnect());
    this.observers.clear();
    this.animatedElements.clear();
  }
}

// Global animation controller
export const animationController = new AnimationController();

// Utility functions for manual animation control
export const animateElement = (element, animation) => {
  element.style.animation = animation;
};

export const addAnimationClass = (element, className) => {
  element.classList.add(className);
};

export const removeAnimationClass = (element, className) => {
  element.classList.remove(className);
};

export const toggleAnimationClass = (element, className) => {
  element.classList.toggle(className);
};

// Performance monitoring
export const measureAnimationPerformance = (callback) => {
  const start = performance.now();
  callback();
  const end = performance.now();
  console.log(`Animation took ${end - start} milliseconds`);
};

// Smooth scroll utility
export const smoothScroll = (target, duration = 1000) => {
  const targetElement = document.querySelector(target);
  if (!targetElement) return;

  const targetPosition = targetElement.offsetTop - 80; // Account for navbar
  const startPosition = window.pageYOffset;
  const distance = targetPosition - startPosition;
  let startTime = null;

  const animation = (currentTime) => {
    if (startTime === null) startTime = currentTime;
    const timeElapsed = currentTime - startTime;
    const run = easeInOutQuad(timeElapsed, startPosition, distance, duration);
    window.scrollTo(0, run);
    if (timeElapsed < duration) requestAnimationFrame(animation);
  };

  const easeInOutQuad = (t, b, c, d) => {
    t /= d / 2;
    if (t < 1) return c / 2 * t * t + b;
    t--;
    return -c / 2 * (t * (t - 2) - 1) + b;
  };

  requestAnimationFrame(animation);
};

// Export for use in other modules
export default animationController;
