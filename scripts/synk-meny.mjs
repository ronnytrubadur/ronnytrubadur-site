// Rediger menyen her. Kjør «node scripts/synk-meny.mjs» før publisering.
// Sidene har komplette, statiske lenker også uten JavaScript i nettleseren.
import { readFile, writeFile } from "node:fs/promises";

const pages = ["/", "/firmafest/", "/afterski/", "/spillejobber/", "/repertoar/", "/anmeldelser/les/"];
const template = bookingHref => `<header class="rt-header">
  <nav class="nav" aria-label="Hovedmeny">
    <a class="nav-name" href="/" aria-label="Ronny Trubadur – til forsiden">Ronny Trubadur</a>
    <button class="menu-button" type="button" aria-label="Åpne meny" aria-expanded="false" aria-controls="nav-links">
      <span></span><span></span><span></span>
    </button>
    <div class="nav-links" id="nav-links">
      <a href="/firmafest/">Firmafest</a>
      <a href="/afterski/">Afterski</a>
      <a href="/spillejobber/">Spillejobber</a>
      <a href="/repertoar/">Repertoar</a>
      <a class="booking-link" href="${bookingHref}">Booking</a>
      <a href="/admin-anmeldelser/" rel="nofollow">Admin</a>
    </div>
  </nav>
</header>`;

for (const path of pages) {
  const file = new URL(".." + path + "index.html", import.meta.url);
  const html = await readFile(file, "utf8");
  const header = /<header class="rt-header">[\s\S]*?<\/header>/g;
  if (html.match(header)?.length !== 1) throw Error("Sjekk menyen på " + path);
  const href = 'href="' + path + '"';
  const localBooking = path === "/firmafest/" || path === "/afterski/";
  if (localBooking && !html.includes('id="booking"')) throw Error("Mangler pris og kontakt på " + path);
  const menu = template(localBooking ? "#booking" : "/#booking");
  const updated = html.replace(header, menu.replace(href, href + ' aria-current="page"'));
  if (updated === html) continue;
  if (process.argv.includes("--check")) {
    console.error("Utdatert meny på " + path);
    process.exitCode = 1;
  } else {
    await writeFile(file, updated);
  }
}
