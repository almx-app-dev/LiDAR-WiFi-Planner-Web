// One address per language (2026-11-04)
// The plain address of a page is its English version and the default for everyone else; `?lang=<code>` names one of the
// other languages. WHY: the page text is chosen in the browser, so a search engine used to see a single language per
// page and the other nine could not be found. The <head> of every page lists the language addresses (hreflang links);
// site.js and product.js call these helpers so that the address and the page agree: the language the address names is
// shown, the canonical link points at the address of that language (without referral or campaign parameters), the
// site's own links keep the language, and the description tag carries the page summary in that language.
const siteOrigin = "https://lidar-wifi-planner.almx.cc";
const siteLanguages = ["en", "zh-Hant", "zh-Hans", "ja", "ko", "de", "fr", "es", "it", "pt-BR"];
const sitePagePaths = { home: "/", product: "/product.html", support: "/support.html", privacy: "/privacy.html", terms: "/terms.html" };
// The site's own pages, as the links in the pages write them (relative, same folder).
const sitePageLink = /^(?:\.\/)?(?:(?:index|product|support|privacy|terms)\.html)?$/;
const staticDescription = document.querySelector('meta[name="description"]')?.content || "";

// The language named by the address (`?lang=`, any letter case), or null when there is none or it is not offered.
function addressLanguage() {
  let requested = "";
  try {
    requested = (new URLSearchParams(location.search).get("lang") || "").toLowerCase();
  } catch {
    return null;
  }
  return siteLanguages.find((code) => code.toLowerCase() === requested) || null;
}

// Set when the address names a language or the visitor picks one from the menu on this page. Only then do the site's
// own links carry `?lang=`: a visitor whose browser chose the language keeps plain links.
let explicitLanguage = addressLanguage();

// The public address of this page in a language: English has the plain address, every other language `?lang=<code>`.
function languageAddress(language) {
  const path = sitePagePaths[document.body.dataset.page || "home"] || location.pathname;
  return `${siteOrigin}${path}${language && language !== "en" ? `?lang=${language}` : ""}`;
}

// Text of a translation that may contain markup, for the description tag. A <template> keeps the markup inert.
function plainText(html) {
  const template = document.createElement("template");
  template.innerHTML = html;
  return template.content.textContent.replace(/\s+/g, " ").trim();
}

// Brings the canonical link, the description tag and the site's own links in line with the language on screen.
function updateLanguageAddress(language, summary) {
  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.rel = "canonical";
    document.head.append(canonical);
  }
  // Without a language in the address the plain (English) address is canonical, whatever the browser chose to show.
  canonical.href = languageAddress(explicitLanguage);

  // English keeps the hand-written description in the HTML; other languages use the page summary in their language.
  const description = document.querySelector('meta[name="description"]');
  if (description) {
    const text = language !== "en" && typeof summary === "string" ? plainText(summary) : "";
    description.content = text || staticDescription;
  }

  document.querySelectorAll("a[href]").forEach((link) => {
    const href = link.getAttribute("href");
    const hashAt = href.indexOf("#");
    const hash = hashAt >= 0 ? href.slice(hashAt) : "";
    const beforeHash = hashAt >= 0 ? href.slice(0, hashAt) : href;
    const queryAt = beforeHash.indexOf("?");
    const path = queryAt >= 0 ? beforeHash.slice(0, queryAt) : beforeHash;
    // Hash-only links and anything that is not one of the site's own pages stay as they are.
    if ((!path && queryAt < 0) || !sitePageLink.test(path)) return;
    const params = new URLSearchParams(queryAt >= 0 ? beforeHash.slice(queryAt + 1) : "");
    if (explicitLanguage) params.set("lang", explicitLanguage);
    else params.delete("lang");
    const query = params.toString();
    link.setAttribute("href", `${path}${query ? `?${query}` : ""}${hash}`);
  });
}

// A language picked from the menu also goes into the address, so a copied link opens in that language.
function pickLanguage(language) {
  explicitLanguage = language;
  try {
    const address = new URL(location.href);
    address.searchParams.set("lang", language);
    history.replaceState(history.state, "", address);
  } catch {
    // The page still switches; only the address keeps its old language.
  }
}
