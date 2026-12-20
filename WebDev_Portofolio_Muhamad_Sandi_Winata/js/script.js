// Mobile navigation: buka/tutup menu pada layar kecil.
const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Buka navigasi" : "Tutup navigasi");
    primaryNav.classList.toggle("is-open", !isOpen);
  });

  // Tutup menu setelah pengguna memilih salah satu tautan navigasi.
  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      primaryNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Buka navigasi");
    });
  });
}

// Tahun footer mengikuti tahun pada perangkat pengunjung.
const yearElement = document.querySelector("#current-year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Form menyiapkan email melalui aplikasi email pengguna.
// Form ini tidak mengirim data ke server atau menyimpan data pengunjung.
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const name = String(formData.get("name")).trim();
    const email = String(formData.get("email")).trim();
    const message = String(formData.get("message")).trim();

    const subject = encodeURIComponent(`Pesan dari website — ${name}`);
    const body = encodeURIComponent(
      `Halo Sandi,\n\n${message}\n\nDikirim oleh: ${name}\nEmail: ${email}`
    );

    if (formStatus) {
      formStatus.textContent = "Aplikasi email akan dibuka. Periksa kembali pesan sebelum mengirim.";
    }

    window.location.href = `mailto:msandiwinata@gmail.com?subject=${subject}&body=${body}`;
  });
}
