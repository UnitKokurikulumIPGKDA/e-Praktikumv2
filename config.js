/* Konfigurasi aplikasi — satu fail untuk mod tempatan dan mod dalam talian.
 * Semua pemboleh ubah dibungkus dalam fungsi supaya tidak bertembung dengan skrip halaman. */
(function () {
  const API_TEMPATAN = "http://127.0.0.1:8787";
  const API_ONLINE = "https://script.google.com/macros/s/AKfycbxnD_Doa-l_2Cf8dq2GqewbNJdKdIYd3Ts42tYFt-CL_ete4yJmDBz1I9x4t3CI5gezUg/exec";
  const KUNCI = "";                    /* sama dengan Script Property KUNCI_ADMIN dalam Apps Script */
  const tempatan = location.hostname === "127.0.0.1" || location.hostname === "localhost" || location.hostname === "";
  window.KONFIG = {
    API_URL: tempatan ? API_TEMPATAN : API_ONLINE,
    /* VERSI mesti sama dengan VERSI dalam apps-script/Code.gs dan server.js */
    VERSI: "2026.12.10-1",
    KUNCI: KUNCI,
    GEO_RADIUS_M: 300,
    MOD: tempatan ? "tempatan" : (API_ONLINE ? "online" : "csv"),
  };
})();

/* ============================================================
   BAR NAVIGASI BERSAMA — disuntik ke setiap halaman.
   Satu tempat sahaja; jangan salin ke dalam fail HTML.
   ============================================================ */
(function () {
  const LALUAN = [
    ["index.html", "Utama", "M4 11.5 12 4l8 7.5M6 10.5V20h12v-9.5"],
    ["borang.html", "Pelajar", "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8c0-3.6 3.1-6 7-6s7 2.4 7 6"],
    ["sekolah.html", "Sekolah", "M3 20h18M6 20V9l6-4 6 4v11M10 20v-5h4v5"],
    ["pensyarah.html", "Pensyarah", "M4 6h16v11H4zM8 21h8M9 10h6M9 13h4"],
    ["pemantau.html", "Pemantau", "M9 5H6v15h12V5h-3M9 5V4h6v1m-6 8 2 2 4-4"],
    ["jabatan.html", "Jabatan", "M9 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-5 11c0-3.2 2.7-5.4 6-5.4s6 2.2 6 5.4M17 8h4M19 6v4"],
    ["admin.html", "Pentadbir", "M12 3l8 4v6c0 4.4-3.3 7.4-8 8-4.7-.6-8-3.6-8-8V7z"],
  ];
  const GAYA_BAR =
    "position:sticky;top:0;z-index:9998;display:flex;align-items:center;gap:4px;" +
    "padding:7px 12px;background:#0b2f55;color:#fff;overflow-x:auto;white-space:nowrap;" +
    "font:600 12.5px/1.1 Inter,'Segoe UI',system-ui,-apple-system,sans-serif;" +
    "box-shadow:0 2px 8px rgba(11,47,85,.18)";
  const GAYA_PAUTAN =
    "display:inline-flex;align-items:center;gap:5px;padding:6px 10px;border-radius:7px;" +
    "color:#dbe7f2;text-decoration:none;font-weight:600";
  const GAYA_AKTIF =
    "display:inline-flex;align-items:center;gap:5px;padding:6px 10px;border-radius:7px;" +
    "color:#0b2f55;background:#f2b705;text-decoration:none;font-weight:700";

  function namaHalaman() {
    const p = location.pathname.split("/").pop();
    return p && p.length ? p : "index.html";
  }

  function pasang() {
    if (document.getElementById("nav-utama")) return;
    const semasa = namaHalaman();
    const bar = document.createElement("nav");
    bar.id = "nav-utama";
    bar.setAttribute("aria-label", "Navigasi utama");
    bar.style.cssText = GAYA_BAR;

    const jenama = document.createElement("a");
    jenama.href = "index.html";
    jenama.style.cssText =
      "display:inline-flex;align-items:center;gap:7px;color:#fff;text-decoration:none;margin-right:8px";
    jenama.innerHTML =
      '<span style="background:#f2b705;color:#0b2f55;border-radius:6px;padding:3px 6px;font-weight:800;font-size:11px;letter-spacing:.4px">IPDA</span>' +
      '<span style="font-weight:700">e-Praktikum</span>';
    bar.appendChild(jenama);

    LALUAN.forEach(function (item) {
      const a = document.createElement("a");
      a.href = item[0];
      a.style.cssText = semasa === item[0] ? GAYA_AKTIF : GAYA_PAUTAN;
      if (semasa === item[0]) a.setAttribute("aria-current", "page");
      a.innerHTML =
        '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" ' +
        'stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<path d="' + item[2] + '"/></svg><span>' + item[1] + "</span>";
      a.onmouseover = function () {
        if (semasa !== item[0]) a.style.background = "rgba(255,255,255,.10)";
      };
      a.onmouseout = function () {
        if (semasa !== item[0]) a.style.background = "transparent";
      };
      bar.appendChild(a);
    });

    document.body.insertBefore(bar, document.body.firstChild);

    // Telefon (<=720px): pautan navigasi dilipat ke baris kedua supaya semua pautan kelihatan
    // tanpa menatal ke sisi (sebelum ini "Pensyarah/Pemantau/Jabatan/Pentadbir" tersembunyi).
    if (!document.getElementById("gaya-nav-telefon")) {
      const gaya = document.createElement("style");
      gaya.id = "gaya-nav-telefon";
      gaya.textContent =
        "@media (max-width:720px){" +
        "#nav-utama{flex-wrap:wrap;overflow-x:visible;white-space:normal;row-gap:2px;padding:6px 8px}" +
        "#nav-utama>a{padding:7px 8px}" +
        "#nav-utama>a:last-child{margin-right:0}" +
        "}" +
        "}";
      document.head.appendChild(gaya);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", pasang);
  else pasang();
})();
