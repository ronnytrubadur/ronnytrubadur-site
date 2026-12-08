for (const link of document.querySelectorAll("[data-booking-click]")) {
      link.addEventListener("click", () => {
        fetch("https://vtqxgapbfroqfjaasxkv.supabase.co/rest/v1/rpc/rt_record_booking_click", {
          method: "POST",
          headers: { apikey: "sb_publishable_zJ0gr6YI0YcKGLbY0jjTWg_fgeBUhhS", "Content-Type": "application/json" },
          body: "{}",
          keepalive: true,
          referrerPolicy: "no-referrer"
        }).catch(() => {});
      });
    }
