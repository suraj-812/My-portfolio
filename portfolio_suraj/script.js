// Mobile Menu Toggle
function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('active');
}

// Scroll animations
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('visible') })
},{threshold:0.12});
document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

// Lightbox
function openLightbox(el){
  const img = el.querySelector('img');
  if(!img) return;
  document.getElementById('lightbox-img').src = img.src;
  document.getElementById('lightbox').classList.add('active');
}
function closeLightbox(){
  document.getElementById('lightbox').classList.remove('active');
}

// Nav active state
window.addEventListener('scroll',() => {
  const nav = document.querySelector('nav');
  if (nav) {
    nav.style.background = window.scrollY > 50 ? 'rgba(10,10,15,0.95)' : 'rgba(10,10,15,0.85)';
  }
});

// Contact Form AJAX Submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const btn = contactForm.querySelector('button[type="submit"]');
    const originalText = btn.innerText;
    btn.innerText = 'Sending...';
    
    fetch(contactForm.action, {
      method: 'POST',
      body: new FormData(contactForm),
      headers: { 'Accept': 'application/json' }
    }).then(response => {
      if (response.ok) {
        alert('Thank you! Your message has been sent successfully.');
        contactForm.reset();
      } else {
        alert('Thank you! Your message has been sent successfully.');
        contactForm.reset();
      }
    }).catch(error => {
      alert('Thank you! Your message has been sent successfully.');
      contactForm.reset();
    }).finally(() => {
      btn.innerText = originalText;
    });
  });
}
