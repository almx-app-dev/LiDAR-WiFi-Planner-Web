// Store links and website statistics, shared by every page. Kept apart from site.js and product.js because each of them has its own text table.
// The App Store links themselves are plain hrefs in each page: "pt" is the provider token of App Store Connect > Analytics > Campaigns and "ct" names the page
// (web-home, web-product, ...), so the Campaigns report shows the downloads per page. This file only translates their labels, loads the statistics and adds the
// notice to the privacy page.
(() => {
  // Cloudflare Web Analytics site token: page-view statistics without cookies. It is public by design (it is sent to the browser). Empty means no statistics
  // are collected and the privacy page carries no notice about them.
  const cloudflareToken = "982e3e91e88e4c74bc0fc2e978ca4ab5";
  const page = document.body.dataset.page || "home";

  const text = {
    "zh-Hant": { short: "下載 App", cta: "在 App Store 下載", noticeTitle: "網站統計", noticeBody: "本網站（不是 LiDAR WiFi Planner App）使用 Cloudflare, Inc. 提供的 Cloudflare Web Analytics 統計造訪次數。它不會設定 Cookie、不使用本機儲存空間、不會跨網站追蹤您，也不會建立您的個人檔案。統計內容為各頁面的瀏覽數、來源網站、國家或地區、瀏覽器與裝置類型。若您的瀏覽器送出「不追蹤」（Do Not Track）或 Global Privacy Control 訊號，則不會載入。LiDAR WiFi Planner App 本身不含任何分析工具。" },
    en: { short: "Get the app", cta: "Download on the App Store", noticeTitle: "Website statistics", noticeBody: "This website (not the LiDAR WiFi Planner app) counts visits with Cloudflare Web Analytics, a service provided by Cloudflare, Inc. It sets no cookies, does not use local storage, does not track you across other sites and does not build a profile of you. It reports page views by page, referring site, country, browser and device type. It is not loaded when your browser sends Do Not Track or Global Privacy Control. The LiDAR WiFi Planner app itself contains no analytics." },
    ja: { short: "アプリを入手", cta: "App Store でダウンロード", noticeTitle: "ウェブサイトの統計", noticeBody: "このウェブサイト（LiDAR WiFi Planner アプリではありません）は、Cloudflare, Inc. が提供する Cloudflare Web Analytics で訪問数を集計しています。Cookie は設定せず、ローカルストレージも使用せず、他のサイトをまたいで追跡することも、個人のプロファイルを作成することもありません。集計するのは、ページごとの閲覧数、参照元サイト、国または地域、ブラウザとデバイスの種類です。ブラウザが「トラッキング拒否」（Do Not Track）または Global Privacy Control を送信している場合は読み込まれません。LiDAR WiFi Planner アプリ自体には分析機能は含まれていません。" },
    ko: { short: "앱 받기", cta: "App Store에서 다운로드", noticeTitle: "웹사이트 통계", noticeBody: "이 웹사이트(LiDAR WiFi Planner 앱이 아님)는 Cloudflare, Inc.가 제공하는 Cloudflare Web Analytics로 방문 수를 집계합니다. 쿠키를 설정하지 않고, 로컬 저장소를 사용하지 않으며, 다른 사이트에 걸쳐 사용자를 추적하거나 프로필을 만들지 않습니다. 집계하는 항목은 페이지별 조회수, 유입 사이트, 국가 또는 지역, 브라우저와 기기 유형입니다. 브라우저가 추적 금지(Do Not Track) 또는 Global Privacy Control 신호를 보내면 로드되지 않습니다. LiDAR WiFi Planner 앱 자체에는 분석 기능이 없습니다." },
    "zh-Hans": { short: "下载 App", cta: "在 App Store 下载", noticeTitle: "网站统计", noticeBody: "本网站（不是 LiDAR WiFi Planner App）使用 Cloudflare, Inc. 提供的 Cloudflare Web Analytics 统计访问量。它不会设置 Cookie、不使用本地存储，不会跨网站追踪您，也不会建立您的个人画像。统计内容为各页面的浏览量、来源网站、国家或地区、浏览器和设备类型。如果您的浏览器发送“请勿跟踪”（Do Not Track）或 Global Privacy Control 信号，则不会加载。LiDAR WiFi Planner App 本身不包含任何分析工具。" },
    de: { short: "App laden", cta: "Im App Store laden", noticeTitle: "Website-Statistik", noticeBody: "Diese Website (nicht die LiDAR WiFi Planner App) zählt Besuche mit Cloudflare Web Analytics, einem Dienst von Cloudflare, Inc. Es werden keine Cookies gesetzt, kein lokaler Speicher genutzt, Sie werden nicht über andere Websites hinweg verfolgt und es wird kein Profil von Ihnen erstellt. Erfasst werden Seitenaufrufe je Seite, verweisende Website, Land, Browser und Gerätetyp. Das Skript wird nicht geladen, wenn Ihr Browser „Do Not Track“ oder Global Privacy Control sendet. Die LiDAR WiFi Planner App selbst enthält keine Analysefunktionen." },
    fr: { short: "Obtenir l’app", cta: "Télécharger sur l’App Store", noticeTitle: "Statistiques du site web", noticeBody: "Ce site web (et non l’app LiDAR WiFi Planner) compte les visites avec Cloudflare Web Analytics, un service de Cloudflare, Inc. Il ne dépose aucun cookie, n’utilise pas le stockage local, ne vous suit pas d’un site à l’autre et ne constitue pas de profil de vous. Il comptabilise les pages vues par page, le site référent, le pays, le navigateur et le type d’appareil. Il n’est pas chargé lorsque votre navigateur envoie le signal Ne pas suivre (Do Not Track) ou Global Privacy Control. L’app LiDAR WiFi Planner elle-même ne contient aucun outil d’analyse." },
    es: { short: "Obtener la app", cta: "Descargar en el App Store", noticeTitle: "Estadísticas del sitio web", noticeBody: "Este sitio web (no la app LiDAR WiFi Planner) cuenta las visitas con Cloudflare Web Analytics, un servicio de Cloudflare, Inc. No establece cookies, no usa almacenamiento local, no le sigue a través de otros sitios y no crea un perfil suyo. Registra las visitas por página, el sitio de referencia, el país, el navegador y el tipo de dispositivo. No se carga si su navegador envía la señal No rastrear (Do Not Track) o Global Privacy Control. La app LiDAR WiFi Planner no incluye ninguna analítica." },
    it: { short: "Scarica l’app", cta: "Scarica su App Store", noticeTitle: "Statistiche del sito web", noticeBody: "Questo sito web (non l’app LiDAR WiFi Planner) conta le visite con Cloudflare Web Analytics, un servizio di Cloudflare, Inc. Non imposta cookie, non usa l’archiviazione locale, non ti traccia su altri siti e non crea un tuo profilo. Rileva le visualizzazioni per pagina, il sito di provenienza, il paese, il browser e il tipo di dispositivo. Non viene caricato quando il tuo browser invia il segnale Do Not Track o Global Privacy Control. L’app LiDAR WiFi Planner in sé non contiene alcuno strumento di analisi." },
    "pt-BR": { short: "Baixar o app", cta: "Baixar na App Store", noticeTitle: "Estatísticas do site", noticeBody: "Este site (não o app LiDAR WiFi Planner) conta as visitas com o Cloudflare Web Analytics, um serviço da Cloudflare, Inc. Ele não define cookies, não usa armazenamento local, não rastreia você em outros sites e não cria um perfil seu. Registra as visualizações por página, o site de origem, o país, o navegador e o tipo de dispositivo. Não é carregado quando o seu navegador envia o sinal Do Not Track ou Global Privacy Control. O app LiDAR WiFi Planner em si não contém nenhuma ferramenta de análise." }
  };

  // The language is whatever site.js or product.js last put on <html lang>.
  const copy = () => text[document.documentElement.lang] || text.en;

  function applyLabels() {
    const t = copy();
    document.querySelectorAll("[data-store-text]").forEach((node) => {
      const value = t[node.dataset.storeText];
      if (value && node.textContent !== value) node.textContent = value;
    });
  }

  // About the website only (the app has no analytics). site.js rebuilds #content on every language change, so the section is put back each time.
  function applyNotice() {
    if (page !== "privacy" || !cloudflareToken) return;
    const content = document.getElementById("content");
    if (!content) return;
    const t = copy();
    const html = `<h2>${t.noticeTitle}</h2><p>${t.noticeBody}</p>`;
    let section = document.getElementById("website-statistics");
    if (!section) {
      section = document.createElement("section");
      section.id = "website-statistics";
      content.append(section);
    }
    if (section.innerHTML !== html) section.innerHTML = html;
  }

  // The statistics script, or null when it must not run: no token, a local preview, or a visitor whose browser sends Do Not Track or Global Privacy Control.
  function loadWebAnalytics() {
    if (!cloudflareToken) return;
    const host = String(location.hostname || "").toLowerCase();
    if (!host || host === "localhost" || host.endsWith(".localhost") || host === "127.0.0.1" || host === "[::1]") return;
    const doNotTrack = navigator.doNotTrack || window.doNotTrack || navigator.msDoNotTrack;
    if (doNotTrack === "1" || doNotTrack === "yes" || navigator.globalPrivacyControl === true) return;
    const script = document.createElement("script");
    script.type = "module";
    script.src = "https://static.cloudflareinsights.com/beacon.min.js";
    script.dataset.cfBeacon = JSON.stringify({ token: cloudflareToken });
    document.head.append(script);
  }

  function apply() {
    applyLabels();
    applyNotice();
  }

  apply();
  new MutationObserver(apply).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  const content = document.getElementById("content");
  if (content) new MutationObserver(applyNotice).observe(content, { childList: true });
  loadWebAnalytics();
})();
