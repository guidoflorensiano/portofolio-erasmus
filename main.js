// Tech Stack Click Functionality
const techIcons = document.querySelectorAll('.tech-icon');

techIcons.forEach(icon => {
  icon.addEventListener('click', function() {
    const link = this.getAttribute('data-link');
    const techName = this.getAttribute('data-tooltip');
    const skillLevel = this.getAttribute('data-skill');
    
    if (link && link !== '#') {
      // Open documentation in new tab
      window.open(link, '_blank');
    } else {
      // Show notification for technologies without documentation
      showNotification(`${techName} - Skill Level: ${skillLevel}%`, 'info');
    }
  });
});

// Gallery Modal Functionality
function openGalleryModal() {
  const galleryModal = document.getElementById('gallery-modal');
  galleryModal.style.display = 'block';
  document.body.style.overflow = 'hidden';
}

const galleryModal = document.getElementById('gallery-modal');
const galleryModalClose = document.querySelector('.gallery-modal-close');

galleryModalClose.addEventListener('click', function() {
  galleryModal.style.display = 'none';
  document.body.style.overflow = 'auto';
});

galleryModal.addEventListener('click', function(e) {
  if (e.target === galleryModal) {
    galleryModal.style.display = 'none';
    document.body.style.overflow = 'auto';
  }
});

// Close gallery modal with Escape key
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape' && galleryModal.style.display === 'block') {
    galleryModal.style.display = 'none';
    document.body.style.overflow = 'auto';
  }
});

// Lightbox Functionality for Gallery Modal Items
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxCounter = document.getElementById('lightbox-counter');
const closeBtn = document.querySelector('.lightbox-close');
const galleryModalItems = document.querySelectorAll('.gallery-modal-item');

let currentImageIndex = 0;
const images = Array.from(galleryModalItems).map(item => ({
  src: item.getAttribute('data-src'),
  caption: item.getAttribute('data-caption')
}));

galleryModalItems.forEach((item, index) => {
  item.addEventListener('click', function() {
    currentImageIndex = index;
    updateLightboxImage();
    lightbox.style.display = 'block';
  });
});

function updateLightboxImage() {
  lightboxImg.style.opacity = '0';
  
  setTimeout(() => {
    lightboxImg.src = images[currentImageIndex].src;
    lightboxCaption.textContent = images[currentImageIndex].caption;
    lightboxCounter.textContent = `${currentImageIndex + 1} / ${images.length}`;
    lightboxImg.style.opacity = '1';
  }, 150);
}

function changeImage(direction) {
  currentImageIndex += direction;
  
  if (currentImageIndex >= images.length) {
    currentImageIndex = 0;
  } else if (currentImageIndex < 0) {
    currentImageIndex = images.length - 1;
  }
  
  updateLightboxImage();
}

closeBtn.addEventListener('click', function() {
  lightbox.style.display = 'none';
});

lightbox.addEventListener('click', function(e) {
  if (e.target === lightbox) {
    lightbox.style.display = 'none';
  }
});

// Keyboard navigation for lightbox
document.addEventListener('keydown', function(e) {
  if (lightbox.style.display === 'block') {
    if (e.key === 'Escape') {
      lightbox.style.display = 'none';
    } else if (e.key === 'ArrowLeft') {
      changeImage(-1);
    } else if (e.key === 'ArrowRight') {
      changeImage(1);
    }
  }
});

// Enhanced Cursor Effects
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');
let mouseX = 0, mouseY = 0;
let cursorX = 0, cursorY = 0;

window.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

// Smooth cursor animation
function animateCursor() {
  const dx = mouseX - cursorX;
  const dy = mouseY - cursorY;
  
  cursorX += dx * 0.1;
  cursorY += dy * 0.1;
  
  cursorDot.style.left = `${cursorX}px`;
  cursorDot.style.top = `${cursorY}px`;
  cursorOutline.style.left = `${cursorX}px`;
  cursorOutline.style.top = `${cursorY}px`;
  
  requestAnimationFrame(animateCursor);
}
animateCursor();

// Interactive elements cursor effect
const interactiveElements = document.querySelectorAll(
  'a, button, .nav-link, .btn, .tech-icon, .project-link, .social-link'
);

interactiveElements.forEach(element => {
  element.addEventListener('mouseenter', () => {
    cursorOutline.style.width = '70px';
    cursorOutline.style.height = '70px';
    cursorOutline.style.opacity = '0.8';
    cursorOutline.style.borderColor = 'var(--secondary)';
  });
  
  element.addEventListener('mouseleave', () => {
    cursorOutline.style.width = '50px';
    cursorOutline.style.height = '50px';
    cursorOutline.style.opacity = '0.6';
    cursorOutline.style.borderColor = 'var(--primary)';
  });
});

// Enhanced Particle System (reduced for performance)
function createEnhancedParticles() {
  const particlesContainer = document.querySelector('.floating-shapes');
  if (!particlesContainer) return;
  
  const colors = ['#667eea', '#764ba2', '#f093fb', '#f5576c', '#4facfe', '#00f2fe', '#fa709a', '#fee140'];
  
  // Only create 10 particles instead of 30
  for (let i = 0; i < 10; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    const size = Math.random() * 15 + 5;
    const color1 = colors[Math.floor(Math.random() * colors.length)];
    const color2 = colors[Math.floor(Math.random() * colors.length)];
    
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.background = `linear-gradient(45deg, ${color1}, ${color2})`;
    particle.style.borderRadius = '50%';
    particle.style.position = 'absolute';
    particle.style.left = `${Math.random() * 100}vw`;
    particle.style.top = `${Math.random() * 100}vh`;
    particle.style.opacity = Math.random() * 0.3 + 0.1;
    particle.style.filter = 'blur(1px)';
    particle.style.animation = `float ${Math.random() * 15 + 10}s ease-in-out infinite`;
    particle.style.animationDelay = `${Math.random() * 5}s`;
    
    particlesContainer.appendChild(particle);
  }
}

// Create floating orbs (reduced for performance)
function createFloatingOrbs() {
  const container = document.querySelector('.floating-shapes');
  if (!container) return;
  
  // Only create 2 orbs instead of 5
  for (let i = 0; i < 2; i++) {
    const orb = document.createElement('div');
    orb.className = 'floating-orb';
    
    orb.style.width = `${Math.random() * 200 + 100}px`;
    orb.style.height = orb.style.width;
    orb.style.background = `radial-gradient(circle, rgba(102, 126, 234, 0.1), transparent)`;
    orb.style.borderRadius = '50%';
    orb.style.position = 'absolute';
    orb.style.left = `${Math.random() * 100}vw`;
    orb.style.top = `${Math.random() * 100}vh`;
    orb.style.filter = 'blur(40px)';
    orb.style.animation = `float ${Math.random() * 20 + 15}s ease-in-out infinite`;
    orb.style.animationDelay = `${Math.random() * 10}s`;
    
    container.appendChild(orb);
  }
}

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  });
});

// Back to Top Button
const backToTop = document.getElementById('back-to-top');

if (backToTop) {
  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
      backToTop.style.display = 'flex';
    } else {
      backToTop.style.display = 'none';
    }
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// Scroll Animations
const scrollObserverOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const scrollObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate');
    }
  });
}, scrollObserverOptions);

// Observe all sections and cards
document.querySelectorAll('section, .project-card, .feature-card, .skill-category').forEach(el => {
  scrollObserver.observe(el);
});

// Counter Animation
const statCounters = document.querySelectorAll('.stat-value');

const startCounter = (counter) => {
  const target = parseInt(counter.getAttribute('data-count'));
  if (!target) return; // Skip if no data-count attribute
  
  const duration = 2000;
  const step = Math.floor(target / (duration / 16));
  let current = 0;
  
  const updateCounter = () => {
    current += step;
    if (current < target) {
      counter.textContent = current;
      requestAnimationFrame(updateCounter);
    } else {
      counter.textContent = target + '+';
    }
  };
  
  updateCounter();
};

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      startCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

statCounters.forEach(counter => {
  counterObserver.observe(counter);
});

// Form Submission with mailto fallback
const contactForm = document.querySelector('.contact-form form');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    // Get form data
    const formData = new FormData(contactForm);
    const name = formData.get('name') || '';
    const email = formData.get('email') || '';
    const subject = formData.get('subject') || 'Portfolio Contact';
    const message = formData.get('message') || '';
    
    // Show loading state
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitBtn.disabled = true;
    
    // Use mailto directly
    const encodedSubject = encodeURIComponent(`${subject} from ${name}`);
    const encodedBody = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
    const mailtoLink = `mailto:erasmus035@gmail.com?subject=${encodedSubject}&body=${encodedBody}`;
    
    showNotification('Opening your email client...', 'info');
    setTimeout(() => {
      window.location.href = mailtoLink;
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
      contactForm.reset();
    }, 1000);
  });
}

// Typing Effect
const typingText = document.querySelector('.typing-text');
if (typingText) {
  const text = typingText.textContent;
  typingText.textContent = '';
  
  let i = 0;
  const typeWriter = () => {
    if (i < text.length) {
      typingText.textContent += text.charAt(i);
      i++;
      setTimeout(typeWriter, 100);
    }
  };
  
  // Start typing when hero section is in view
  const heroObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      setTimeout(typeWriter, 1000);
      heroObserver.unobserve(entries[0].target);
    }
  }, { threshold: 0.5 });
  
  heroObserver.observe(document.querySelector('#hero'));
}

// Magnetic Button Effect
const magneticButtons = document.querySelectorAll('.magnetic-button');

magneticButtons.forEach(button => {
  button.addEventListener('mousemove', (e) => {
    const rect = button.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = button.offsetHeight / 2;
    
    const deltaX = (x - centerX) / centerX * 10;
    const deltaY = (y - centerY) / centerY * 10;
    
    button.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
  });
  
  button.addEventListener('mouseleave', () => {
    button.style.transform = 'translate(0, 0)';
  });
});

// Parallax Effect
window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  const rate = scrolled * -0.5;
  
  document.querySelectorAll('.bg-blur-1, .bg-blur-2, .bg-blur-3').forEach((blur, index) => {
    blur.style.transform = `translateY(${rate * (index + 1) * 0.3}px)`;
  });
});

// Menu Toggle for Mobile
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    navLinks.classList.toggle('active');
    menuToggle.classList.toggle('active');
  });
  
  // Close menu when clicking on a link
  const navItems = navLinks.querySelectorAll('.nav-link');
  navItems.forEach(item => {
    item.addEventListener('click', () => {
      navLinks.classList.remove('active');
      menuToggle.classList.remove('active');
    });
  });
  
  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!menuToggle.contains(e.target) && !navLinks.contains(e.target)) {
      navLinks.classList.remove('active');
      menuToggle.classList.remove('active');
    }
  });
  
  // Prevent body scroll when menu is open
  const updateBodyScroll = () => {
    if (navLinks.classList.contains('active')) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  };
  
  const menuObserver = new MutationObserver(updateBodyScroll);
  menuObserver.observe(navLinks, { attributes: true, attributeFilter: ['class'] });
}

// Skill Bars Animation
const skillBars = document.querySelectorAll('.skill-progress');

const animateSkillBars = (entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const skillBar = entry.target;
      const width = skillBar.style.width;
      skillBar.style.width = '0';
      
      setTimeout(() => {
        skillBar.style.width = width;
      }, 300);
    }
  });
};

const skillObserver = new IntersectionObserver(animateSkillBars, {
  threshold: 0.5
});

skillBars.forEach(bar => {
  skillObserver.observe(bar);
});

// Enhanced animations on load
document.addEventListener('DOMContentLoaded', () => {
  // Initialize theme from localStorage
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'light') {
    document.body.classList.remove('dark-theme');
    document.body.classList.add('light-theme');
    const themeToggle = document.querySelector('.theme-toggle');
    if (themeToggle) {
      themeToggle.classList.add('light-theme');
    }
  }
  
  createEnhancedParticles();
  createFloatingOrbs();
  createMagicalElements();
  
  // Add loading animation
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.8s ease';
  
  setTimeout(() => {
    document.body.style.opacity = '1';
  }, 200);
  
  // Add parallax mouse effect
  document.addEventListener('mousemove', (e) => {
    const mouseX = e.clientX / window.innerWidth - 0.5;
    const mouseY = e.clientY / window.innerHeight - 0.5;
    
    document.querySelectorAll('.shape').forEach((shape, index) => {
      const speed = (index + 1) * 20;
      const x = mouseX * speed;
      const y = mouseY * speed;
      
      shape.style.transform = `translate(${x}px, ${y}px)`;
    });
  });
  
  // Initialize tooltips
  const tooltipElements = document.querySelectorAll('[data-tooltip]');
  tooltipElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
      const tooltip = document.createElement('div');
      tooltip.className = 'tooltip';
      tooltip.textContent = el.getAttribute('data-tooltip');
      document.body.appendChild(tooltip);
      
      const rect = el.getBoundingClientRect();
      tooltip.style.position = 'fixed';
      tooltip.style.left = `${rect.left + rect.width / 2}px`;
      tooltip.style.top = `${rect.top - 10}px`;
      tooltip.style.transform = 'translate(-50%, -100%)';
      tooltip.style.padding = '0.5rem 0.75rem';
      tooltip.style.background = 'var(--text-primary)';
      tooltip.style.color = 'white';
      tooltip.style.borderRadius = 'var(--radius-sm)';
      tooltip.style.fontSize = '0.75rem';
      tooltip.style.whiteSpace = 'nowrap';
      tooltip.style.zIndex = '10000';
      
      el._tooltip = tooltip;
    });
    
    el.addEventListener('mouseleave', () => {
      if (el._tooltip) {
        el._tooltip.remove();
        delete el._tooltip;
      }
    });
  });
});

// Create Magical Elements (reduced for performance)
function createMagicalElements() {
  const magicalContainer = document.createElement('div');
  magicalContainer.className = 'magical-sparkles';
  document.body.appendChild(magicalContainer);
  
  // Create sparkles (reduced from 50 to 10)
  for (let i = 0; i < 10; i++) {
    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';
    sparkle.style.left = `${Math.random() * 100}%`;
    sparkle.style.top = `${Math.random() * 100}%`;
    sparkle.style.animationDelay = `${Math.random() * 3}s`;
    sparkle.style.animationDuration = `${Math.random() * 2 + 2}s`;
    magicalContainer.appendChild(sparkle);
  }
  
  // Create stars (reduced from 30 to 5)
  for (let i = 0; i < 5; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.animationDelay = `${Math.random() * 5}s`;
    star.style.animationDuration = `${Math.random() * 3 + 2}s`;
    magicalContainer.appendChild(star);
  }
  
  // Add floating magical orbs (reduced from 8 to 2)
  for (let i = 0; i < 2; i++) {
    const orb = document.createElement('div');
    orb.className = 'magical-orb';
    orb.style.width = `${Math.random() * 100 + 50}px`;
    orb.style.height = orb.style.width;
    orb.style.left = `${Math.random() * 100}%`;
    orb.style.top = `${Math.random() * 100}%`;
    orb.style.background = `radial-gradient(circle, 
      rgba(${Math.random() * 255}, ${Math.random() * 255}, ${Math.random() * 255}, 0.1), 
      transparent)`;
    orb.style.borderRadius = '50%';
    orb.style.filter = 'blur(30px)';
    orb.style.animation = `float ${Math.random() * 15 + 10}s ease-in-out infinite`;
    orb.style.animationDelay = `${Math.random() * 10}s`;
    magicalContainer.appendChild(orb);
  }
}

// Footer Stats Animation
const footerStats = document.querySelectorAll('.stat-number');
if (footerStats.length > 0) {
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const stat = entry.target;
        const target = parseInt(stat.getAttribute('data-count'));
        if (target) {
          let current = 0;
          const increment = target / 50;
          
          const updateStat = () => {
            if (current < target) {
              current += increment;
              stat.textContent = Math.floor(current);
              setTimeout(updateStat, 30);
            } else {
              stat.textContent = target;
            }
          };
          
          updateStat();
        }
        statsObserver.unobserve(stat);
      }
    });
  }, { threshold: 0.5 });

  footerStats.forEach(stat => {
    statsObserver.observe(stat);
  });
}

// Show Notification Function
function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  notification.className = 'notification';
  notification.textContent = message;
  notification.style.position = 'fixed';
  notification.style.top = '20px';
  notification.style.right = '20px';
  notification.style.padding = '1rem 1.5rem';
  notification.style.background = type === 'success' ? 'var(--success)' : 'var(--primary)';
  notification.style.color = 'white';
  notification.style.borderRadius = 'var(--radius-md)';
  notification.style.boxShadow = 'var(--shadow-lg)';
  notification.style.zIndex = '10000';
  notification.style.animation = 'slideIn 0.3s ease';
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// Theme Toggle Function
function toggleTheme() {
  const body = document.body;
  const themeBtn = document.querySelector('.theme-toggle');
  
  if (body.classList.contains('dark-theme')) {
    body.classList.remove('dark-theme');
    body.classList.add('light-theme');
    if (themeBtn) {
      themeBtn.classList.add('light-theme');
    }
    localStorage.setItem('theme', 'light');
  } else {
    body.classList.remove('light-theme');
    body.classList.add('dark-theme');
    if (themeBtn) {
      themeBtn.classList.remove('light-theme');
    }
    localStorage.setItem('theme', 'dark');
  }
}

// Add theme toggle listener
const themeToggle = document.querySelector('.theme-toggle');
if (themeToggle) {
  themeToggle.addEventListener('click', toggleTheme);
}

// Scroll to Top Function
function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}

document.addEventListener('DOMContentLoaded', function() {
  
  // Section entry animations
  const sections = document.querySelectorAll('.section');
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });
  
  sections.forEach(section => {
    sectionObserver.observe(section);
  });
  
  // Back to top button
  const backToTopBtn = document.querySelector('.back-to-top');
  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 500) {
        backToTopBtn.classList.add('show');
      } else {
        backToTopBtn.classList.remove('show');
      }
    });
  }
  
  
  // Interactive elements highlight
  const interactiveElements = document.querySelectorAll('a, button, .nav-link, .project-card, .feature-card');
  interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(2)';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(1)';
    });
  });
  
  // Parallax effect
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.5;
    
    document.querySelectorAll('.shape').forEach((shape, index) => {
      shape.style.transform = `translateY(${rate * (index + 1) * 0.1}px)`;
    });
  });
  
  
  // Skill bars animation on scroll
  const skillBars = document.querySelectorAll('.skill-progress');
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const width = bar.style.width;
        bar.style.width = '0';
        
        setTimeout(() => {
          bar.style.width = width;
          bar.style.transition = 'width 1.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
        }, 300);
      }
    });
  }, { threshold: 0.5 });
  
  skillBars.forEach(bar => {
    skillObserver.observe(bar);
  });
  
});
