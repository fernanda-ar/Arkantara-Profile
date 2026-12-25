// Simulasi jam dan PLN padam di beranda
{
  // panel pada bidang atap (trapesium)
  const quad = (c, cols, rows) => {
    const [a, b, d, e] = c,
      p = (u, v) => {
        const l = [a[0] + (e[0] - a[0]) * v, a[1] + (e[1] - a[1]) * v],
          r = [b[0] + (d[0] - b[0]) * v, b[1] + (d[1] - b[1]) * v];
        return [(l[0] + (r[0] - l[0]) * u).toFixed(1), (l[1] + (r[1] - l[1]) * u).toFixed(1)];
      };
    let s = "";
    for (let y = 0; y < rows; y++)
      for (let x = 0; x < cols; x++) {
        const g = 0.012,
          h = 0.03,
          u0 = x / cols + g / 2,
          u1 = (x + 1) / cols - g / 2,
          v0 = y / rows + h / 2,
          v1 = (y + 1) / rows - h / 2,
          m = (u0 + u1) / 2,
          n = (v0 + v1) / 2;
        s += `<path d="M${p(u0, v0)}L${p(u1, v0)}L${p(u1, v1)}L${p(u0, v1)}Z" fill="url(#pv)" stroke="#c4d6e6" stroke-width="2"/><path d="M${p(m, v0)}L${p(m, v1)}M${p(u0, n)}L${p(u1, n)}" stroke="#4d7ba3" stroke-width="1.2"/>`;
      }
    return s;
  };
  $("pan").innerHTML =
    quad(
      [
        [884, 332],
        [1130, 332],
        [1198, 470],
        [816, 470],
      ],
      5,
      2,
    ) + '<path id="shine" d="M884 332H960L900 470H816Z" fill="#fff"/>';
  let td = "";
  for (let y = 330; y < 490; y += 16) {
    const k = (y - 312) / 180;
    td += `M${850 - 98 * k} ${y}H${1164 + 98 * k}`;
  }
  $("tiles").setAttribute("d", td);
  $("stars").innerHTML = Array.from(
    { length: 46 },
    (_, i) => `<circle cx="${(i * 311) % 1440}" cy="${(i * 83) % 330}" r="${1 + (i % 3) * 0.6}"/>`,
  ).join("");
  // jam
  const K = [
      [5, "0c2238", "8a5f5a"],
      [6.5, "14406f", "eeb06a"],
      [9, "175691", "8cc0e2"],
      [12, "175C98", "9fd0ee"],
      [15.5, "165690", "a9cbe0"],
      [17.5, "143f6d", "f0a24a"],
      [18.6, "0d2239", "6b4a5c"],
      [20, "081828", "16314d"],
    ],
    hx = (h, i) => parseInt(h.slice(i, i + 2), 16),
    mix = (a, b, k) =>
      "rgb(" + [0, 2, 4].map((i) => Math.round(hx(a, i) + (hx(b, i) - hx(a, i)) * k)) + ")";
  const CAP = 4.25,
    ESS = 0.34,
    sunKw = (t) => (t < 5.75 || t > 17.75 ? 0 : 3.2 * Math.sin(((t - 5.75) / 12) * Math.PI) ** 2),
    need = (t) => (t < 8 ? 1 : t < 17 ? 1.3 : 1.9);
  const day = () => {
    const e = $("jam"),
      t = +e.value;
    fill(e);
    let i = 0;
    while (i < K.length - 2 && t > K[i + 1][0]) i++;
    const A = K[i],
      B = K[i + 1],
      k = (t - A[0]) / (B[0] - A[0]);
    const top = mix(A[1], B[1], k);
    $("s0").setAttribute("stop-color", top);
    document.querySelector(".heroin").style.background = top;
    $("s1").setAttribute("stop-color", mix(A[2], B[2], k));
    const a = ((t - 5.75) / 12) * Math.PI,
      up = Math.max(0, Math.sin(a)),
      x = 1010 - Math.cos(a) * 330,
      y = 560 - Math.sin(a) * 400;
    $("sun").setAttribute("transform", `translate(${x} ${y})`);
    const kw = sunKw(t),
      dark = Math.min(0.6, Math.max(0, 0.6 - up * 2)),
      use = need(t);
    const hy = $("hsH").checked,
      out = $("padam").getAttribute("aria-pressed") === "true",
      live = hy || !out,
      pw = live ? kw : 0;
    let q = 0.5;
    for (let h = 5; h < t; h += 0.25) {
      const n = ((sunKw(h) - need(h)) * 0.25) / CAP;
      q = n > 0 ? Math.min(1, q + n) : Math.max(0.5, q + n);
    }
    $("night").setAttribute("opacity", dark);
    $("glow").setAttribute("opacity", dark > 0.25 && live ? 1 : 0);
    $("stars").setAttribute("opacity", Math.max(0, dark * 2 - 0.5));
    $("win").setAttribute("fill", live ? "#8fc3e6" : "#22384d");
    $("shine").setAttribute("opacity", up * 0.2);
    $("flow").setAttribute("opacity", pw > 0.05 ? 1 : 0);
    $("off").style.display = out ? "" : "none";
    $("bat").style.display = hy ? "" : "none";
    $("socb").style.visibility = hy ? "" : "hidden";
    $("soc").textContent = nf(q * 100) + "%";
    $("lvl").setAttribute("y", 634 - 70 * q);
    $("lvl").setAttribute("height", 70 * q);
    $("bflow").setAttribute("opacity", pw > use || (hy && out) ? 1 : 0);
    $("padam").textContent = out ? "PLN padam, nyalakan lagi" : "Coba saat PLN padam";
    $("t").textContent =
      String(Math.floor(t)).padStart(2, "0") + "." + String((t % 1) * 60).padStart(2, "0");
    $("kw").textContent = nf(pw, 1) + " kW";
    $("say").textContent = out
      ? !hy
        ? "PLN padam: sistem on-grid ikut berhenti, juga saat matahari terik. Rumah tanpa listrik."
        : kw >= ESS
          ? "PLN padam: lampu, kulkas, WiFi, TV, dan kipas tetap menyala. Panel ikut memasok dan mengisi baterai."
          : `PLN padam: lampu, kulkas, WiFi, TV, dan kipas tetap menyala sekitar ${nf(Math.floor((q * CAP) / ESS))} jam dari baterai.`
      : kw < 0.05
        ? hy && q > 0.505
          ? "Matahari sudah turun. Rumah memakai simpanan siang tadi, separuh baterai disisakan untuk cadangan."
          : "Panel beristirahat, rumah memakai listrik PLN." +
            (hy ? " Separuh baterai tetap disimpan untuk cadangan." : "")
        : kw < use
          ? `Panel menutup ${nf((kw / use) * 100)}% kebutuhan rumah saat ini. Sisanya otomatis dari ${hy && q > 0.505 ? "baterai" : "PLN"}.`
          : "Seluruh kebutuhan rumah tertutup. " +
            (hy
              ? q < 1
                ? "Kelebihannya mengisi baterai."
                : "Baterai sudah penuh."
              : "Saat paling hemat untuk menyalakan AC, pompa, atau mesin cuci.");
  };
  $("padam").addEventListener("click", (e) => {
    const b = e.currentTarget;
    b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true");
    day();
  });
  for (const i of ["hsO", "hsH"]) $(i).addEventListener("change", day);
  $("jam").addEventListener("input", day);
  day();
}
