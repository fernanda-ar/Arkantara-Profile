// Halaman Proyek: daftar, filter, halaman, dan detail
{
  const PROYEK = [
    // ---------- PROYEK 1 ----------
  {
    nama: "Proyek PLTS Atap - PT Surya Maju",
    lokasi: "Gresik",
    kategori: "Residensial",
    kapasitas: "12,4 kWp",
    hemat: "74% / bulan",
    sistem: "On-Grid",
    sebelum: "Rp 5.200.000 / bulan",
    sesudah: "Rp 1.350.000 / bulan",
    lama: "6 hari kerja",
    co2: "15,8 ton / tahun",
    deskripsi: "Sistem Pembangkit Listrik Tenaga Surya (PLTS) Atap berkapasitas 12,4 kWp di Kabupaten Gresik. Proyek ini mengintegrasikan panel fotovoltaik efisiensi tinggi untuk memangkas biaya listrik operasional secara signifikan dan mengurangi jejak karbon.",
    foto: [
      "assets/images/ArkaHome.webp",
      "assets/images/ArkaBiz.webp",
      "assets/images/ArkaInd.webp"],
      ket: ["Atap Tampak Atas", "Inverter & Panel Kontrol", "Instalasi Modul"],
  },
  // ---------- PROYEK 2 ----------
  {
    nama: "PLTS Komersial",
    lokasi: "Surabaya",
    kategori: "Komersial & Industri",
    kapasitas: "45 kWp",
    hemat: "70% / bulan",
    sistem: "On-Grid",
    sebelum: "Rp 100.000.000 / bulan",
    sesudah: "Rp 10.000.000 / bulan",
    lama: "2 hari kerja",
    co2: "12,5 ton / tahun",
    deskripsi: "PLTS",
    foto: [
      "assets/images/ArkaElectric.webp", 
      "assets/images/ArkaCare.webp",
      "assets/images/ArkaTech.webp"],
    ket: ["Atap Tampak Atas", "Inverter & Panel Kontrol", "Instalasi Modul"],
  },
  // ---------- PROYEK 3 ----------
  {
    nama: "PLTS Komersial",
    lokasi: "Surabaya",
    kategori: "Komersial & Industri",
    kapasitas: "45 kWp",
    hemat: "70% / bulan",
    sistem: "On-Grid",
    sebelum: "Rp 100.000.000 / bulan",
    sesudah: "Rp 10.000.000 / bulan",
    lama: "2 hari kerja",
    co2: "12,5 ton / tahun",
    deskripsi: "PLTS",
    foto: [
      "assets/images/ArkaElectric.webp", 
      "assets/images/ArkaCare.webp",
      "assets/images/ArkaTech.webp"],
    ket: ["Atap Tampak Atas", "Inverter & Panel Kontrol", "Instalasi Modul"],
  },
  // ---------- PROYEK 4 ----------
  {
    nama: "PLTS Komersial",
    lokasi: "Surabaya",
    kategori: "Komersial & Industri",
    kapasitas: "45 kWp",
    hemat: "70% / bulan",
    sistem: "On-Grid",
    sebelum: "Rp 100.000.000 / bulan",
    sesudah: "Rp 10.000.000 / bulan",
    lama: "2 hari kerja",
    co2: "12,5 ton / tahun",
    deskripsi: "PLTS",
    foto: [
      "assets/images/ArkaElectric.webp", 
      "assets/images/ArkaCare.webp",
      "assets/images/ArkaTech.webp"],
    ket: ["Atap Tampak Atas", "Inverter & Panel Kontrol", "Instalasi Modul"],
  },
  // ---------- PROYEK 5 ----------
  {
    nama: "PLTS Komersial",
    lokasi: "Surabaya",
    kategori: "Komersial & Industri",
    kapasitas: "45 kWp",
    hemat: "70% / bulan",
    sistem: "On-Grid",
    sebelum: "Rp 100.000.000 / bulan",
    sesudah: "Rp 10.000.000 / bulan",
    lama: "2 hari kerja",
    co2: "12,5 ton / tahun",
    deskripsi: "PLTS",
    foto: [
      "assets/images/ArkaElectric.webp", 
      "assets/images/ArkaCare.webp",
      "assets/images/ArkaTech.webp"],
    ket: ["Atap Tampak Atas", "Inverter & Panel Kontrol", "Instalasi Modul"],
  },
  // ---------- PROYEK 6 ----------
  {
    nama: "PLTS Komersial",
    lokasi: "Surabaya",
    kategori: "Komersial & Industri",
    kapasitas: "45 kWp",
    hemat: "70% / bulan",
    sistem: "On-Grid",
    sebelum: "Rp 100.000.000 / bulan",
    sesudah: "Rp 10.000.000 / bulan",
    lama: "2 hari kerja",
    co2: "12,5 ton / tahun",
    deskripsi: "PLTS",
    foto: [
      "assets/images/ArkaElectric.webp", 
      "assets/images/ArkaCare.webp",
      "assets/images/ArkaTech.webp"],
    ket: ["Atap Tampak Atas", "Inverter & Panel Kontrol", "Instalasi Modul"],
  },
  // ---------- PROYEK 7 ----------
  {
    nama: "PLTS Komersial",
    lokasi: "Surabaya",
    kategori: "Komersial & Industri",
    kapasitas: "45 kWp",
    hemat: "70% / bulan",
    sistem: "On-Grid",
    sebelum: "Rp 100.000.000 / bulan",
    sesudah: "Rp 10.000.000 / bulan",
    lama: "2 hari kerja",
    co2: "12,5 ton / tahun",
    deskripsi: "PLTS",
    foto: [
      "assets/images/ArkaElectric.webp", 
      "assets/images/ArkaCare.webp",
      "assets/images/ArkaTech.webp"],
    ket: ["Atap Tampak Atas", "Inverter & Panel Kontrol", "Instalasi Modul"],
  },
  ];
  // Angka "Dampak" dihitung otomatis dari PROYEK
  const bacaAngka = (teks) => {
    const s = (teks.match(/[\d.,]+/) || ["0"])[0];
    const ribuan = s.includes(",") || /^\d{1,3}(\.\d{3})+$/.test(s);
    return Number(ribuan ? s.replace(/\./g, "").replace(",", ".") : s) || 0;
  };
  const bacaRupiah = (teks) => Number(teks.split("/")[0].replace(/,.*$/, "").replace(/\D/g, ""));
  const jumlah = (hitung) => PROYEK.reduce((total, p) => total + hitung(p), 0);
  const format = (n) => n.toLocaleString("id-ID", { maximumFractionDigits: 1 });

  const kapasitas = (kwp) =>
  kwp >= 1000 ? `${format(kwp / 1000)} MWp` : `${format(kwp)} kWp`;

  const rupiah = (n) => {
    if (n >= 1e9) return `Rp ${format(n / 1e9)} Miliar`;
    if (n >= 1e6) return `Rp ${format(n / 1e6)} Juta`;
    return `Rp ${format(n)}`;
  };

  const ikon = (d) =>
    `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;

  const DAMPAK = [
    [kapasitas(jumlah((p) => bacaAngka(p.kapasitas))), "Kapasitas terpasang",
      ikon("M13 2 4 14h7l-1 8 9-12h-7z")],
    [`${PROYEK.length} atap`, "Proyek selesai",
      ikon("M3 11 12 3l9 8M5 10v11h14V10M10 21v-6h4v6")],
    [`${format(jumlah((p) => bacaAngka(p.co2)))} ton CO₂`, "Pengurangan emisi per tahun",
      ikon("M12 21v-9M12 12C12 7 8 5 4 5c0 5 3 7 8 7M12 14c0-4 3-7 8-7 0 5-3 7-8 7")],
    [rupiah(jumlah((p) => bacaRupiah(p.sebelum) - bacaRupiah(p.sesudah))), "Penghematan klien per bulan",
      ikon("M9 3h6l-2 4h-2zM11 7C6 10 4 14 4 17c0 3 3 4 8 4s8-1 8-4c0-3-2-7-7-10M12 11v6M10 14h4")],
  ];

  /* ===== TAMPILAN ===== */
  const KATEGORI = ["Semua Proyek", "Residensial", "Komersial & Industri", "Instansi Pemerintah", "Sosial & CSR"];
  const PER_HALAMAN = 6;
  const app = document.getElementById("proyek-app");
  let filter = KATEGORI[0];
  let halaman = 1;
  let semua = false;

  const kartu = (p) => `
    <a class="pj-card" href="#p-${PROYEK.indexOf(p)}">
      <img src="${p.foto[0]}" alt="${p.nama}" loading="lazy">
      <span><b>${p.nama}, ${p.lokasi}</b>Kapasitas: ${p.kapasitas}<br>Hemat: ${p.hemat}
        <span class="pj-tag"><i>${p.kategori}</i><em>${p.sistem}</em></span></span>
    </a>`;

  const penutup = () => `
    <div class="pj-dampak"><div class="w"><h2>Dampak Nyata Bersama Arkantara</h2>
      <p class="pj-ket">Kontribusi instalasi energi bersih kami di seluruh Indonesia</p>
      <div class="pj-angka">${DAMPAK.map((d) => `<p>${d[2]}<span><b>${d[0]}</b>${d[1]}</span></p>`).join("")}</div>
    </div></div>
    <div class="pj-ajakan"><div class="w"><h2>Siap Mulai Menghemat Biaya Listrik?</h2>
      <p class="pj-ajakan-ket">Konsultasikan kebutuhan PLTS Atap hunian atau bisnis Anda bersama tim ahli Arkantara secara gratis.</p>
      <a class="btn" href="index.html#survei">Konsultasi gratis</a>
      <a class="btn pj-garis" href="kalkulator.html">Hitung dengan kalkulator</a>
    </div></div>`;

  const barKategori = () => `<div class="pj-filter">${KATEGORI.map((k) =>
    `<button data-kat="${k}" class="${k === filter ? "aktif" : ""}">${k}${k === KATEGORI[0] ? ` (${PROYEK.length})` : ""}</button>`).join("")}</div>`;

  function daftar() {
    const hasil = PROYEK.filter((p) => filter === KATEGORI[0] || p.kategori === filter);
    const total = Math.max(1, Math.ceil(hasil.length / PER_HALAMAN));
    const tampil = semua ? hasil : hasil.slice((halaman - 1) * PER_HALAMAN, halaman * PER_HALAMAN);
    const nomor = Array.from({ length: total }, (_, i) =>
      `<button data-hal="${i + 1}" class="${!semua && halaman === i + 1 ? "aktif" : ""}">${i + 1}</button>`).join("");

    app.innerHTML = `
      <div class="pj-isi"><div class="w">
        <h1>Eksplorasi Proyek Arkantara</h1>
        <p class="pj-sub">Daftar Instalasi Pembangkit Listrik Tenaga Surya (PLTS) Atap di berbagai sektor yang telah beroperasi aktif</p>
        ${barKategori()}
        <div class="pj-grid">${tampil.map(kartu).join("") || "<p>Belum ada proyek pada kategori ini.</p>"}</div>
        ${total > 1 ? `<div class="pj-hal">${nomor}${semua ? "" : "<button data-semua>Muat lebih banyak</button>"}</div>` : ""}
      </div></div>${penutup()}`;
  }

  function detail(p) {
    const info = [
      ["Kapasitas terpasang", p.kapasitas, "emas", "M13 2 4 14h7l-1 8 9-12h-7z"],
      ["Tagihan sebelum PLTS", p.sebelum, "merah", "M3 7l6 6 4-4 8 8M21 11v6h-6"],
      ["Tagihan sesudah PLTS", p.sesudah, "hijau",
      "M9 3h6l-2 4h-2zM11 7C6 10 4 14 4 17c0 3 3 4 8 4s8-1 8-4c0-3-2-7-7-10M12 11v6M10 14h4"],
      ["Lama pengerjaan", p.lama, "biru", "M4 5h16v16H4zM4 10h16M8 3v4M16 3v4"],
      ["Estimasi penghematan", p.hemat, "emas",
      "M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2zM19 3v4M17 5h4"],
      ["Pengurangan emisi CO₂", p.co2, "hijau",
      "M12 21v-9M12 12C12 7 8 5 4 5c0 5 3 7 8 7M12 14c0-4 3-7 8-7 0 5-3 7-8 7"],
    ];
    const lain = PROYEK.filter((x) => x !== p).slice(0, 3);

    app.innerHTML = `
      <div class="pj-isi"><div class="w">        
        <h1>Lihat Hasilnya <span>Di Atap Yang Sebenarnya</span></h1>
        <p class="pj-sub">Beberapa proyek yang pernah Arkantara kerjakan - Solusi energi bersih untuk masa depan Indonesia</p>
        ${barKategori()}
        <div class="pj-detail">
          <div class="pj-galeri">
            <img id="pj-utama" src="${p.foto[0]}" alt="${p.nama}">
            <span class="pj-lokasi"> ${p.lokasi}</span>
            <span class="pj-status"> Beroperasi • ${p.sistem}</span>
            <div>${p.foto.map((f, i) => {
              const ket = p.ket?.[i] || `Foto ${i + 1}`;
              return `<button data-foto="${f}" class="${i ? "" : "aktif"}"><img src="${f}" alt="${ket}"><span>${ket}</span></button>`;
            }).join("")}</div>
          </div>
          <div class="pj-teks">
            <small>${p.kategori} · ${p.lokasi} · ${p.sistem}</small>
            <h2>${p.nama}</h2>
            <p>${p.deskripsi}</p>
            <div class="pj-info">${info.map((i) =>
              `<p class="${i[2]}">${ikon(i[3])}<span>${i[0]}<b>${i[1]}</b></span></p>`).join("")}</div>
            <a class="btn" href="index.html#survei">Hubungi tim kami</a>
          </div>
        </div>
        <div class="pj-baris">
          <h2 class="pj-judul">Proyek menarik lainnya</h2>
          <div class="pj-panah" aria-label="Pindah proyek">
            <a href="#p-${(PROYEK.indexOf(p) - 1 + PROYEK.length) % PROYEK.length}" aria-label="Proyek sebelumnya">‹</a>
            <a href="#p-${(PROYEK.indexOf(p) + 1) % PROYEK.length}" aria-label="Proyek selanjutnya">›</a>
          </div>
        </div>
        <div class="pj-grid">${lain.map(kartu).join("")}</div>
      </div></div>${penutup()}`;
  }

  // Alamat #p-0, #p-1, dst. menampilkan detail; tombol Back browser ikut bekerja
  function tampilkan() {
    const cocok = location.hash.match(/^#p-(\d+)$/);
    const p = cocok && PROYEK[cocok[1]];
    p ? detail(p) : daftar();
  }

  app.addEventListener("click", (e) => {
    const t = e.target.closest("button");
    if (!t) return;
    if (t.dataset.foto) {
      document.getElementById("pj-utama").src = t.dataset.foto;
      t.parentNode.querySelectorAll("button").forEach((b) => b.classList.toggle("aktif", b === t));
      return;
    }
    if (t.dataset.kat) {
      filter = t.dataset.kat;
      halaman = 1;
      semua = false;
    if (location.hash.startsWith("#p-")) {
      location.hash = ""; // keluar dari detail, daftar tampil sesuai kategori
      return;
    }
  }
    if (t.dataset.hal) { halaman = +t.dataset.hal; semua = false; }
    if ("semua" in t.dataset) semua = true;
    daftar();
  });
  window.addEventListener("hashchange", () => { tampilkan(); window.scrollTo(0, 0); });
  tampilkan();
}
