const scriptURL = 'https://script.google.com/macros/s/AKfycbyVmGq7QoIVxOaH495U93o4JTNTDzPtMXUnOoWlDfP4CYKgnMZgqUANxNVHMD3zrRAM/exec';
const contactForm = document.getElementById('contact-form');
const feedbackEl = document.getElementById('form-feedback');
const submitBtn = document.getElementById('submit-btn');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const nama = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const pesan = document.getElementById('message').value;

  const originalBtnHTML = submitBtn.innerHTML;
  submitBtn.disabled = true;
  submitBtn.innerHTML = '<span>Mengirim Transmisi...</span>';
  feedbackEl.textContent = '';

  const formData = new FormData();
  formData.append('nama', nama);
  formData.append('email', email);
  formData.append('pesan', pesan);

  fetch(scriptURL, { method: 'POST', body: formData })
    .then(() => {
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