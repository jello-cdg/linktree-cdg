// Monta os botões a partir de links.json e injeta UTM em cada destino.
// Origem da visita: ?utm_source=igbio|story|reels na URL da página (padrão: linktree).
// O e-mail de contato é montado aqui em partes, fora do JSON público (anti-scraper).
(async () => {
  const src = new URLSearchParams(location.search).get("utm_source") || "linktree";
  const data = await (await fetch("links.json")).json();
  document.getElementById("artist").textContent = data.artist;
  document.getElementById("bio").textContent = data.bio;
  const nav = document.getElementById("links");
  for (const link of data.links.filter(l => l.active)) {
    const a = document.createElement("a");
    let href = link.url;
    if (href === "mailto:") {
      href = "mailto:" + ["jello5", "muse.ai"].join("@");
    } else if (href.startsWith("http")) {
      const u = new URL(href);
      u.searchParams.set("utm_source", src);
      u.searchParams.set("utm_medium", "linktree");
      u.searchParams.set("utm_campaign", link.campaign);
      href = u.toString();
    }
    a.href = href;
    a.textContent = link.label;
    a.setAttribute("aria-label", link.label.replace(/[^\p{L}\p{N} ]/gu, "").trim());
    a.rel = "noopener";
    nav.appendChild(a);
  }
})();
