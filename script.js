const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-links a');
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');
const yearElement = document.getElementById('year');

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('is-open');
    navToggle.classList.toggle('is-open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('is-open');
      navToggle.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

const sections = document.querySelectorAll('main section[id]');
const setActiveLink = () => {
  const scrollPosition = window.scrollY + 120;

  sections.forEach((section) => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');
    const link = document.querySelector(`.nav-links a[href="#${id}"]`);

    if (!link) return;

    const isInView = scrollPosition >= top && scrollPosition < top + height;
    link.classList.toggle('active', isInView);
  });
};

window.addEventListener('scroll', setActiveLink);
setActiveLink();

const revealItems = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15,
  }
);

revealItems.forEach((item) => revealObserver.observe(item));

const testimonialTrack = document.getElementById('testimonialTrack');
const testimonialCards = document.querySelectorAll('.testimonial-card');
const prevButton = document.getElementById('prevTestimonial');
const nextButton = document.getElementById('nextTestimonial');

if (testimonialTrack && testimonialCards.length) {
  let slideIndex = 0;

  const updateSlides = () => {
    const isMobile = window.innerWidth <= 768;

    if (!isMobile) {
      testimonialCards.forEach((card) => card.classList.remove('active'));
      testimonialTrack.style.transform = 'translateX(0)';
      return;
    }

    testimonialCards.forEach((card, index) => {
      card.classList.toggle('active', index === slideIndex);
    });

    testimonialTrack.style.transform = 'translateX(0)';
  };

  prevButton?.addEventListener('click', () => {
    if (window.innerWidth <= 768) {
      slideIndex = (slideIndex - 1 + testimonialCards.length) % testimonialCards.length;
      updateSlides();
    }
  });

  nextButton?.addEventListener('click', () => {
    if (window.innerWidth <= 768) {
      slideIndex = (slideIndex + 1) % testimonialCards.length;
      updateSlides();
    }
  });

  window.addEventListener('resize', updateSlides);
  updateSlides();
}

if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const name = (formData.get('fullName') || '').toString().trim();
    const email = (formData.get('email') || '').toString().trim();
    const phone = (formData.get('phone') || '').toString().trim();
    const service = (formData.get('service') || '').toString().trim();
    const message = (formData.get('message') || '').toString().trim();

    if (!name || !email || !phone || !service || !message) {
      formMessage.textContent = 'Please complete all required fields before sending your message.';
      formMessage.className = 'form-message error';
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      formMessage.textContent = 'Please enter a valid email address.';
      formMessage.className = 'form-message error';
      return;
    }

    formMessage.textContent = 'Thank you! Your message has been sent successfully. We will get back to you soon.';
    formMessage.className = 'form-message success';
    contactForm.reset();
  });
}

