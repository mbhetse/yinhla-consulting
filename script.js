// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
});

// Mobile hamburger menu
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  // Close menu when a link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

// FAQ accordion
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const answer = btn.nextElementSibling;
    const isOpen = btn.classList.contains('open');

    // Close all
    document.querySelectorAll('.faq-question.open').forEach(openBtn => {
      openBtn.classList.remove('open');
      openBtn.nextElementSibling.classList.remove('open');
    });

    // Open clicked (if it was closed)
    if (!isOpen) {
      btn.classList.add('open');
      answer.classList.add('open');
    }
  });
});

// Contact form — sends to info@yinhlaconsulting.co.za via Web3Forms
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');
const WEB3FORMS_KEY = 'e327ccdf-4b6a-423d-9526-d027d77db4e6'; // Replace with your key from web3forms.com

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';
    submitBtn.disabled = true;

    // Gather form fields
    const data = {
      access_key: WEB3FORMS_KEY,
      to_email: 'info@yinhlaconsulting.co.za',
      subject: `New Enquiry — ${contactForm.querySelector('#service')?.value || 'General Enquiry'}`,
      name:    contactForm.querySelector('#firstName')?.value + ' ' + (contactForm.querySelector('#lastName')?.value || ''),
      email:   contactForm.querySelector('#email')?.value,
      phone:   contactForm.querySelector('#phone')?.value || 'Not provided',
      role:    contactForm.querySelector('#role')?.value || 'Not specified',
      service: contactForm.querySelector('#service')?.value || 'Not specified',
      message: contactForm.querySelector('#message')?.value,
    };

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (result.success) {
        formSuccess.classList.add('show');
        contactForm.reset();
        setTimeout(() => formSuccess.classList.remove('show'), 8000);
      } else {
        alert('Something went wrong. Please email us directly at info@yinhlaconsulting.co.za');
      }
    } catch (err) {
      alert('Could not send message. Please email us directly at info@yinhlaconsulting.co.za');
    } finally {
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
    }
  });
}
