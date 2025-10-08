/* assets/js/script.js
   Lightweight interactions:
   - Pointer parallax for hero card
   - IntersectionObserver reveal
   - Lazy image loader
   - Smooth CTA scrolling
*/

document.addEventListener('DOMContentLoaded', () => {
    // --- Parallax on hero card ---
    (function() {
      const container = document.getElementById('hero-right');
      const card = document.querySelector('.device.parallax');
      if (!container || !card) return;
  
      container.addEventListener('pointermove', (e) => {
        const r = container.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width/2)) / r.width;
        const dy = (e.clientY - (r.top + r.height/2)) / r.height;
        const tx = (dx * 20).toFixed(2) + 'px';
        const ty = (dy * 14).toFixed(2) + 'px';
        const rot = (dx * 6).toFixed(2) + 'deg';
        card.style.setProperty('--tx', tx);
        card.style.setProperty('--ty', ty);
        card.style.setProperty('--rot', rot);
      });
  
      container.addEventListener('pointerleave', () => {
        card.style.setProperty('--tx', '0px');
        card.style.setProperty('--ty', '0px');
        card.style.setProperty('--rot', '0deg');
      });
    })();
  
    // --- IntersectionObserver for reveals ---
    (function(){
      const io = new IntersectionObserver((entries) => {
        entries.forEach(en => {
          if (en.isIntersecting) {
            en.target.classList.add('visible');
            // once visible, unobserve to save CPU
            io.unobserve(en.target);
          }
        });
      }, {threshold: 0.12});
      document.querySelectorAll('.reveal').forEach(el => io.observe(el));
    })();
  
    // --- Lazy load images (simple) ---
    (function(){
      const lazyImgs = document.querySelectorAll('img.lazy');
      if ('IntersectionObserver' in window) {
        const imgObs = new IntersectionObserver((entries, obs) => {
          entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const img = entry.target;
            const src = img.getAttribute('data-src');
            if (src) {
              img.src = src;
              img.onload = () => img.classList.add('loaded');
              img.removeAttribute('data-src');
            }
            obs.unobserve(img);
          });
        }, {threshold:0.1});
        lazyImgs.forEach(i => imgObs.observe(i));
      } else { // fallback
        lazyImgs.forEach(img => {
          const src = img.getAttribute('data-src');
          if (src) img.src = src;
        });
      }
    })();
  
    // --- CTA smooth scroll ---
    (function(){
      const btnProjects = document.getElementById('btn-projects');
      const btnContact = document.getElementById('btn-contact');
      if (btnProjects) btnProjects.addEventListener('click', (e) => {
        e.preventDefault();
        document.getElementById('projects').scrollIntoView({behavior:'smooth', block:'start'});
      });
      if (btnContact) btnContact.addEventListener('click', (e) => {
        e.preventDefault();
        document.getElementById('contact').scrollIntoView({behavior:'smooth', block:'center'});
      });
    })();
  
    // --- contact form placeholder ---
    (function(){
      const form = document.getElementById('contactForm');
      if (!form) return;
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = form.querySelector('button[type="submit"]');
        btn.disabled = true;
        btn.textContent = 'Sende…';
        setTimeout(() => {
          btn.textContent = 'Gesendet ✓';
          btn.style.background = 'linear-gradient(90deg, var(--accent), #e6c97a)';
        }, 900);
      });
    })();
  });
  