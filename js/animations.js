// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

// ============================================================
// 1. HERO ENTRANCE ANIMATION
// ============================================================
const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

heroTl
  .to('.hero__eyebrow', { opacity: 1, y: 0, duration: 0.8, delay: 0.3 })
  .to('.hero__title',   { opacity: 1, y: 0, duration: 1 }, '-=0.4')
  .to('.hero__subtitle',{ opacity: 1, y: 0, duration: 0.8 }, '-=0.6')
  .to('.btn',           { opacity: 1, y: 0, duration: 0.6 }, '-=0.5');

// ============================================================
// 2. SCROLL FADE IN CARDS
// ============================================================
gsap.utils.toArray('.card').forEach((card, i) => {
  gsap.to(card, {
    opacity: 1,
    y: 0,
    duration: 0.8,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: card,
      start: 'top 85%',
      toggleActions: 'play none none none'
    },
    delay: i * 0.15
  });
});

// ============================================================
// 3. COUNTER ANIMATION
// ============================================================
gsap.utils.toArray('.stat-number').forEach(counter => {
  const target = parseInt(counter.dataset.target);
  const obj = { val: 0 };

  ScrollTrigger.create({
    trigger: counter,
    start: 'top 80%',
    onEnter: () => {
      gsap.to(obj, {
        val: target,
        duration: 2,
        ease: 'power2.out',
        onUpdate: () => {
          counter.textContent = Math.round(obj.val) + (target >= 90 ? '%' : '+');
        }
      });
    }
  });
});

// ============================================================
// 4. PARALLAX LAYERS
// ============================================================
gsap.utils.toArray('.parallax__layer').forEach((layer, i) => {
  const speed = i === 0 ? -50 : -30;
  gsap.to(layer, {
    y: speed,
    ease: 'none',
    scrollTrigger: {
      trigger: '.parallax',
      start: 'top bottom',
      end: 'bottom top',
      scrub: true
    }
  });
});

// ============================================================
// 5. PINNED HORIZONTAL SCROLL
// ============================================================
const pinnedContainer = document.querySelector('.pinned-container');
const pinnedPanels = gsap.utils.toArray('.pinned-panel');

gsap.to(pinnedContainer, {
  x: () => -(pinnedContainer.scrollWidth - window.innerWidth),
  ease: 'none',
  scrollTrigger: {
    trigger: '.pinned-wrapper',
    pin: true,
    scrub: 1,
    start: 'top top',
    end: () => '+=' + pinnedContainer.scrollWidth
  }
});

// ============================================================
// 6. SECTION TITLE REVEAL
// ============================================================
gsap.utils.toArray('.section-title').forEach(title => {
  gsap.from(title, {
    opacity: 0,
    y: 30,
    duration: 1,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: title,
      start: 'top 80%'
    }
  });
});
