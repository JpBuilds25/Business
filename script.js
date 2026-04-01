// ==================== MOBILE HAMBURGER MENU ====================
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });

  // Close mobile menu when a nav link is clicked
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
    });
  });
}

// ==================== STICKY NAVBAR SHADOW EFFECT ====================
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 10) {
    navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.2)';
  } else {
    navbar.style.boxShadow = 'none';
  }
});

// ==================== CONTACT FORM VALIDATION ====================
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const messageInput = document.getElementById('message');
  const nameError = document.getElementById('nameError');
  const emailError = document.getElementById('emailError');
  const messageError = document.getElementById('messageError');
  const formFeedback = document.getElementById('formFeedback');

  function validateName() {
    const name = nameInput.value.trim();
    if (name === '') {
      nameError.textContent = 'Name is required';
      return false;
    } else if (name.length < 2) {
      nameError.textContent = 'Name must be at least 2 characters';
      return false;
    } else {
      nameError.textContent = '';
      return true;
    }
  }

  function validateEmail() {
    const email = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/;
    if (email === '') {
      emailError.textContent = 'Email is required';
      return false;
    } else if (!emailRegex.test(email)) {
      emailError.textContent = 'Please enter a valid email address';
      return false;
    } else {
      emailError.textContent = '';
      return true;
    }
  }

  function validateMessage() {
    const message = messageInput.value.trim();
    if (message === '') {
      messageError.textContent = 'Message is required';
      return false;
    } else if (message.length < 10) {
      messageError.textContent = 'Message must be at least 10 characters';
      return false;
    } else {
      messageError.textContent = '';
      return true;
    }
  }

  nameInput.addEventListener('input', validateName);
  emailInput.addEventListener('input', validateEmail);
  messageInput.addEventListener('input', validateMessage);

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isMessageValid = validateMessage();
    
    if (isNameValid && isEmailValid && isMessageValid) {
      formFeedback.textContent = '✓ Message sent successfully! We\'ll get back to you soon.';
      formFeedback.className = 'form-feedback success';
      contactForm.reset();
      
      setTimeout(() => {
        formFeedback.textContent = '';
        formFeedback.className = 'form-feedback';
      }, 5000);
    } else {
      formFeedback.textContent = '✗ Please fix the errors above before submitting.';
      formFeedback.className = 'form-feedback error';
      
      setTimeout(() => {
        formFeedback.textContent = '';
        formFeedback.className = 'form-feedback';
      }, 4000);
    }
  });
}

// ==================== SCROLL REVEAL ANIMATION FOR CARDS ====================
const revealElements = () => {
  const elements = document.querySelectorAll('.highlight-card, .service-card-large, .project-card, .about-card');
  elements.forEach(el => {
    const elementTop = el.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    if (elementTop < windowHeight - 80) {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }
  });
};

// Set initial state for animated elements
document.querySelectorAll('.highlight-card, .service-card-large, .project-card, .about-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(25px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
});

window.addEventListener('scroll', revealElements);
window.addEventListener('load', revealElements);