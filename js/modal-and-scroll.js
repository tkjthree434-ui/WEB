// ==================== 1. SCROLL REVEAL & ACTIVE NAVBAR ====================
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

// ==================== 2. MODAL DETAIL (SERTIFIKAT & FOTO BERSAMA) ====================
const modal = document.getElementById('cert-modal');
const modalImgWrapper = document.getElementById('modal-image-wrapper');
const modalImg = document.getElementById('modal-img');
const modalBadge = document.getElementById('modal-badge');

function openModal(title, issuer, desc, imgSrc = '') {
  if (imgSrc) {
    modalBadge.style.display = 'none';
    modalImgWrapper.style.display = 'block';
    modalImg.src = imgSrc;
  } else {
    modalImgWrapper.style.display = 'none';
    modalBadge.style.display = 'flex';
  }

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

// ==================== 3. MODAL DATA DIRI ANGGOTA & WALI KELAS ====================
const profileModal = document.getElementById('profile-modal');

function openProfileModal(person) {
  document.getElementById('profile-number').textContent =
    person.no === 'WALI KELAS' ? 'WALI KELAS' : `#${person.no}`;
  document.getElementById('profile-img').src = person.foto;
  document.getElementById('profile-name').textContent = person.nama;
  document.getElementById('profile-role').textContent = person.role;
  document.getElementById('profile-ttl').textContent = person.ttl || '-';
  document.getElementById('profile-umur').textContent = person.umur || '-';
  document.getElementById('profile-alamat').textContent = person.alamat || '-';
  document.getElementById('profile-ig').textContent = person.ig || '-';
  profileModal.classList.add('open');
}

function openWalasModal() {
  openProfileModal(dataWalas);
}

function closeProfileModal(event) {
  if (event.target === profileModal) {
    profileModal.classList.remove('open');
  }
}

function closeProfileModalDirect() {
  profileModal.classList.remove('open');
}