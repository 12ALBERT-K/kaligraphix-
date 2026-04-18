
  // CURSOR
  const cursor = document.getElementById('cursor');
  const ring = document.getElementById('cursorRing');
  let mx = 0, my = 0, rx = 0, ry = 0;
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; cursor.style.left = mx + 'px'; cursor.style.top = my + 'px'; });
  function animRing() { rx += (mx - rx) * 0.12; ry += (my - ry) * 0.12; ring.style.left = rx + 'px'; ring.style.top = ry + 'px'; requestAnimationFrame(animRing); }
  animRing();
  document.querySelectorAll('a, button, .portfolio-card, .upload-zone, select').forEach(el => {
    el.addEventListener('mouseenter', () => { ring.style.width = '60px'; ring.style.height = '60px'; cursor.style.width = '6px'; cursor.style.height = '6px'; });
    el.addEventListener('mouseleave', () => { ring.style.width = '40px'; ring.style.height = '40px'; cursor.style.width = '12px'; cursor.style.height = '12px'; });
  });

  // NAVBAR
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => navbar.classList.toggle('scrolled', window.scrollY > 60));

  // SCROLL ANIMATIONS
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
  }, { threshold: 0.15 });
  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

  // IMAGE UPLOAD
  const fileInput = document.getElementById('fileInput');
  const grid = document.getElementById('portfolioGrid');
  const uploadZone = document.getElementById('uploadZone');

  const categories = ['Poster Design', 'Flyer Design', 'Event Design', 'Brand Visual', 'Promo Design'];
  const titles = ['Bold Statement', 'Night Vision', 'Urban Energy', 'Colour Theory', 'The Pitch', 'Raw Form', 'Electric Dreams', 'The Cut'];

  function addImage(src, name) {
    // Remove placeholders on first upload
    const placeholders = grid.querySelectorAll('.placeholder-card');
    if (placeholders.length > 0) { placeholders.forEach(p => p.remove()); grid.classList.add('has-uploads'); }

    const card = document.createElement('div');
    card.className = 'portfolio-card';
    const idx = Math.floor(Math.random() * titles.length);
    const cidx = Math.floor(Math.random() * categories.length);
    card.innerHTML = `
      <img src="${src}" alt="${name}" loading="lazy">
      <div class="portfolio-card-overlay">
        <div class="card-category">${categories[cidx]}</div>
        <div class="card-title">${titles[idx]}</div>
      </div>
      <button class="card-delete" title="Remove">✕</button>
    `;
    card.querySelector('.card-delete').addEventListener('click', e => {
      e.stopPropagation();
      card.style.transform = 'scale(0.9)'; card.style.opacity = '0'; card.style.transition = 'all 0.3s';
      setTimeout(() => {
        card.remove();
        if (!grid.querySelectorAll('.portfolio-card').length) {
          grid.classList.remove('has-uploads');
          ['P','F','B'].forEach((l,i) => {
            const tags = ['Poster Design','Flyer Design','Brand Design'];
            const ph = document.createElement('div');
            ph.className = 'placeholder-card';
            ph.innerHTML = `<div class="ph-line h top"></div><div class="ph-line h mid"></div><div class="ph-line v"></div><div class="ph-letter">${l}</div><div class="ph-tag">${tags[i]}</div>`;
            grid.appendChild(ph);
          });
        }
      }, 300);
    });
    grid.appendChild(card);
  }

  fileInput.addEventListener('change', e => {
    Array.from(e.target.files).forEach(file => {
      const reader = new FileReader();
      reader.onload = ev => addImage(ev.target.result, file.name);
      reader.readAsDataURL(file);
    });
    fileInput.value = '';
  });

  // Drag & Drop
  uploadZone.addEventListener('dragover', e => { e.preventDefault(); uploadZone.classList.add('drag-over'); });
  uploadZone.addEventListener('dragleave', () => uploadZone.classList.remove('drag-over'));
  uploadZone.addEventListener('drop', e => {
    e.preventDefault(); uploadZone.classList.remove('drag-over');
    Array.from(e.dataTransfer.files).filter(f => f.type.startsWith('image/')).forEach(file => {
      const reader = new FileReader();
      reader.onload = ev => addImage(ev.target.result, file.name);
      reader.readAsDataURL(file);
    });
  });

  // CONTACT FORM
  document.getElementById('contactForm').addEventListener('submit', e => {
    e.preventDefault();
    e.target.style.display = 'none';
    document.getElementById('formSuccess').classList.add('show');
  });
