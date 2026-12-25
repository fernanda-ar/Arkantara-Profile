// Form permintaan survei
$("form").addEventListener("submit", (e) => {
  e.preventDefault();
  const a = document.createElement("a");
  a.href = wa(
    `Halo Arkantara, saya ingin survei gratis.\nNama: ${$("nama").value}\nWhatsApp: ${$("hp").value}\nLokasi: ${$("kota").value}`,
  );
  a.textContent = "Buka WhatsApp untuk mengirim";
  a.style.fontWeight = 700;
  $("ready").replaceChildren("Pesan sudah disiapkan. ", a);
});
