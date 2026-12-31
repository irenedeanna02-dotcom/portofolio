async function loadIncludes() {
  const slots = document.querySelectorAll("[data-include]");

  await Promise.all(
    [...slots].map(async (slot) => {
      const response = await fetch(slot.dataset.include);
      if (!response.ok) throw new Error("Gagal memuat " + slot.dataset.include);
      slot.outerHTML = await response.text();
    })
  );
}

function initMenu() {
  const menuBtn = document.getElementById("menu-btn");
  const menu = document.getElementById("menu");

  menuBtn.addEventListener("click", () => {
    menu.classList.toggle("open");
  });

  // Tutup menu setelah salah satu link diklik
  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => menu.classList.remove("open"));
  });
}

//  MENU AKTIF SESUAI POSISI SCROLL
function initActiveMenu() {
  const sections = document.querySelectorAll("section[id]");
  const menuLinks = document.querySelectorAll(".menu a");

  window.addEventListener("scroll", () => {
    let current = "home";

    sections.forEach((section) => {
      if (window.scrollY >= section.offsetTop - 120) {
        current = section.id;
      }
    });

    menuLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === "#" + current);
    });
  });
}

// ANIMASI MUNCUL SAAT DI-SCROLL
function initReveal() {
  const items = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  });

  items.forEach((item) => observer.observe(item));
}

async function start() {
  try {
    await loadIncludes();
  } catch (error) {
    document.body.innerHTML =
      '<p style="padding:40px;font-family:sans-serif">' +
      "Halaman gagal dimuat. Buka lewat local server (mis. ekstensi Live Server di VS Code), " +
      "jangan klik dua kali file index.html.</p>";
    console.error(error);
    return;
  }
  initMenu();
  initActiveMenu();
  initReveal();
}

start();