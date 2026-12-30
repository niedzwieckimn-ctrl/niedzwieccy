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
