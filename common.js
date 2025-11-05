// Navigation functionality
(function() {
  let isMenuOpen = false;
  let isScrolled = false;

  const header = document.querySelector('header');
  const menuButton = document.querySelector('.menu-button');
  const menuOverlay = document.querySelector('.menu-overlay');
  const menuLinks = document.querySelectorAll('.menu-link');

  if (menuButton) {
    menuButton.addEventListener('click', function() {
      isMenuOpen = !isMenuOpen;
      menuOverlay.style.display = isMenuOpen ? 'flex' : 'none';
      menuButton.textContent = isMenuOpen ? '닫기' : '메뉴';
    });
  }

  // Scroll handler
  window.addEventListener('scroll', function() {
    const scrollPosition = window.scrollY;
    isScrolled = scrollPosition > 50;
    if (header) {
      if (isScrolled) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }
  });

  // Close menu on link click
  menuLinks.forEach(link => {
    link.addEventListener('click', function() {
      isMenuOpen = false;
      if (menuOverlay) menuOverlay.style.display = 'none';
      if (menuButton) menuButton.textContent = '메뉴';
    });
  });
})();

// GSAP animations
if (typeof gsap !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);

  // Hero section animations
  document.addEventListener('DOMContentLoaded', function() {
    const headline = document.querySelector('.headline');
    const ticker = document.querySelector('.ticker');
    const subtitle = document.querySelector('.subtitle');

    if (headline) {
      gsap.fromTo(headline, 
        { opacity: 0, y: 50 }, 
        { opacity: 1, y: 0, duration: 1.2, ease: "power3.out" }
      );
    }

    if (ticker) {
      gsap.fromTo(ticker, 
        { opacity: 0, x: -100 }, 
        { opacity: 1, x: 0, duration: 1, ease: "power3.out", delay: 0.4 }
      );
    }

    if (subtitle) {
      gsap.fromTo(subtitle, 
        { opacity: 0, y: 20 }, 
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", delay: 0.6 }
      );
    }

    // Section headers animation
    gsap.fromTo('.section-header', 
      { opacity: 0, x: -30 }, 
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: '.section-header',
          start: "top 85%",
        },
      }
    );

    // Portfolio items animation
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    if (portfolioItems.length > 0) {
      gsap.fromTo(portfolioItems, 
        { opacity: 0, y: 30 }, 
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: '.portfolio-section',
            start: "top 80%",
          },
        }
      );
    }
  });
}

