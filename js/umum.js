// Fungsi bersama: format angka, tautan WhatsApp, menu ponsel
const $ = (i) => document.getElementById(i),
  wa = (t) => "https://wa.me/6285117745309?text=" + encodeURIComponent(t),
  nf = (n, d = 0) =>
    n.toLocaleString("id-ID", { minimumFractionDigits: d, maximumFractionDigits: d }),
  rp = (n) => "Rp " + nf(Math.round(n)),
  short = (n) =>
    n >= 1e9
      ? "Rp " + nf(n / 1e9, n % 1e9 ? 1 : 0) + " M"
      : n >= 1e6
        ? "Rp " + nf(n / 1e6, n % 1e6 ? 1 : 0) + " jt"
        : "Rp " + nf(n / 1e3) + " rb",
  fill = (e) => e.style.setProperty("--p", ((e.value - e.min) / (e.max - e.min)) * 100 + "%");

document.querySelectorAll("[data-wa]").forEach((a) => (a.href = wa(a.dataset.wa)));
document.querySelector(".menu-btn").addEventListener("click", (e) => {
  const b = e.currentTarget,
    o = b.getAttribute("aria-expanded") !== "true";
  b.setAttribute("aria-expanded", o);
  document.getElementById("menu").classList.toggle("open", o);
});

if (document.getElementById("solusi")) {
  const tautan = [...document.querySelectorAll('nav a[href^="index.html"]')];

  const tandaiMenu = () => {
    let aktif = tautan[0]; // bawaan: Beranda

    tautan.forEach((a) => {
      const id = a.getAttribute("href").split("#")[1];
      const bagian = id && document.getElementById(id);
      if (bagian && bagian.getBoundingClientRect().top <= 150) aktif = a;
    });

    tautan.forEach((a) => {
      if (a === aktif) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  };

  window.addEventListener("scroll", tandaiMenu, { passive: true });
  tandaiMenu();
}
