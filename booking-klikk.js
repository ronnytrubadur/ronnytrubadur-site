(() => {
  // Bare faste sidenavn. Utelat søkeparametere, eventkoder og fragmenter.
  const pages = new Set([
    "/",
    "/afterski/",
    "/firmafest/",
    "/repertoar/",
    "/spillejobber/",
    "/spillejobber/lerkendal-2026/",
    "/minnekort/",
    "/anmeldelser/les/",
    "/anmeldelser/"
  ]);
  const path = location.pathname.replace(/\/index\.html$/, "/").replace(/\/?$/, "/");
  const body = JSON.stringify({ p_page: pages.has(path) ? path : null });

  for (const link of document.querySelectorAll("[data-booking-click]")) {
    if (link.dataset.bookingBound) continue;
    link.dataset.bookingBound = "1";
    link.addEventListener("click", () => {
      // La e-postappen åpne uavhengig av målingen. Ikke prøv på nytt ved nettfeil.
      try {
        fetch("https://vtqxgapbfroqfjaasxkv.supabase.co/rest/v1/rpc/rt_record_booking_click", {
          method: "POST",
          headers: { apikey: "sb_publishable_zJ0gr6YI0YcKGLbY0jjTWg_fgeBUhhS", "Content-Type": "application/json" },
          body,
          keepalive: true,
          referrerPolicy: "no-referrer"
        }).catch(() => {});
      } catch { /* Nettleseren kan ha blokkert målingen. */ }
    });
  }
})();
