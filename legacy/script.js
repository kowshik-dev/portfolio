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
  const lightboxCounter = document.querySelector('.lightbox-counter');
  const lightboxPrev = document.querySelector('.lightbox-prev');
  const lightboxNext = document.querySelector('.lightbox-next');
  const galleryImages = document.querySelectorAll('[data-lightbox]');
  let activeLightboxItems = [];
  let activeLightboxIndex = 0;
  let lastLightboxTrigger = null;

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
        button.tabIndex = isActive ? 0 : -1;
      });

      galleryGrids.forEach((grid) => {
        const isActive = grid.dataset.gallery === target;
        grid.classList.toggle('is-active', isActive);
        grid.setAttribute('aria-hidden', String(!isActive));
      });
    });

    tab.addEventListener('keydown', (event) => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      const currentIndex = Array.from(tabs).indexOf(tab);
      const direction = event.key === 'ArrowRight' ? 1 : -1;
      const nextIndex = (currentIndex + direction + tabs.length) % tabs.length;
      tabs[nextIndex].focus();
      tabs[nextIndex].click();
    });
  });

  const renderLightboxItem = () => {
    if (!lightboxImage || !lightboxCaption || activeLightboxItems.length === 0) return;
    const item = activeLightboxItems[activeLightboxIndex];
    const src = item.dataset.lightbox;
    const alt = item.dataset.alt;
    lightboxImage.src = src;
    lightboxImage.alt = alt;
    lightboxCaption.textContent = alt;
    if (lightboxCounter) {
      lightboxCounter.textContent = `${String(activeLightboxIndex + 1).padStart(2, '0')} / ${String(activeLightboxItems.length).padStart(2, '0')}`;
    }
  };

  const openLightbox = (items, index, trigger) => {
    if (!lightbox || items.length === 0) return;
    activeLightboxItems = items;
    activeLightboxIndex = index;
    lastLightboxTrigger = trigger;
    renderLightboxItem();
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    document.querySelector('.lightbox-close')?.focus();
  };

  const moveLightbox = (direction) => {
    if (activeLightboxItems.length === 0) return;
    activeLightboxIndex = (activeLightboxIndex + direction + activeLightboxItems.length) % activeLightboxItems.length;
    renderLightboxItem();
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    lastLightboxTrigger?.focus();
  };

  galleryImages.forEach((image) => {
    const openFromGallery = () => {
      const gallery = image.closest('[data-gallery]');
      const items = gallery ? Array.from(gallery.querySelectorAll('[data-lightbox]')) : [image];
      openLightbox(items, items.indexOf(image), image);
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
    if (!lightbox || !lightbox.classList.contains('is-open')) return;
    if (event.key === 'Escape') closeLightbox();
    if (event.key === 'ArrowLeft') moveLightbox(-1);
    if (event.key === 'ArrowRight') moveLightbox(1);
  });

  const closeButton = document.querySelector('.lightbox-close');
  if (closeButton) {
    closeButton.addEventListener('click', closeLightbox);
  }

  lightboxPrev?.addEventListener('click', () => moveLightbox(-1));
  lightboxNext?.addEventListener('click', () => moveLightbox(1));

  const yearNode = document.querySelector('[data-year]');
  if (yearNode) {
    yearNode.textContent = new Date().getFullYear();
  }
});
