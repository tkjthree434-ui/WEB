// Inisialisasi Lucide Icons
lucide.createIcons();

// ==================== 1. GENERATOR BINTANG & METEOR ====================
const starsContainer = document.getElementById('stars-container');
const meteorsContainer = document.getElementById('meteors-container');

for (let i = 0; i < 90; i++) {
  const star = document.createElement('div');
  star.className = 'star';
  const size = Math.random() * 2.5 + 1;
  star.style.width = `${size}px`;
  star.style.height = `${size}px`;
  star.style.top = `${Math.random() * 100}%`;
  star.style.left = `${Math.random() * 100}%`;
  star.style.setProperty('--duration', `${Math.random() * 3 + 2}s`);
  star.style.animationDelay = `${Math.random() * 4}s`;
  starsContainer.appendChild(star);
}

for (let i = 0; i < 4; i++) {
  const meteor = document.createElement('div');
  meteor.className = 'meteor';
  meteor.style.top = `${Math.random() * 45}%`;
  meteor.style.left = `${60 + Math.random() * 40}%`;
  meteor.style.animationDelay = `${i * 2.5}s`;
  meteorsContainer.appendChild(meteor);
}

// ==================== 1B. WIREFRAME NETWORK GLOBE ====================
(function renderWireframeGlobe() {
  const meshGroup = document.getElementById('wireframe-mesh');
  const nodesGroup = document.getElementById('wireframe-nodes');
  if (!meshGroup || !nodesGroup) return;

  const cx = 120;
  const cy = 120;
  const r = 102;
  const latCount = 7;
  const lonCount = 12;
  const svgNS = 'http://www.w3.org/2000/svg';

  function createSvgEl(tag, attrs) {
    const el = document.createElementNS(svgNS, tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    return el;
  }

  // Garis lintang (horizontal melengkung)
  for (let i = 1; i < latCount; i++) {
    const phi = (i / latCount) * Math.PI - Math.PI / 2;
    const y = cy + r * Math.sin(phi);
    const rx = Math.max(4, r * Math.cos(phi));
    const ry = Math.max(2, rx * 0.22);
    meshGroup.appendChild(
      createSvgEl('ellipse', {
        cx: cx.toFixed(1),
        cy: y.toFixed(1),
        rx: rx.toFixed(1),
        ry: ry.toFixed(1)
      })
    );
  }

  // Garis bujur (meridian) & titik simpul jaringan
  for (let j = 0; j < lonCount; j++) {
    const theta = (j / lonCount) * Math.PI * 2;
    const xOffset = r * Math.cos(theta);
    const rx = Math.max(3, Math.abs(xOffset));

    meshGroup.appendChild(
      createSvgEl('ellipse', {
        cx: cx.toFixed(1),
        cy: cy.toFixed(1),
        rx: rx.toFixed(1),
        ry: r.toFixed(1)
      })
    );

    for (let i = 1; i < latCount; i++) {
      const phi = (i / latCount) * Math.PI - Math.PI / 2;
      const py = cy + r * Math.sin(phi);
      const latRadius = r * Math.cos(phi);
      const px = cx + latRadius * Math.cos(theta);
      const depth = Math.sin(theta) * Math.cos(phi);

      if (depth > -0.15) {
        nodesGroup.appendChild(
          createSvgEl('circle', {
            cx: px.toFixed(1),
            cy: py.toFixed(1),
            r: depth > 0.35 ? '1.8' : '1.2',
            opacity: depth > 0.35 ? '0.9' : '0.45'
          })
        );
      }
    }
  }
})();

// ==================== 2. EFEK TYPEWRITER BERGANTIAN ====================
const typewriterEl = document.getElementById('typewriter-text');
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const currentWord = typewriterWords[wordIndex];

  if (isDeleting) {
    typewriterEl.textContent = currentWord.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typewriterEl.textContent = currentWord.substring(0, charIndex + 1);
    charIndex++;
  }

  let typingSpeed = isDeleting ? 65 : 120;

  if (!isDeleting && charIndex === currentWord.length) {
    typingSpeed = 1800;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % typewriterWords.length;
    typingSpeed = 400;
  }

  setTimeout(typeEffect, typingSpeed);
}

document.addEventListener('DOMContentLoaded', typeEffect);

// ==================== 3. RENDER WALI KELAS & 35 ANGGOTA ====================
document.getElementById('walas-img').src = dataWalas.foto;
document.getElementById('walas-name').textContent = dataWalas.nama;

const membersGrid = document.getElementById('members-grid');
const memberSearch = document.getElementById('member-search');
const memberCounter = document.getElementById('member-counter');

function renderMembers(list) {
  membersGrid.innerHTML = '';
  memberCounter.textContent = `Menampilkan ${list.length} dari ${anggotaKelas.length} Anggota`;

  list.forEach((anggota) => {
    const card = document.createElement('div');
    card.className = 'glass-card member-card';
    card.innerHTML = `
      <span class="member-number">#${anggota.no}</span>
      <div class="member-avatar">
        <img src="${anggota.foto}" alt="${anggota.nama}" loading="lazy" />
      </div>
      <h4>${anggota.nama}</h4>
      <span class="member-role">${anggota.role}</span>
      <span class="member-ig">${anggota.ig}</span>
    `;
    card.addEventListener('click', () => openProfileModal(anggota));
    membersGrid.appendChild(card);
  });
}

renderMembers(anggotaKelas);

memberSearch.addEventListener('input', (e) => {
  const keyword = e.target.value.toLowerCase();
  const filtered = anggotaKelas.filter(
    (m) =>
      m.nama.toLowerCase().includes(keyword) ||
      m.role.toLowerCase().includes(keyword) ||
      m.no.includes(keyword)
  );
  renderMembers(filtered);
});

// ==================== 4. TAB INTERAKTIF ====================
const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = btn.getAttribute('data-tab');

    tabButtons.forEach((b) => b.classList.remove('active'));
    tabContents.forEach((c) => c.classList.remove('active'));

    btn.classList.add('active');
    document.getElementById(`tab-${target}`).classList.add('active');
  });
});

// ==================== 5. INFINITE LOOP + DRAG/SWIPE SERTIFIKAT ====================
(function initCertificateCarousel() {
  const certSection = document.getElementById('tab-certificates');
  const track = certSection ? certSection.querySelector('.cards-grid') : null;
  if (!certSection || !track) return;

  // Gandakan isi kartu sekali agar lebar loop setara setengah panjang track
  const originalCards = Array.from(track.children);
  originalCards.forEach((card) => {
    const clone = card.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    track.appendChild(clone);
  });

  // Cegah drag gambar bawaan browser
  track.querySelectorAll('img').forEach((img) => {
    img.setAttribute('draggable', 'false');
  });

  let currentX = 0;
  let halfWidth = 0;
  let isPointerDown = false;
  let isDragging = false;
  let isHovered = false;
  let startX = 0;
  let startCurrentX = 0;
  let rafId = null;
  const autoSpeed = 0.65; // Kecepatan gerak otomatis (px per frame)

  function updateHalfWidth() {
    halfWidth = track.scrollWidth / 2;
  }

  function normalizePosition() {
    if (halfWidth <= 0) return;
    while (currentX <= -halfWidth) {
      currentX += halfWidth;
    }
    while (currentX > 0) {
      currentX -= halfWidth;
    }
  }

  function applyTransform() {
    track.style.transform = `translate3d(${currentX}px, 0, 0)`;
  }

  function tick() {
    if (!isPointerDown && !isHovered && certSection.classList.contains('active')) {
      currentX -= autoSpeed;
      normalizePosition();
      applyTransform();
    }
    rafId = requestAnimationFrame(tick);
  }

  certSection.addEventListener('pointerdown', (e) => {
    if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return;
    isPointerDown = true;
    isDragging = false;
    startX = e.clientX;
    startCurrentX = currentX;
    certSection.classList.add('is-dragging');
  });

  window.addEventListener('pointermove', (e) => {
    if (!isPointerDown) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 5) {
      isDragging = true;
    }
    if (isDragging) {
      currentX = startCurrentX + dx;
      normalizePosition();
      applyTransform();
    }
  });

  function endDrag() {
    if (!isPointerDown) return;
    isPointerDown = false;
    certSection.classList.remove('is-dragging');

    // Batalkan klik modal jika pengguna baru saja menggeser kartu
    if (isDragging) {
      const preventClickOnce = (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
      };
      track.addEventListener('click', preventClickOnce, { capture: true, once: true });
      setTimeout(() => {
        track.removeEventListener('click', preventClickOnce, { capture: true });
      }, 60);
    }
    isDragging = false;
  }

  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);

  certSection.addEventListener('pointerenter', () => {
    isHovered = true;
  });

  certSection.addEventListener('pointerleave', () => {
    isHovered = false;
  });

  window.addEventListener('load', () => {
    updateHalfWidth();
    applyTransform();
  });

  window.addEventListener('resize', () => {
    updateHalfWidth();
    normalizePosition();
    applyTransform();
  });

  updateHalfWidth();
  applyTransform();
  rafId = requestAnimationFrame(tick);
})();