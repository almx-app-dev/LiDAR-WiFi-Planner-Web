// Theme and language menus, old-address redirects and website statistics. The pages are complete without this file: every
// language has its own static HTML (built by docs/website/build_site.py in the app repository). Loaded in <head> on
// purpose, so that a redirect or a chosen theme applies before the page is drawn.
(() => {
  const languages = ["en", "zh-Hant", "zh-Hans", "ja", "ko", "de", "fr", "es", "it", "pt-BR"];
  const root = document.documentElement;
  const store = {
    get(key) { try { return localStorage.getItem(key); } catch { return null; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch { /* Storage blocked: the page still works. */ } }
  };
  const known = (value) => languages.find((code) => code.toLowerCase() === String(value || "").toLowerCase()) || null;

  // The site language for a browser language: zh-TW, zh-HK and zh-MO read Traditional, other Chinese by script or region.
  function match(tag) {
    const lower = String(tag || "").toLowerCase();
    if (known(lower)) return known(lower);
    const base = lower.split("-")[0];
    if (base === "zh") return /hans|-(cn|sg|my)\b/.test(lower) ? "zh-Hans" : "zh-Hant";
    if (base === "pt") return "pt-BR";
    return known(base);
  }

  const folder = known(location.pathname.split("/")[1]);
  const bare = folder ? location.pathname.slice(folder.length + 1) : location.pathname;
  const address = (language) => (language === "en" ? "" : `/${language}`) + bare;

  // `?lang=` was the address of a language until December 2026. A plain address opens in the reader's own language,
  // unless they came from this site or chose English before. A language folder always stays.
  function redirect() {
    const params = new URLSearchParams(location.search);
    const named = known(params.get("lang"));
    const hadLang = params.has("lang");
    params.delete("lang");
    let language = folder;
    if (!language && named) {
      language = named;
      store.set("siteLanguageChosen", named);
    }
    if (!language) {
      let inside = false;
      try { inside = Boolean(document.referrer) && new URL(document.referrer).origin === location.origin; } catch { /* outside visit */ }
      const wanted = [store.get("siteLanguageChosen"), ...(navigator.languages || [navigator.language])];
      language = inside ? "en" : wanted.map(match).find(Boolean) || "en";
    }
    const query = params.toString();
    const target = address(language) + (query ? `?${query}` : "") + location.hash;
    if (address(language) !== location.pathname) location.replace(target);
    else if (hadLang) history.replaceState(history.state, "", target);
  }
  redirect();

  function applyTheme(theme) {
    if (theme === "light" || theme === "dark") root.dataset.theme = theme;
    else root.removeAttribute("data-theme");
  }
  const theme = store.get("siteTheme") || "auto";
  applyTheme(theme);
  root.classList.add("js");

  // Cloudflare Web Analytics: page views without cookies. The token is public by design. Not loaded for local previews
  // or when the browser sends Do Not Track or Global Privacy Control (described on the privacy page).
  function loadStatistics() {
    if (location.hostname !== "lidar-wifi-planner.almx.cc") return;
    const doNotTrack = navigator.doNotTrack || window.doNotTrack || navigator.msDoNotTrack;
    if (doNotTrack === "1" || doNotTrack === "yes" || navigator.globalPrivacyControl === true) return;
    const script = document.createElement("script");
    script.type = "module";
    script.src = "https://static.cloudflareinsights.com/beacon.min.js";
    script.dataset.cfBeacon = JSON.stringify({ token: "982e3e91e88e4c74bc0fc2e978ca4ab5" });
    document.head.append(script);
  }

  document.addEventListener("DOMContentLoaded", () => {
    const themeSelect = document.getElementById("themeSelect");
    themeSelect.value = ["light", "dark"].includes(theme) ? theme : "auto";
    themeSelect.addEventListener("change", () => {
      store.set("siteTheme", themeSelect.value);
      applyTheme(themeSelect.value);
    });
    const languageSelect = document.getElementById("languageSelect");
    languageSelect.value = root.lang;
    languageSelect.addEventListener("change", () => {
      store.set("siteLanguageChosen", languageSelect.value);
      location.assign(address(languageSelect.value) + location.hash);
    });
    document.querySelectorAll(".language-links a").forEach((link) => {
      link.addEventListener("click", () => store.set("siteLanguageChosen", link.hreflang));
    });
    loadStatistics();
  });
})();
