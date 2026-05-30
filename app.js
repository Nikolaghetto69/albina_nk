document.addEventListener('DOMContentLoaded', () => {
  
  // ===== SCROLL ANIMATIONS =====
  const animateElements = document.querySelectorAll('[data-animate]');
  const timelineItems = document.querySelectorAll('.timeline-item');
  const placeCards = document.querySelectorAll('.place-card');
  const galleryItems = document.querySelectorAll('.gallery-item');

  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);

  // Observe all animated elements
  animateElements.forEach(el => observer.observe(el));
  
  // Staggered animation for timeline
  timelineItems.forEach((item, index) => {
    setTimeout(() => {
      observer.observe(item);
    }, index * 100);
  });

  // Staggered animation for place cards
  placeCards.forEach((card, index) => {
    setTimeout(() => {
      observer.observe(card);
    }, index * 150);
  });

  // Gallery items animation
  galleryItems.forEach((item, index) => {
    setTimeout(() => {
      observer.observe(item);
    }, index * 100);
  });

  // ===== NAVBAR SCROLL EFFECT =====
  const navbar = document.querySelector('.navbar');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
      navbar.style.background = 'rgba(10, 22, 40, 0.98)';
      navbar.style.boxShadow = '0 5px 30px rgba(0,0,0,0.3)';
    } else {
      navbar.style.background = 'rgba(10, 22, 40, 0.95)';
      navbar.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
  });

  // ===== SMOOTH SCROLL FOR NAV LINKS =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        const offsetTop = target.offsetTop - 80;
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    });
  });

  // ===== PARALLAX EFFECT FOR HERO =====
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroContent = document.querySelector('.hero-content');
    const heroImage = document.querySelector('.hero-image');
    
    if (heroContent && scrolled < window.innerHeight) {
      heroContent.style.transform = `translateY(${scrolled * 0.4}px)`;
      heroContent.style.opacity = 1 - (scrolled / (window.innerHeight * 0.8));
    }
    
    if (heroImage) {
      heroImage.style.transform = `scale(1.1) translateY(${scrolled * 0.2}px)`;
    }
  });

  // ===== LAZY LOADING FOR IMAGES =====
  const images = document.querySelectorAll('img');
  
  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        if (img.dataset.src) {
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
          imageObserver.unobserve(img);
        }
      }
    });
  });

  images.forEach(img => imageObserver.observe(img));

  // ===== MAGNIFIC POPUP FOR GALLERY (Simple version) =====
  const galleryImages = document.querySelectorAll('.gallery-item img, .image-main img');
  
  galleryImages.forEach(img => {
    img.style.cursor = 'pointer';
    img.addEventListener('click', () => {
      openImageModal(img.src);
    });
  });

  function openImageModal(src) {
    const modal = document.createElement('div');
    modal.className = 'image-modal';
    modal.innerHTML = `
      <div class="modal-content">
        <button class="modal-close" onclick="this.closest('.image-modal').remove()">&times;</button>
        <img src="${src}" alt="Full size">
      </div>
    `;
    modal.style.cssText = `
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,0.95);
      z-index: 2000;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 40px;
      animation: fadeIn 0.3s ease;
    `;
    
    const style = document.createElement('style');
    style.textContent = `
      .image-modal .modal-content {
        max-width: 90%;
        max-height: 90%;
        position: relative;
      }
      .image-modal img {
        max-width: 100%;
        max-height: 90vh;
        object-fit: contain;
        border-radius: 8px;
      }
      .modal-close {
        position: absolute;
        top: -40px;
        right: 0;
        background: none;
        border: none;
        color: white;
        font-size: 2.5rem;
        cursor: pointer;
        width: 40px;
        height: 40px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
    `;
    
    modal.appendChild(style);
    document.body.appendChild(modal);
    
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.remove();
      }
    });
    
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        modal.remove();
      }
    });
  }

  // ===== COUNTER ANIMATION FOR STATS =====
  const counters = document.querySelectorAll('.info-item span');
  let countersAnimated = false;

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !countersAnimated) {
        countersAnimated = true;
        animateCounters();
      }
    });
  }, { threshold: 0.5 });

  const footerInfo = document.querySelector('.footer-info');
  if (footerInfo) {
    statsObserver.observe(footerInfo);
  }

  function animateCounters() {
    // Simple animation for visual effect
    counters.forEach(counter => {
      counter.style.transform = 'scale(1.2)';
      setTimeout(() => {
        counter.style.transform = 'scale(1)';
      }, 300);
    });
  }

  // ===== ACTIVE NAV LINK =====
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

    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

});