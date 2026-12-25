// Kalkulator hemat: data tarif (T), daya alat (LD), dan perhitungan
{
  const T = {
    Rumah: {
      r: [5e5, 2e7],
      d: 55,
      g: [
        ["R-1 900 VA nonsubsidi", 1352],
        ["R-1 1.300–2.200 VA", 1444.7],
        ["R-2 3.500–5.500 VA", 1699.53],
        ["R-3 6.600 VA ke atas", 1699.53],
      ],
      s: 2,
    },
    Bisnis: {
      r: [1e6, 2e8],
      d: 70,
      g: [
        ["B-2 6.600 VA–200 kVA", 1444.7],
        ["B-3 di atas 200 kVA", 1114.74],
      ],
      s: 0,
    },
    Pabrik: { r: [2e7, 2e9], d: 60, g: [["I-3 di atas 200 kVA", 1114.74]], s: 0 },
  };
  $("seg").innerHTML = Object.keys(T)
    .map(
      (k, i) =>
        `<label><input type="radio" name="j" id="j${k}" value="${k}" ${i ? "" : "checked"}><span>${k=== "Pabrik" ? "Industri" : k}</span></label>`,
    )
    .join("");
  const LD = [
    ["Lampu dan WiFi", 80, 1],
    ["Kulkas", 80, 1],
    ["TV", 80, 1],
    ["Dua kipas", 100, 1],
    ["Pompa air", 100, 0],
    ["AC 1 PK", 650, 0],
  ];
  $("load").innerHTML = LD.map(
    (l, i) =>
      `<label><input type="checkbox" id="ld${i}" ${l[2] ? "checked" : ""}><span>${l[0]}</span></label>`,
  ).join("");
  const kind = () => document.querySelector("[name=j]:checked").value;
  const calc = () => {
    const o = T[kind()],
      [lo, hi] = o.r,
      raw = lo * (hi / lo) ** ($("bill").value / 1000),
      st = 10 ** Math.floor(Math.log10(raw)) / (raw < 1e7 ? 20 : 10),
      bill = Math.round(raw / st) * st,
      tar = o.g[$("gol").value][1],
      d = $("day").value / 100,
      use = bill / tar,
      want = (use * d) / 114,
      kwp = Math.max(1, want < 20 ? Math.round(want * 2) / 2 : Math.round(want)),
      home = kind() === "Rumah",
      hy = home && $("sysH").checked,
      cap = +$("cap").value * 0.85,
      on = LD.filter((_, i) => $("ld" + i).checked),
      w = on.reduce((a, l) => a + l[1], 0),
      store = hy
        ? Math.min(Math.max(0, kwp * 114 - Math.min(kwp * 114 * 0.85, use * d)), cap * 0.5 * 30)
        : 0,
      save = Math.min(Math.min(kwp * 114 * 0.85, use * d) + store, use) * tar,
      hrs = (n) => nf(n, n < 10 && Math.round(n * 2) % 2 ? 1 : 0),
      c = +$("cost").value.replace(/\D/g, "");
    fill($("bill"));
    fill($("day"));
    $("billo").textContent = rp(bill);
    $("dayo").textContent = $("day").value + "%";
    $("mn").textContent = short(lo);
    $("mx").textContent = short(hi);
    $("save").textContent = save >= 1e8 ? short(save) : rp(save);
    $("yr").textContent = `atau sekitar ${short(Math.round((save * 12) / 1e5) * 1e5)} per tahun`;
    $("v1").textContent = rp(bill);
    $("v2").textContent = rp(bill - save);
    $("b2").style.width = (1 - save / bill) * 100 + "%";
    $("kwp").textContent = nf(kwp, kwp < 20 ? 1 : 0) + " kWp";
    $("roof").textContent = "± " + nf(kwp * 5) + " m²";
    $("pay").textContent = c ? nf(c / save / 12, 1) + " th" : nf((save / bill) * 100) + "%";
    $("payl").textContent = c ? "balik modal" : "tagihan berkurang";
    $("hyb").hidden = !home;
    $("hopt").hidden = !hy;
    $("hn").hidden = !hy;
    $("bk").hidden = !home;
    const full = Math.round((cap / (w / 1000)) * 2) / 2,
      half = Math.round(cap / (w / 1000)) / 2,
      bt = !hy ? "Ikut mati" : w ? `Menyala ${hrs(half)}–${hrs(full)} jam` : "Pilih alat dulu";
    $("bkh").textContent = bt;
    $("bks").textContent = !hy
      ? "Pilih Hybrid bila rumah perlu tetap menyala."
      : w
        ? `Total ${nf(w)} W, tanpa bantuan matahari. Siang hari bisa lebih lama karena panel terus mengisi.`
        : "Tandai alat yang harus tetap menyala.";
    $("send").href = wa(
      `Halo Arkantara, ini hasil kalkulator saya:\n- ${kind()}, ${o.g[$("gol").value][0]}\n- Tagihan ${rp(bill)}/bulan\n- Pemakaian siang ${$("day").value}%\n- Estimasi hemat ${rp(save)}/bulan, sistem ${nf(kwp, 1)} kWp${home ? (hy ? `\n- ArkaHome Hybrid, baterai ${$("cap").value} kWh, cadangan: ${on.map((l) => l[0]).join(", ") || "belum dipilih"}` : "\n- ArkaHome On-grid") : ""}\nSaya ingin dijadwalkan survei gratis.`,
    );
  };
  const setKind = () => {
    const o = T[kind()];
    $("gol").innerHTML = o.g
      .map((g, i) => `<option value="${i}">${g[0]} (Rp ${nf(g[1], 2)}/kWh)</option>`)
      .join("");
    $("gol").value = o.s;
    $("day").value = o.d;
    calc();
  };
  $("seg").addEventListener("change", setKind);
  for (const i of ["gol", "bill", "day", "cost", "hyb"]) $(i).addEventListener("input", calc);
  $("cost").addEventListener("blur", (e) => {
    const n = +e.target.value.replace(/\D/g, "");
    e.target.value = n ? nf(n) : "";
  });
  setKind();

  // Pilihan dari halaman Solusi, contoh: kalkulator.html?jenis=bisnis
  const q = new URLSearchParams(location.search),
    j = { rumah: "Rumah", bisnis: "Bisnis", pabrik: "Pabrik" }[q.get("jenis")];
  if (j) {
    $("j" + j).checked = true;
    setKind();
  }
  if (q.get("sistem") === "hybrid") {
    $("sysH").checked = true;
    calc();
  }
}
