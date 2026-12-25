// Form permintaan survei
$("form").addEventListener("submit", (e) => {
  e.preventDefault();

  const pesan =
    "Halo Arkantara, saya ingin survei gratis." +
    `\nNama: ${$("nama").value}` +
    `\nWhatsApp: ${$("hp").value}` +
    `\nLokasi: ${$("kota").value}`;

  window.open(wa(pesan), "_blank", "noopener");
});
