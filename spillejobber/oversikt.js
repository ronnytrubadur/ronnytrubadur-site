async function showGigs() {
  const response = await fetch("/");
  if (!response.ok) return;
  const home = new DOMParser().parseFromString(await response.text(), "text/html");
  const gigs = Array.from(home.querySelectorAll("#spillejobber .gig[data-date]"));
  if (!gigs.length) return;
  const today = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Oslo" }).format(new Date());
  function row(gig) {
    const article = document.createElement("article");
    article.className = "archive-row";
    if (gig.dataset.photo) {
      const picture = document.createElement("img");
      picture.src = gig.dataset.photo;
      picture.alt = "";
      article.append(picture);
    }
    const details = document.createElement("div");
    const title = document.createElement("h2");
    title.textContent = gig.querySelector(".gig-type").textContent + " · " + gig.querySelector(".gig-place").textContent;
    const date = gig.querySelector("time").cloneNode(true);
    details.append(title, date);
    const links = document.createElement("p");
    links.className = "archive-links";
    const clip = gig.querySelector("a.gig-video");
    if (clip) links.append(clip.cloneNode(true));
    if (gig.dataset.card) {
      const link = document.createElement("a");
      link.href = gig.dataset.card;
      link.textContent = "Hent minnekort";
      links.append(link);
    }
    if (links.childElementCount) details.append(links);
    article.append(details);
    return article;
  }
  gigs.sort((a,b) => a.dataset.date.localeCompare(b.dataset.date));
  document.querySelector("#past").replaceChildren(...gigs.filter(g => g.dataset.date < today).reverse().map(row));
  const next = gigs.filter(g => g.dataset.date >= today);
  document.querySelector("#upcoming").replaceChildren(...(next.length ? next.map(row) : ["Ingen kommende spillejobber annonsert."]));
}
showGigs().catch(() => {});
