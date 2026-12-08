const reel = document.querySelector("[data-reel]");
reel.addEventListener("click", (event) => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  const player = document.createElement("iframe");
  player.className = "reel";
  player.title = reel.getAttribute("aria-label");
  player.allow = "autoplay; fullscreen; encrypted-media";
  player.allowFullscreen = true;
  const params = new URLSearchParams({href: reel.href, show_text: "false", autoplay: "true", width: "352"});
  player.src = "https://www.facebook.com/plugins/video.php?" + params;
  reel.replaceWith(player);
  player.focus();
});
