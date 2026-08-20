document.addEventListener('DOMContentLoaded', () => {
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navPanel = document.querySelector('.nav-panel');
  const navLinks = document.querySelectorAll('.nav-panel a, .desktop-nav a');
  const revealItems = document.querySelectorAll('.reveal');
  const tabs = document.querySelectorAll('[data-tab-target]');
  const galleryGrids = document.querySelectorAll('.gallery-grid');
  const lightbox = document.querySelector('.lightbox');
  const lightboxImage = document.querySelector('.lightbox-image');
  const lightboxCaption = document.querySelector('.lightbox-caption');
  const galleryImages = document.querySelectorAll('[data-lightbox]');

  if (mobileToggle && navPanel) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = navPanel.classList.toggle('is-open');
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navPanel.classList.remove('is-open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.14,
  });

  revealItems.forEach((item) => {
    revealObserver.observe(item);
  });

  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.spotlight-dots button');
  let activeSlideIndex = 0;

  const updateSlide = (index) => {
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === index);
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle('is-active', i === index);
      dot.setAttribute('aria-selected', String(i === index));
    });
  };

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      activeSlideIndex = index;
      updateSlide(activeSlideIndex);
    });
  });

  setInterval(() => {
    activeSlideIndex = (activeSlideIndex + 1) % slides.length;
    updateSlide(activeSlideIndex);
  }, 5000);

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tabTarget;

      tabs.forEach((button) => {
        const isActive = button === tab;
        button.classList.toggle('is-active', isActive);
        button.setAttribute('aria-selected', String(isActive));
      });

      galleryGrids.forEach((grid) => {
        const isActive = grid.dataset.gallery === target;
        grid.classList.toggle('is-active', isActive);
      });
    });
  });

  const openLightbox = (src, alt) => {
    if (!lightbox || !lightboxImage || !lightboxCaption) return;
    lightboxImage.src = src;
    lightboxImage.alt = alt;
    lightboxCaption.textContent = alt;
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  galleryImages.forEach((image) => {
    const openFromGallery = () => {
      const src = image.dataset.lightbox;
      const alt = image.dataset.alt;
      openLightbox(src, alt);
    };

    image.addEventListener('click', openFromGallery);
    image.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openFromGallery();
      }
    });
  });

  if (lightbox) {
    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && lightbox && lightbox.classList.contains('is-open')) {
      closeLightbox();
    }
  });

  const closeButton = document.querySelector('.lightbox-close');
  if (closeButton) {
    closeButton.addEventListener('click', closeLightbox);
  }

  const yearNode = document.querySelector('[data-year]');
  if (yearNode) {
    yearNode.textContent = new Date().getFullYear();
  }
});
