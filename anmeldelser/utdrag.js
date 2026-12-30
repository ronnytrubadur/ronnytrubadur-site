// Bruk den samme offentlige listen til både lenken og utdragene på forsiden.
(() => {
  const link = document.querySelector("[data-read-reviews]");
  const grid = document.getElementById("home-reviews");
  if (!link || link.parentElement.closest("[hidden]")) return;

  function reviewCard(review) {
    const article = document.createElement("article");
    article.className = "review-card";
    const stars = document.createElement("div");
    stars.className = "review-stars";
    stars.textContent = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
    stars.setAttribute("aria-label", review.rating + " av 5 stjerner");
    const name = document.createElement("strong");
    name.textContent = review.display_name || "Anonym";
    const source = document.createElement("small");
    source.textContent = review.source === "organizer" ? "Arrangørreferanse" : "Publikumsomtale";
    article.append(stars, name, source);
    if (typeof review.body === "string" && review.body) {
      const body = document.createElement("p");
      body.textContent = review.body.length > 240 ? review.body.slice(0, 240).trimEnd() + "…" : review.body;
      article.append(body);
    }
    return article;
  }

  async function showReviews() {
    const limit = grid ? 3 : 1;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    try {
      const response = await fetch("https://vtqxgapbfroqfjaasxkv.supabase.co/functions/v1/reviews?limit=" + limit, {
        headers: { apikey: "sb_publishable_zJ0gr6YI0YcKGLbY0jjTWg_fgeBUhhS" },
        cache: "no-store",
        referrerPolicy: "no-referrer",
        signal: controller.signal
      });
      if (!response.ok) return;
      const { reviews } = await response.json();
      if (!Array.isArray(reviews)) return;
      const valid = reviews.slice(0, limit).filter(review =>
        review && (typeof review.rating === "number" || typeof review.rating === "string") &&
        /^[1-5]$/.test(review.rating)
      );
      if (!valid.length) return;
      if (grid) {
        grid.append(...valid.map(reviewCard));
        grid.hidden = false;
      }
      link.hidden = false;
    } catch {
      // La leselenken være skjult. Skjema og booking fungerer uavhengig av dette kallet.
    } finally {
      clearTimeout(timer);
    }
  }

  showReviews();
})();
