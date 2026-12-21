// EN / RU: remembers the choice, otherwise follows the browser (Russian and Ukrainian get RU).
(() => {
  const html = document.documentElement;
  let lang = "en";
  try { lang = localStorage.getItem("outpost-lang") || ""; } catch (e) { lang = ""; }
  if (lang !== "en" && lang !== "ru") lang = /^(ru|uk|be)\b/i.test(navigator.language || "") ? "ru" : "en";
  const set = (l) => {
    html.lang = l;
    document.querySelectorAll("[data-set-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.setLang === l)));
    document.querySelectorAll("[data-href-ru]").forEach((a) => {
      if (!a.dataset.hrefEn) a.dataset.hrefEn = a.getAttribute("href");
      a.setAttribute("href", l === "ru" ? a.dataset.hrefRu : a.dataset.hrefEn);
    });
    try { localStorage.setItem("outpost-lang", l); } catch (e) { /* private mode */ }
  };
  document.querySelectorAll("[data-set-lang]").forEach((b) => b.addEventListener("click", () => set(b.dataset.setLang)));
  set(lang);
})();
