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

// ==================== 2. EFEK TYPEWRITER BERGANTIAN ====================
const words = ['TKJ THREE', 'KELAS SOLID', '35 CREW SOLID'];
const typewriterEl = document.getElementById('typewriter-text');
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const currentWord = words[wordIndex];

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
    wordIndex = (wordIndex + 1) % words.length;
    typingSpeed = 400;
  }

  setTimeout(typeEffect, typingSpeed);
}

document.addEventListener('DOMContentLoaded', typeEffect);

// ==================== 3. DATA & RENDER 35 ANGGOTA KELAS ====================
const anggotaKelas = [
  { no: '01', nama: 'Afgan Franico', role: 'Anggota', ig: '@afgan.tkj3', foto: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Afgan' },
  { no: '02', nama: 'Alensa Anggi', role: 'Anggota', ig: '@alensa.anggi', foto: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Alensa' },
  { no: '03', nama: 'Alvian Axxela Pratama', role: 'Anggota', ig: '@alvian.axxela', foto: 'foto/3.jpeg' },
  { no: '04', nama: 'Anggun Riska Umami', role: 'Anggota', ig: '@anggun.riska', foto: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Anggun' },
  { no: '05', nama: 'Aurel Amelia S', role: 'Anggota', ig: '@aurel.amelia', foto: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Aurel' },
  { no: '06', nama: 'Bunga Putri Anjani', role: 'Anggota', ig: '@bunga.putri', foto: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Bunga' },
  { no: '07', nama: 'Deffin Aqsho Fi', role: 'Anggota', ig: '@deffin.aqsho', foto: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Deffin' },
  { no: '08', nama: 'Defina Aulia', role: 'Anggota', ig: '@defina.aulia', foto: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Defina' },
  { no: '09', nama: 'Evelyn Rivela M', role: 'Anggota', ig: '@evelyn.rivela', foto: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Evelyn' },
  { no: '10', nama: 'Fathur Rozi', role: 'Anggota', ig: '@fathur.rozi', foto: 'foto/10.jpeg' },
  { no: '11', nama: 'Frandanita Shifa Aulia', role: 'Anggota', ig: '@frandanita.shifa', foto: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Frandanita' },
  { no: '12', nama: 'Gizela Pradita', role: 'Anggota', ig: '@gizela.pradita', foto: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Gizela' },
  { no: '13', nama: 'Hafiz Zainul Akbar', role: 'Anggota', ig: '@hafiz.zainul', foto: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Hafiz' },
  { no: '14', nama: 'M. Wildan', role: 'Wakil Ketua', ig: '@m.wildan', foto: 'https://api.dicebear.com/9.x/avataaars/svg?seed=MWildan' },
  { no: '15', nama: 'Melfin Haikal', role: 'Anggota', ig: '@melfin.haikal', foto: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Melfin' },
  { no: '16', nama: 'Moch Denis Nur', role: 'Anggota', ig: '@moch.denis', foto: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Denis' },
  { no: '17', nama: 'M. Cassanova', role: 'Anggota', ig: '@m.cassanova', foto: 'foto/17.jpeg' },
  { no: '18', nama: 'M. Seril Rosdiono', role: 'Anggota', ig: '@m.seril', foto: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Seril' },
  { no: '19', nama: 'Nadin Laura Andini', role: 'Anggota', ig: '@nadin.laura', foto: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Nadin' },
  { no: '20', nama: 'Nia Rosada', role: 'Anggota', ig: '@nia.rosada', foto: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Nia' },
  { no: '21', nama: 'Nisa Ulkarima', role: 'Anggota', ig: '@nisa.ulkarima', foto: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Nisa' },
  { no: '22', nama: 'Putri Ayunda Asti', role: 'Anggota', ig: '@putri.ayunda', foto: 'https://api.dicebear.com/9.x/avataaars/svg?seed=PutriAyunda' },
  { no: '23', nama: 'Rani Rahmadhani', role: 'Anggota', ig: '@rani.rahmadhani', foto: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Rani' },
  { no: '24', nama: 'Reihan Wahyu Aditya P', role: 'Anggota', ig: '@reihan.wahyu', foto: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Reihan' },
  { no: '25', nama: 'Riska Nastiti', role: 'Anggota', ig: '@riska.nastiti', foto: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Riska' },
  { no: '26', nama: 'Sebia Zar Afriasa', role: 'Anggota', ig: '@sebia.zar', foto: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Sebia' },
  { no: '27', nama: 'Septyan Bayu R', role: 'Anggota', ig: '@septyan.bayu', foto: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Septyan' },
  { no: '28', nama: 'Serin nadia afrilia', role: 'Anggota', ig: '@serin.nadia', foto: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Serin' },
  { no: '29', nama: 'Silfi Rizky Fadililllah', role: 'Anggota', ig: '@silfi.rizky', foto: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Silfi' },
  { no: '30', nama: 'Stevano Viananda', role: 'Ketua Kelas', ig: '@stevano.viananda', foto: 'foto/30.jpeg' },
  { no: '31', nama: 'Taufik Hidayat', role: 'Anggota', ig: '@taufik.hidayat', foto: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Taufik' },
  { no: '32', nama: 'Tria Safitri', role: 'Anggota', ig: '@tria.safitri', foto: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Tria' },
  { no: '33', nama: 'Wildan Pramada', role: 'Anggota', ig: '@wildan.pramada', foto: 'https://api.dicebear.com/9.x/avataaars/svg?seed=WildanPramada' },
  { no: '34', nama: 'Yunita Kumala Wangi', role: 'Anggota', ig: '@yunita.kumala', foto: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Yunita' },
  { no: '35', nama: 'Zaskia Cecilia', role: 'Anggota', ig: '@zaskia.cecilia', foto: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Zaskia' }
];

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
    membersGrid.appendChild(card);
  });
}

// Render awal seluruh 35 anggota
renderMembers(anggotaKelas);

// Fitur pencarian real-time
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

// ==================== 4. TAB INTERAKTIF (KELAS TKJ THREE) ====================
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

// ==================== 5. SCROLL REVEAL & ACTIVE NAVBAR ====================
const reveals = document.querySelectorAll('.reveal');
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

function handleScroll() {
  const triggerBottom = window.innerHeight * 0.88;
  reveals.forEach((el) => {
    const boxTop = el.getBoundingClientRect().top;
    if (boxTop < triggerBottom) {
      el.classList.add('visible');
    }
  });

  let currentSection = '';
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 160;
    if (window.scrollY >= sectionTop) {
      currentSection = section.getAttribute('id');
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove('active');
    if (link.getAttribute('data-section') === currentSection) {
      link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', handleScroll);
handleScroll();

// ==================== 6. MODAL DETAIL (SERTIFIKAT & FOTO BERSAMA) ====================
const modal = document.getElementById('cert-modal');
const modalImgWrapper = document.getElementById('modal-image-wrapper');
const modalImg = document.getElementById('modal-img');
const modalBadge = document.getElementById('modal-badge');

function openModal(title, issuer, desc) {
  modalImgWrapper.style.display = 'none';
  modalBadge.style.display = 'flex';
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-issuer').textContent = issuer;
  document.getElementById('modal-desc').textContent = desc;
  modal.classList.add('open');
}

function openPhotoModal(title, desc, imgSrc) {
  modalBadge.style.display = 'none';
  modalImgWrapper.style.display = 'block';
  modalImg.src = imgSrc;
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-issuer').textContent = 'Dokumentasi TKJ THREE';
  document.getElementById('modal-desc').textContent = desc;
  modal.classList.add('open');
}

function closeModal(event) {
  if (event.target === modal) {
    modal.classList.remove('open');
  }
}

function closeModalDirect() {
  modal.classList.remove('open');
}

// ==================== 7. FORM KONTAK ====================
const contactForm = document.getElementById('contact-form');
const feedbackEl = document.getElementById('form-feedback');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value;
  feedbackEl.textContent = `Transmisi berhasil dikirim! Terima kasih, ${name}.`;
  contactForm.reset();

  setTimeout(() => {
    feedbackEl.textContent = '';
  }, 4500);
});