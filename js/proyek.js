// Halaman Proyek: daftar, filter, halaman, dan detail
{
  const PROYEK = [
    // ---------- PROYEK 1 ----------
  {
    nama: "Proyek PLTS Atap",
    lokasi: "Gresik Jawa Timur",
    kategori: "Residensial",
    kapasitas: "12,4 kWp",
    hemat: "74% / bulan",
    sistem: "On-Grid",
    sebelum: "Rp 5.200.000 / bulan",
    sesudah: "Rp 1.350.000 / bulan",
    lama: "6 hari kerja",
    co2: "15,8 ton / tahun",
    deskripsi: "Sistem Pembagkit Listrik Tenaga Surya (PLTS) Atap berkapasitas 12,4 kWp di Kabupaten Gresik. Proyek ini mengintegrasikan panel fotovoltaik efisiensi tingi untuk memangkas biaya listrik operasional secara signifikan dan mengurangi jejak karbon.",
    foto: [
      "assets/images/ArkaHome.webp",
      "assets/images/ArkaBiz.webp",
      "assets/images/ArkaInd.webp",
    ],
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
  },
  // ---------- PROYEK 3 ----------
  {
    nama: "...",
    lokasi: "...",
    kategori: "Instansi Pemerintah",
    kapasitas: "... kWp",
    hemat: "...%",
    sistem: "Hybrid",
    sebelum: "Rp ... / bulan",
    sesudah: "Rp ... / bulan",
    lama: "... hari kerja",
    co2: "... ton / tahun",
    deskripsi: "...",
    foto: ["assets/images/proyek3-1.webp"],
  },

  // ---------- PROYEK 4 ----------
  {
    nama: "...",
    lokasi: "...",
    kategori: "Instansi Pemerintah",
    kapasitas: "... kWp",
    hemat: "...%",
    sistem: "Hybrid",
    sebelum: "Rp ... / bulan",
    sesudah: "Rp ... / bulan",
    lama: "... hari kerja",
    co2: "... ton / tahun",
    deskripsi: "...",
    foto: ["assets/images/proyek3-1.webp"],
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

  const DAMPAK = [
    [`${format(jumlah((p) => bacaAngka(p.kapasitas)))} kWp`, "Kapasitas terpasang"],
    [`${PROYEK.length} atap`, "Proyek selesai"],
    [`${format(jumlah((p) => bacaAngka(p.co2)))} ton CO₂`, "Pengurangan emisi per tahun"],
    [
      `Rp ${format(jumlah((p) => bacaRupiah(p.sebelum) - bacaRupiah(p.sesudah)))}`,
      "Penghematan klien per bulan",
    ],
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
      <span><b>${p.nama}</b>${p.lokasi}<br>Kapasitas: ${p.kapasitas}<br>Hemat: ${p.hemat}
        <span class="pj-tag"><i>${p.kategori}</i><em>${p.sistem}</em></span></span>
    </a>`;

  const penutup = () => `
    <div class="pj-dampak"><div class="w"><h2>Dampak Bersama Arkantara</h2>
      <div class="pj-angka">${DAMPAK.map((d) => `<p><b>${d[0]}</b>${d[1]}</p>`).join("")}</div>
    </div></div>
    <div class="pj-ajakan"><div class="w"><h2>Siap mulai menghemat biaya listrik?</h2>
      <a class="btn" href="index.html#survei">Konsultasi gratis</a>
      <a class="btn pj-garis" href="kalkulator.html">Hitung dengan kalkulator</a>
    </div></div>`;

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
        <div class="pj-filter">${KATEGORI.map((k) =>
          `<button data-kat="${k}" class="${k === filter ? "aktif" : ""}">${k}</button>`).join("")}</div>
        <div class="pj-grid">${tampil.map(kartu).join("") || "<p>Belum ada proyek pada kategori ini.</p>"}</div>
        ${total > 1 ? `<div class="pj-hal">${nomor}${semua ? "" : "<button data-semua>Muat lebih banyak</button>"}</div>` : ""}
      </div></div>${penutup()}`;
  }

  function detail(p) {
    const info = [
      ["Kapasitas terpasang", p.kapasitas], ["Tagihan sebelum PLTS", p.sebelum],
      ["Tagihan sesudah PLTS", p.sesudah], ["Lama pengerjaan", p.lama],
      ["Estimasi penghematan", p.hemat], ["Pengurangan emisi CO₂", p.co2],
    ];
    const lain = PROYEK.filter((x) => x !== p).slice(0, 3);

    app.innerHTML = `
      <div class="pj-isi"><div class="w">
        <a class="pj-kembali" href="#">← Semua proyek</a>
        <h1>Lihat Hasilnya <span>Di Atap Yang Sebenarnya</span></h1>
        <div class="pj-detail">
          <div class="pj-galeri">
            <img id="pj-utama" src="${p.foto[0]}" alt="${p.nama}">
            <div>${p.foto.map((f, i) =>
              `<button data-foto="${f}" class="${i ? "" : "aktif"}"><img src="${f}" alt="Foto ${i + 1}"></button>`).join("")}</div>
          </div>
          <div class="pj-teks">
            <small>${p.kategori} · ${p.lokasi} · ${p.sistem}</small>
            <h2>${p.nama}</h2>
            <p>${p.deskripsi}</p>
            <div class="pj-info">${info.map((i) => `<p>${i[0]}<b>${i[1]}</b></p>`).join("")}</div>
            <a class="btn" href="index.html#survei">Hubungi tim kami</a>
          </div>
        </div>
        <h2 class="pj-judul">Proyek menarik lainnya</h2>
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
    if (t.dataset.kat) { filter = t.dataset.kat; halaman = 1; semua = false; }
    if (t.dataset.hal) { halaman = +t.dataset.hal; semua = false; }
    if ("semua" in t.dataset) semua = true;
    daftar();
  });
  window.addEventListener("hashchange", () => { tampilkan(); window.scrollTo(0, 0); });
  tampilkan();
}
