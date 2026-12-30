const SiteNavigation = {
  copy: {
    pl: { hotels: "Dla Hoteli", home: "Strona główna", catalog: "Katalog", brand: "O marce", partners: "Partnerzy", architects: "Dla Architektów", contact: "Kontakt" },
    de: { hotels: "Für Hotels", home: "Startseite", catalog: "Katalog", brand: "Über uns", partners: "Partner", architects: "Für Architekten", contact: "Kontakt" },
    en: { hotels: "For Hotels", home: "Home", catalog: "Catalogue", brand: "Our story", partners: "Partners", architects: "For Architects", contact: "Contact" },
    es: { hotels: "Para hoteles", home: "Inicio", catalog: "Catálogo", brand: "La marca", partners: "Socios", architects: "Para arquitectos", contact: "Contacto" },
    fr: { hotels: "Pour les hôtels", home: "Accueil", catalog: "Catalogue", brand: "La marque", partners: "Partenaires", architects: "Pour les architectes", contact: "Contact" },
    it: { hotels: "Per hotel", home: "Home", catalog: "Catalogo", brand: "Il marchio", partners: "Partner", architects: "Per architetti", contact: "Contatti" }
  },
  apply(lang) {
    const copy = this.copy[lang] || this.copy.pl;
    document.querySelectorAll("[data-nav-label]").forEach((link) => {
      link.textContent = copy[link.dataset.navLabel];
    });
    document.querySelectorAll("[data-site-link], [data-home-link]").forEach((link) => {
      if (!link.dataset.baseHref) link.dataset.baseHref = link.getAttribute("href");
      const url = new URL(link.dataset.baseHref, window.location.href);
      url.searchParams.set("lang", lang);
      link.href = `${url.pathname}${url.search}${url.hash}`;
    });
  }
};

/* Microsoft Ads: basic consent mode. No Microsoft requests before opt-in. */
(() => {
  if (!["niedzwieccy.com", "www.niedzwieccy.com"].includes(location.hostname)) return;
  const key = "nw-ads-v1";
  const tag = "187308402";
  const copy = {
    pl: ["Ustawienia reklam", "Czy pozwalasz na pomiar reklam? Niedźwieccy i Microsoft Advertising (UET) użyją plików cookie i identyfikatorów urządzenia do pomiaru odwiedzin i kliknięć w linki dystrybutorów. Wybór zapamiętamy na 90 dni. Zgodę możesz wycofać w stopce.", "Prywatność Microsoft", "Odrzucam", "Zgadzam się", "Wycofuję zgodę"],
    en: ["Ad settings", "Allow ad measurement? Niedźwieccy and Microsoft Advertising (UET) use cookies and device identifiers to measure visits and distributor clicks. We remember your choice for 90 days. Withdraw in the footer.", "Microsoft privacy", "Reject", "Accept", "Withdraw consent"],
    de: ["Werbeeinstellungen", "Werbemessung erlauben? Niedźwieccy und Microsoft Advertising (UET) nutzen Cookies und Gerätekennungen für Besuche und Händlerklicks. Auswahl für 90 Tage gespeichert. Widerruf in der Fußzeile.", "Microsoft Datenschutz", "Ablehnen", "Zustimmen", "Widerrufen"],
    fr: ["Préférences publicitaires", "Autoriser la mesure publicitaire ? Niedźwieccy et Microsoft Advertising (UET) utilisent des cookies et identifiants pour mesurer visites et clics vers les distributeurs. Choix conservé 90 jours, révocable en pied de page.", "Confidentialité Microsoft", "Refuser", "Accepter", "Retirer le consentement"],
    es: ["Preferencias de publicidad", "¿Permitir la medición publicitaria? Niedźwieccy y Microsoft Advertising (UET) usan cookies e identificadores para medir visitas y clics a distribuidores. Guardamos tu elección 90 días. Puedes retirarla al pie de página.", "Privacidad de Microsoft", "Rechazar", "Aceptar", "Retirar consentimiento"],
    it: ["Preferenze pubblicitarie", "Consentire la misurazione pubblicitaria? Niedźwieccy e Microsoft Advertising (UET) usano cookie e identificatori per misurare visite e clic sui distributori. Scelta salvata per 90 giorni, revocabile a piè di pagina.", "Privacy Microsoft", "Rifiuta", "Accetta", "Revoca consenso"]
  };
  function choice() {
    try {
      const item = JSON.parse(localStorage.getItem(key));
      return item && item.until > Date.now() ? item.allow : null;
    } catch { return null; }
  }
  const pending = [];
  function record(action) {
    if (Array.isArray(window.uetq)) pending.push(action);
    else window.uetq.push("event", action, {});
  }
  let started = false;
  function start() {
    if (started || choice() !== true) return;
    started = true;
    const queue = window.uetq = [];
    queue.push("consent", "default", {ad_storage: "denied"});
    queue.push("consent", "update", {ad_storage: "granted"});

    const script = document.createElement("script");
    script.async = true;
    script.src = "https://bat.bing.net/bat.js?ti=" + tag;
    script.onload = () => {
      if (choice() === true && window.UET) {
        window.uetq = new window.UET({ti: tag, ts: Date.now(), q: queue, enableAutoSpaTracking: false});
        window.uetq.push("pageLoad");
        pending.forEach(action => window.uetq.push("event", action, {}));
      }
    };
    document.head.append(script);
  }
  function stop() {
    if (started) window.uetq.push("consent", "update", {ad_storage: "denied"});
    for (const id of ["_uetvid", "_uetsid", "_uetmsclkid"]) {
      for (const domain of ["", "; Domain=niedzwieccy.com"]) {
        document.cookie = id + "=; Max-Age=0; Path=/" + domain;
      }
      try {
        localStorage.removeItem(id);
        localStorage.removeItem(id + "_exp");
      } catch {}
    }
    if (started) location.reload();
  }
  function init() {
    const make = name => document.createElement(name);
    const settings = make("button"), panel = make("section"), message = make("p");
    const privacy = make("a"), reject = make("button"), accept = make("button");
    settings.type = reject.type = accept.type = "button";
    settings.style.cssText = "background:transparent;color:inherit;text-decoration:underline;border:0;padding:8px;cursor:pointer;font:13px Arial";
    panel.id = "nw-ad-choice";
    panel.style.cssText = "position:fixed;inset:auto 12px 12px auto;width:min(410px,calc(100vw - 24px));height:auto;max-height:85vh;overflow:auto;box-sizing:border-box;z-index:10000;background:#fff;color:#25221f;padding:18px;border:1px solid #a79881;box-shadow:0 6px 26px #0002;font:15px/1.45 Arial;text-align:left";
    message.style.cssText = "font:inherit;color:inherit;margin:0 0 8px";
    privacy.href = "https://privacy.microsoft.com/privacystatement";
    privacy.target = "_blank";
    privacy.rel = "noopener noreferrer";
    privacy.style.cssText = "display:block;color:inherit;text-decoration:underline;margin-bottom:10px";
    for (const b of [reject, accept]) b.style.cssText = "background:#fff;color:#25221f;font:14px Arial;border:1px solid #655b50;min-height:44px;padding:8px;margin:3px;cursor:pointer";
    panel.append(message, privacy, reject, accept);
    panel.hidden = !(choice() == null && new URLSearchParams(location.search).get("msclkid"));
    function labels() {
      const t = copy[document.documentElement.lang] || copy.en;
      settings.textContent = t[0];
      panel.setAttribute("aria-label", t[0]);
      message.textContent = t[1];
      privacy.textContent = t[2];
      reject.textContent = choice() === true ? t[5] : t[3];
      accept.textContent = t[4];
    }
    labels();
    new MutationObserver(labels).observe(document.documentElement, {attributes:true, attributeFilter:["lang"]});
    (document.querySelector("footer p") || document.querySelector("footer") || document.body).append(settings);
    document.body.append(panel);
    settings.onclick = () => {
      labels();
      panel.hidden = !panel.hidden;
      if (!panel.hidden) reject.focus();
    };
    function save(allow) {
      panel.hidden = true;
      try {
        localStorage.setItem(key, JSON.stringify({allow, until:Date.now()+90*86400000}));
      } catch { if (allow) return; }
      if (allow) start();
      else stop();
    }
    accept.onclick = () => save(true);
    reject.onclick = () => save(false);
    window.addEventListener("storage", e => {
      if (e.key !== key && e.key !== null) return;
      panel.hidden = true;
      if (choice() === true) start();
      else if (started) stop();
    });
    window.addEventListener("pageshow", () => {
      if (started && choice() !== true) stop();
    });
    document.addEventListener("click", e => {
      if (!e.isTrusted || !started || choice() !== true) return;
      const link = e.target.closest("a[href]");
      if (!link) return;
      const url = new URL(link.href);
      if (link.matches("a.partner-visit") && url.protocol === "https:" && url.origin !== location.origin) {
        record("distributor_click");
      } else if (url.origin === location.origin && url.hash === "#dystrybutorzy" && /^\/partnerzy(?:\.html)?\/?$/.test(url.pathname)) {
        record("where_to_buy");
      }
    }, true);
    start();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
