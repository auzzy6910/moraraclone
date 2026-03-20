// ===== Countdown Timer =====
function startCountdown() {
  const hoursEl = document.getElementById('hours');
  const minutesEl = document.getElementById('minutes');
  const secondsEl = document.getElementById('seconds');

  if (!hoursEl || !minutesEl || !secondsEl) return;

  let totalSeconds = 2 * 3600 + 45 * 60;

  function updateTimer() {
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;

    hoursEl.textContent = String(h).padStart(2, '0');
    minutesEl.textContent = String(m).padStart(2, '0');
    secondsEl.textContent = String(s).padStart(2, '0');

    if (totalSeconds > 0) {
      totalSeconds--;
    } else {
      totalSeconds = 2 * 3600 + 45 * 60;
    }
  }

  updateTimer();
  setInterval(updateTimer, 1000);
}

// ===== Mobile Navigation Toggle =====
function setupMobileNav() {
  const toggle = document.getElementById('mobileToggle');
  const navLinks = document.querySelector('.nav-links');

  if (!toggle || !navLinks) return;

  toggle.addEventListener('click', function() {
    navLinks.classList.toggle('active');
  });

  document.addEventListener('click', function(e) {
    if (!toggle.contains(e.target) && !navLinks.contains(e.target)) {
      navLinks.classList.remove('active');
    }
  });
}

// ===== Carousel Dots =====
function setupCarouselDots() {
  const dotsContainer = document.getElementById('carouselDots');
  if (!dotsContainer) return;

  const totalDots = 10;
  for (let i = 0; i < totalDots; i++) {
    const dot = document.createElement('span');
    dot.className = 'carousel-dot' + (i === totalDots - 1 ? ' active' : '');
    dotsContainer.appendChild(dot);
  }
}

// ===== Scroll Track Auto-scroll =====
function setupAutoScroll() {
  const track = document.getElementById('scrollTrack');
  if (!track) return;

  let scrollDirection = 1;
  let scrollAmount = 1;

  function autoScroll() {
    if (track.scrollLeft >= track.scrollWidth - track.clientWidth) {
      scrollDirection = -1;
    } else if (track.scrollLeft <= 0) {
      scrollDirection = 1;
    }
    track.scrollLeft += scrollAmount * scrollDirection;
  }

  let interval = setInterval(autoScroll, 30);

  track.addEventListener('mouseenter', () => clearInterval(interval));
  track.addEventListener('mouseleave', () => {
    interval = setInterval(autoScroll, 30);
  });
}

// ===== Shop Page Filters =====
function setupShopFilters() {
  const filterItems = document.querySelectorAll('.filter-item');
  const productCards = document.querySelectorAll('.shop-grid .product-card');
  const productCount = document.querySelector('.shop-count');

  if (!filterItems.length) return;

  filterItems.forEach(item => {
    item.addEventListener('click', function() {
      filterItems.forEach(fi => fi.classList.remove('active'));
      this.classList.add('active');

      const category = this.dataset.category;
      let visibleCount = 0;

      productCards.forEach(card => {
        if (category === 'all' || card.dataset.category === category) {
          card.style.display = '';
          visibleCount++;
        } else {
          card.style.display = 'none';
        }
      });

      if (productCount) {
        productCount.textContent = visibleCount + ' products';
      }
    });
  });
}

// ===== Contact Form =====
function setupContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    form.reset();
  });
}

// ===== Newsletter Form =====
function setupNewsletter() {
  const btn = document.querySelector('.btn-subscribe');
  if (!btn) return;

  btn.addEventListener('click', function() {
    const input = document.querySelector('.newsletter-input');
    if (input && input.value) {
      alert('Thank you for subscribing!');
      input.value = '';
    }
  });
}

// ===== Add to Cart =====
function setupAddToCart() {
  const buttons = document.querySelectorAll('.add-cart-btn');
  buttons.forEach(btn => {
    btn.addEventListener('click', function() {
      const name = this.closest('.product-info').querySelector('.product-name').textContent;
      alert(name + ' added to cart!');
    });
  });
}

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', function() {
  startCountdown();
  setupMobileNav();
  setupCarouselDots();
  setupAutoScroll();
  setupShopFilters();
  setupContactForm();
  setupNewsletter();
  setupAddToCart();
});
