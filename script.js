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

// ==================== 3. DATA WALI KELAS & 35 ANGGOTA KELAS ====================
// Edit data Wali Kelas di bawah ini:
const dataWalas = {
  no: 'WALI KELAS',
  nama: 'Bu Ratna Triansary, S.Kom',
  role: 'Wali Kelas TKJ THREE',
  ig: '@walas.tkj3',
  ttl: 'jombang, 9 April 1985',
  umur: '40 Tahun',
  alamat: 'jombang, Kabupaten jombang',
  foto: 'https://api.dicebear.com/11.x/notionists/svg?hairVariant=variant62&eyesVariant=variant04&eyebrowsVariant=variant08&glassesProbability=0&mouthVariant=variant22&noseVariant=variant05&clothesVariant=variant08&seed=yoxty2wc'
};

// Sinkronkan tampilan kartu Wali Kelas di halaman utama
document.getElementById('walas-img').src = dataWalas.foto;
document.getElementById('walas-name').textContent = dataWalas.nama;

// Edit data diri (ttl, umur, alamat) masing-masing anggota di bawah ini:
const anggotaKelas = [
  { no: '01', nama: 'Afgan Franico', role: 'Anggota', ig: '@afgan.tkj3', ttl: 'Malang, 25 Juni 2009', umur: '17 Tahun', alamat: 'Turen, Kab. Malang', foto: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Afgan' },
  { no: '02', nama: 'Alensa Anggi', role: 'Anggota', ig: '@alensa.anggi', ttl: 'Malang, 25 Juni 2009', umur: '17 Tahun', alamat: 'Tirtoyudo, Kab. Malang', foto: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Alensa' },
  { no: '03', nama: 'Alvian Axxela Pratama', role: 'Anggota', ig: '@alvian.axxela', ttl: 'Malang, 10 Desember 2009', umur: '17 Tahun', alamat: 'Sumawe, Kab. Malang', foto: 'foto/3.jpeg' },
  { no: '04', nama: 'Anggun Riska Umami', role: 'Anggota', ig: '@anggun.riska', ttl: 'Malang, 28 Juli 2009', umur: '17 Tahun', alamat: 'Majang Tengah, Kab. Malang', foto: 'foto/4.jpeg' },
  { no: '05', nama: 'Aurel Amelia S', role: 'Anggota', ig: '@aurel.amelia', ttl: 'Malang, 06 April 2010', umur: '16 Tahun', alamat: 'Majang Tengah, Kab. Malang', foto: 'foto/5.jpeg' },
  { no: '06', nama: 'Bunga Putri Anjani', role: 'Bendahara 1', ig: '@bunga.putri', ttl: 'Malang, 28 Mei 2010', umur: '16 Tahun', alamat: 'Druju, Kab. Malang', foto: 'foto/6.jpeg' },
  { no: '07', nama: 'Deffin Aqsho Fi', role: 'Anggota', ig: '@deffin.aqsho', ttl: 'Malang, 01 Agustus 2008', umur: '17 Tahun', alamat: 'Gadungsari, Kab. Malang', foto: 'foto/7.jpeg' },
  { no: '08', nama: 'Defina Aulia N.P', role: 'Sekertaris 1', ig: '@defina.aulia', ttl: 'Malang, 13 Oktober 2009', umur: '17 Tahun', alamat: 'Wono Agung, Kab. Malang', foto: 'foto/8.jpeg' },
  { no: '09', nama: 'Evelyn Rivela M', role: 'Anggota', ig: '@evelyn.rivela', ttl: 'Malang, 09 Februari 2010', umur: '16 Tahun', alamat: 'Sumbersari, Kab. Malang', foto: 'foto/9.jpeg' },
  { no: '10', nama: 'Fathur Rozi', role: 'Anggota', ig: '@fathur.rozi', ttl: 'Malang, 23 November 2009', umur: '17 Tahun', alamat: 'Dampit, Kab. Malang', foto: 'foto/10.jpeg' },
  { no: '11', nama: 'Frandanita Shifa Aulia', role: 'Anggota', ig: '@frandanita.shifa', ttl: 'Malang, 01 Januari 2010', umur: '16 Tahun', alamat: 'Dampit, Kab. Malang', foto: 'foto/11.jpeg' },
  { no: '12', nama: 'Gizela Pradita', role: 'Anggota', ig: '@gizela.pradita', ttl: 'Malang, 21 April 2009', umur: '17 Tahun', alamat: 'Sumber Peteng, Kab. Malang', foto: 'foto/12.jpeg' },
  { no: '13', nama: 'Hafiz Zainul Akbar', role: 'Anggota', ig: '@hafiz.zainul', ttl: 'Malang, 11 Juli 2009', umur: '17 Tahun', alamat: 'Sumbersuko, Kab. Malang', foto: 'foto/13.jpeg' },
  { no: '14', nama: 'M. Wildan', role: 'Wakil Ketua', ig: '@m.wildan', ttl: 'Malang, 12 Januari 2010', umur: '16 Tahun', alamat: 'Dampit, Kab. Malang', foto: 'foto/14.jpg' },
  { no: '15', nama: 'Melfin Haikal', role: 'Anggota', ig: '@melfin.haikal', ttl: 'Malang, 17 Februari 2010', umur: '16 Tahun', alamat: 'Sumberayu, Kab. Malang', foto: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Melfin' },
  { no: '16', nama: 'Moch Denis Nur', role: 'Anggota', ig: '@moch.denis', ttl: 'Malang, 02 Februari 2008', umur: '17 Tahun', alamat: 'Dampit, Kab. Malang', foto: 'foto/16.jpeg' },
  { no: '17', nama: 'M. Cassanova', role: 'Anggota', ig: '@m.cassanova', ttl: 'Malang, 05 Maret 2009', umur: '17 Tahun', alamat: 'Taman Kuncaran, Kab. Malang', foto: 'foto/17.jpeg' },
  { no: '18', nama: 'M. Seril Rosdiono', role: 'Anggota', ig: '@m.seril', ttl: 'Malang, 25 Februari 2010', umur: '16 Tahun', alamat: 'Srimulyo, Kab. Malang', foto: 'foto/18.jpeg' },
  { no: '19', nama: 'Nadin Laura Andini', role: 'Anggota', ig: '@nadin.laura', ttl: 'Malang, 29 Mei 2009', umur: '17 Tahun', alamat: 'Srimulyo, Kab. Malang', foto: 'foto/19.jpeg' },
  { no: '20', nama: 'Nia Rosada', role: 'Anggota', ig: '@nia.rosada', ttl: 'Malang, 20 Desember 2009', umur: '17 Tahun', alamat: 'Lambangkuning, Kab. Malang', foto: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Nia' },
  { no: '21', nama: 'Nisa Ulkarima', role: 'Anggota', ig: '@nisa.ulkarima', ttl: 'Malang, 11 Oktober 2009', umur: '17 Tahun', alamat: 'Dampit, Kab. Malang', foto: 'foto/21.jpeg' },
  { no: '22', nama: 'Putri Ayunda Asti', role: 'Bendahara', ig: '@putri.ayunda', ttl: 'Malang, 03 September 2010', umur: '16 Tahun', alamat: 'Baturetno, Kab. Malang', foto: 'foto/22.jpeg' },
  { no: '23', nama: 'Rani Rahmadhani', role: 'Anggota', ig: '@rani.rahmadhani', ttl: 'Malang, 19 September 2009', umur: '17 Tahun', alamat: 'Tirtoyudo, Kab. Malang', foto: 'foto/23.jpeg' },
  { no: '24', nama: 'Reihan Wahyu Aditya P', role: 'Anggota', ig: '@reihan.wahyu', ttl: 'Malang, 02 Maret 2009', umur: '17 Tahun', alamat: 'Bumirejo, Kab. Malang', foto: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Reihan' },
  { no: '25', nama: 'Riska Nastiti', role: 'Anggota', ig: '@riska.nastiti', ttl: 'Malang, 02 Mei 2010', umur: '16 Tahun', alamat: 'Sanankerto, Kab. Malang', foto: 'foto/25.jpeg' },
  { no: '26', nama: 'Sebia Zar Afriasa', role: 'Anggota', ig: '@sebia.zar', ttl: 'Malang, 08 November 2009', umur: '17 Tahun', alamat: 'Ampelgading, Kab. Malang', foto: 'foto/26.jpeg' },
  { no: '27', nama: 'Septyan Bayu R', role: 'Anggota', ig: '@septyan.bayu', ttl: 'Malang, 05 September 2009', umur: '17 Tahun', alamat: 'Kedawung, Kab. Malang', foto: 'foto/27.jpeg' },
  { no: '28', nama: 'Sherin nadia afrilia', role: 'Anggota', ig: '@sherin.nadia', ttl: 'Malang, 07 April 2010', umur: '16 Tahun', alamat: 'Tirtoyudo, Kab. Malang', foto: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Serin' },
  { no: '29', nama: 'Silfi Rizky Fadililllah', role: 'Anggota', ig: '@silfi.rizky', ttl: 'Malang, 30 Maret 2010', umur: '16 Tahun', alamat: 'Sentong, Kab. Malang', foto: 'foto/29.jpeg' },
  { no: '30', nama: 'Stevano Viananda', role: 'Ketua Kelas', ig: '@stevano.viananda', ttl: 'Malang, 16 Januari 2010', umur: '16 Tahun', alamat: 'Rembun, Kab. Malang', foto: 'foto/30.jpeg' },
  { no: '31', nama: 'Taufik Hidayat', role: 'Anggota', ig: '@taufik.hidayat', ttl: 'Malang, 29 April 2009', umur: '17 Tahun', alamat: 'Dampit, Kab. Malang', foto: 'foto/31.jpeg' },
  { no: '32', nama: 'Tria Safitri', role: 'Anggota', ig: '@tria.safitri', ttl: 'Malang, 09 OKktober 2009', umur: '17 Tahun', alamat: 'Tirtoyudo, Kab. Malang', foto: 'foto/32.jpeg' },
  { no: '33', nama: 'Wildan Pramada', role: 'Anggota', ig: '@wildan.pramada', ttl: 'Malang, 16 Juli 2009', umur: '17 Tahun', alamat: 'Ampelgading, Kab. Malang', foto: 'https://api.dicebear.com/9.x/avataaars/svg?seed=WildanPramada' },
  { no: '34', nama: 'Yunita Kumala Wangi', role: 'Anggota', ig: '@yunita.kumala', ttl: 'Malang, 10 Juni 2010', umur: '16 Tahun', alamat: 'Tirtoyudo, Kab. Malang', foto: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Yunita' },
  { no: '35', nama: 'Zaskia Cecilia', role: 'Sekertaris 2', ig: '@zaskia.cecilia', ttl: 'Malang, 15 Januari 2010', umur: '16 Tahun', alamat: 'Klepu, Kab. Malang', foto: 'foto/35.jpeg' }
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
    // Klik kartu / foto anggota membuka modal biodata
    card.addEventListener('click', () => openProfileModal(anggota));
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

// ==================== 7. MODAL DATA DIRI ANGGOTA & WALI KELAS ====================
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

// ==================== 8. FORM KONTAK (TERHUBUNG KE GOOGLE SHEETS) ====================
const scriptURL = 'https://script.google.com/macros/s/AKfycbxxkq1As7TBfNee21berj1FUXjf0IPtzXZSpdrc30bqZYdYVzLIGZ0tIT47DoImr5T1/exec'; // Ganti dengan URL /exec dari Langkah 3
const contactForm = document.getElementById('contact-form');
const feedbackEl = document.getElementById('form-feedback');
const submitBtn = document.getElementById('submit-btn');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const nama = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const pesan = document.getElementById('message').value;

  // Ubah tampilan tombol saat sedang mengirim
  const originalBtnHTML = submitBtn.innerHTML;
  submitBtn.disabled = true;
  submitBtn.innerHTML = '<span>Mengirim Transmisi...</span>';
  feedbackEl.textContent = '';

  const formData = new FormData();
  formData.append('nama', nama);
  formData.append('email', email);
  formData.append('pesan', pesan);

  fetch(scriptURL, { method: 'POST', body: formData })
    .then((response) => {
      feedbackEl.style.color = '#34d399';
      feedbackEl.textContent = `Transmisi berhasil masuk ke database! Terima kasih, ${nama}.`;
      contactForm.reset();
    })
    .catch((error) => {
      feedbackEl.style.color = '#f87171';
      feedbackEl.textContent = 'Gagal mengirim sinyal. Periksa koneksi internet atau URL script.';
      console.error('Error:', error);
    })
    .finally(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnHTML;
      setTimeout(() => {
        feedbackEl.textContent = '';
      }, 5000);
    });
});
