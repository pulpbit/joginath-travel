/* ==========================================
   JOGINATH TRAVEL - JavaScript
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ----- POPULAR ROUTES DATA -----
  const routes = [
    { from: 'Chandigarh', to: 'Delhi', distance: '260 km', time: '4.5 hrs' },
    { from: 'Delhi', to: 'Chandigarh', distance: '260 km', time: '4.5 hrs' },
    { from: 'Chandigarh', to: 'Manali', distance: '310 km', time: '7 hrs' },
    { from: 'Chandigarh', to: 'Shimla', distance: '115 km', time: '3 hrs' },
    { from: 'Chandigarh', to: 'Dharamshala', distance: '260 km', time: '6 hrs' },
    { from: 'Chandigarh', to: 'Dalhousie', distance: '340 km', time: '7.5 hrs' },
    { from: 'Chandigarh', to: 'Amritsar', distance: '230 km', time: '4.5 hrs' },
    { from: 'Chandigarh', to: 'Katra', distance: '370 km', time: '7 hrs' },
    { from: 'Chandigarh', to: 'Jammu', distance: '320 km', time: '6 hrs' },
    { from: 'Chandigarh', to: 'Srinagar', distance: '600 km', time: '12 hrs' },
    { from: 'Chandigarh', to: 'Kashmir', distance: '600 km', time: '12 hrs' },
    { from: 'Chandigarh', to: 'Leh Ladakh', distance: '900 km', time: '20 hrs' },
    { from: 'Chandigarh', to: 'Haridwar', distance: '200 km', time: '4 hrs' },
    { from: 'Chandigarh', to: 'Rishikesh', distance: '220 km', time: '4.5 hrs' },
    { from: 'Chandigarh', to: 'Mussoorie', distance: '240 km', time: '5 hrs' },
    { from: 'Chandigarh', to: 'Dehradun', distance: '180 km', time: '4 hrs' },
    { from: 'Chandigarh', to: 'Nainital', distance: '320 km', time: '6.5 hrs' },
    { from: 'Chandigarh', to: 'Jaipur', distance: '510 km', time: '8 hrs' },
    { from: 'Chandigarh', to: 'Agra', distance: '490 km', time: '7.5 hrs' },
    { from: 'Chandigarh', to: 'Mathura', distance: '430 km', time: '6.5 hrs' }
  ];

  const routesGrid = document.getElementById('routesGrid');

  routes.forEach(route => {
    const card = document.createElement('div');
    card.className = 'route-card';
    card.setAttribute('data-aos', 'fade-up');
    card.setAttribute('data-aos-delay', String(Math.floor(Math.random() * 300)));
    card.innerHTML = `
      <div class="route-card__icon"><i class="fas fa-route"></i></div>
      <div class="route-card__cities">${route.from} <span class="route-card__arrow"><i class="fas fa-arrow-right"></i></span> ${route.to}</div>
      <div class="route-card__meta">
        <span><i class="fas fa-road"></i> ${route.distance}</span>
        <span><i class="fas fa-clock"></i> ${route.time}</span>
      </div>
      <a href="#quote" class="btn btn--primary">Book Now <i class="fas fa-arrow-right"></i></a>
    `;
    routesGrid.appendChild(card);
  });

  // ----- STICKY HEADER -----
  const header = document.getElementById('header');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    if (currentScroll > 80) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    lastScroll = currentScroll;
  });

  // ----- MOBILE MENU -----
  const hamburger = document.getElementById('hamburger');
  const mainNav = document.getElementById('mainNav');
  const navLinks = document.querySelectorAll('.header__nav-link');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mainNav.classList.toggle('open');
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      mainNav.classList.remove('open');
    });
  });

  // ----- TESTIMONIALS SLIDER -----
  const track = document.getElementById('testimonialTrack');
  const dotsContainer = document.getElementById('testimonialDots');
  const cards = track.querySelectorAll('.testimonial-card');
  const prevBtn = document.querySelector('.testimonials__arrow--prev');
  const nextBtn = document.querySelector('.testimonials__arrow--next');
  let currentSlide = 0;
  let autoSlideInterval;

  cards.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'testimonials__dot' + (i === 0 ? ' active' : '');
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
  });

  function goToSlide(index) {
    currentSlide = index;
    const offset = -currentSlide * 100;
    track.style.transform = `translateX(${offset}%)`;
    document.querySelectorAll('.testimonials__dot').forEach((d, i) => {
      d.classList.toggle('active', i === currentSlide);
    });
  }

  function nextSlide() {
    currentSlide = (currentSlide + 1) % cards.length;
    goToSlide(currentSlide);
  }

  function prevSlide() {
    currentSlide = (currentSlide - 1 + cards.length) % cards.length;
    goToSlide(currentSlide);
  }

  prevBtn.addEventListener('click', () => { prevSlide(); resetAutoSlide(); });
  nextBtn.addEventListener('click', () => { nextSlide(); resetAutoSlide(); });

  function startAutoSlide() {
    autoSlideInterval = setInterval(nextSlide, 5000);
  }

  function resetAutoSlide() {
    clearInterval(autoSlideInterval);
    startAutoSlide();
  }

  startAutoSlide();

  // ----- FAQ ACCORDION -----
  const faqItems = document.querySelectorAll('.faq__item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq__question');
    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      faqItems.forEach(i => i.classList.remove('active'));
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });

  // Open first FAQ by default
  if (faqItems.length > 0) {
    faqItems[0].classList.add('active');
  }

  // ----- QUOTE FORM -----
  const quoteForm = document.getElementById('quoteForm');
  const quoteSuccess = document.getElementById('quoteSuccess');

  quoteForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = {
      tripType: document.getElementById('tripType').value,
      passengers: document.getElementById('passengers').value,
      pickup: document.getElementById('pickup').value,
      drop: document.getElementById('drop').value,
      travelDate: document.getElementById('travelDate').value,
      name: document.getElementById('travelerName').value,
      phone: document.getElementById('travelerPhone').value
    };

    if (!formData.tripType || !formData.passengers || !formData.pickup || !formData.drop ||
        !formData.travelDate || !formData.name || !formData.phone) {
      alert('Please fill in all fields');
      return;
    }

    console.log('Quote Request:', formData);
    quoteForm.reset();
    quoteForm.style.display = 'none';
    quoteSuccess.classList.add('show');
  });

  window.resetQuoteForm = function() {
    quoteSuccess.classList.remove('show');
    quoteForm.style.display = 'flex';
    quoteForm.reset();
  };

  // Set min date to today
  const today = new Date().toISOString().split('T')[0];
  document.getElementById('travelDate').setAttribute('min', today);

  // ----- COUNT-UP ANIMATION -----
  function animateCounters() {
    const counters = document.querySelectorAll('.about__stat-number');
    counters.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-count'));
      const increment = Math.ceil(target / 60);
      let current = 0;

      const updateCounter = () => {
        current += increment;
        if (current < target) {
          counter.textContent = current + '+';
          requestAnimationFrame(updateCounter);
        } else {
          counter.textContent = target + '+';
        }
      };

      updateCounter();
    });
  }

  // ----- OBSERVER FOR COUNT-UP -----
  const aboutSection = document.querySelector('.about');
  let countersAnimated = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !countersAnimated) {
        countersAnimated = true;
        animateCounters();
      }
    });
  }, { threshold: 0.5 });

  if (aboutSection) {
    observer.observe(aboutSection);
  }

  // ----- BACK TO TOP -----
  const backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 500) {
      backToTop.classList.add('show');
    } else {
      backToTop.classList.remove('show');
    }
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ----- AOS INIT -----
  AOS.init({
    duration: 800,
    easing: 'ease-out-cubic',
    once: true,
    offset: 100
  });

  // ----- SMOOTH SCROLL FOR NAV -----
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const headerOffset = 75;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      }
    });
  });

});
