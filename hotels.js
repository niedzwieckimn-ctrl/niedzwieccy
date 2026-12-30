(()=>{
const copy={
 "pl": [
  "Dla Hoteli",
  "Kolekcja hotelowa",
  "Od liter na ścianie recepcji po uchwyty przy łóżku. Dobierz oznakowanie, okucia i wyposażenie łazienek w spójnych odcieniach mosiądzu.",
  "Zobacz katalog",
  "Zapytaj o ofertę",
  "Oznakowanie",
  "Litery, numery pokoi i piktogramy",
  "Okucia drzwiowe",
  "Klamki, pochwyty i stopery",
  "Uchwyty meblowe",
  "Do szaf, szuflad i stolików nocnych",
  "Łazienka",
  "Armatura, relingi i haczyki",
  "Katalog dla hoteli",
  "To tylko część naszej oferty. Na życzenie prześlemy pełny katalog wybranej kategorii.",
  "Przejdź do treści",
  "Pobierz PDF",
  "stron",
  "Zobacz uchwyty",
  "Poproś o katalog"
 ],
 "en": [
  "For Hotels",
  "Hotel collection",
  "From reception lettering to bedside handles. Coordinate signs, hardware and bathroom fittings in complementary brass finishes.",
  "View catalogue",
  "Request a quote",
  "Signage",
  "Letters, room numbers and pictograms",
  "Door hardware",
  "Levers, pulls and door stops",
  "Cabinet handles",
  "For wardrobes, drawers and bedside tables",
  "Bathrooms",
  "Taps, towel rails and hooks",
  "Hotel catalogue",
  "This is a selection of our range. Ask us for the full catalogue for any product category.",
  "Skip to content",
  "Download PDF",
  "pages",
  "Explore handles",
  "Request catalogue"
 ],
 "de": [
  "Für Hotels",
  "Hotelkollektion",
  "Vom Schriftzug an der Rezeption bis zum Griff am Nachttisch. Kombinieren Sie Beschilderung, Beschläge und Badausstattung in abgestimmten Messingtönen.",
  "Katalog ansehen",
  "Angebot anfordern",
  "Beschilderung",
  "Buchstaben, Zimmernummern und Piktogramme",
  "Türbeschläge",
  "Türdrücker, Stangengriffe und Türstopper",
  "Möbelgriffe",
  "Für Schränke, Schubladen und Nachttische",
  "Bad",
  "Armaturen, Handtuchstangen und Haken",
  "Hotelkatalog",
  "Hier sehen Sie eine Auswahl. Gerne senden wir Ihnen den vollständigen Katalog für die gewünschte Produktgruppe.",
  "Zum Inhalt",
  "PDF herunterladen",
  "Seiten",
  "Möbelgriffe ansehen",
  "Katalog anfordern"
 ],
 "es": [
  "Para hoteles",
  "Colección hotelera",
  "Desde las letras de la recepción hasta los tiradores de las mesitas de noche. Combine señalización, herrajes y accesorios de baño en tonos de latón a juego.",
  "Ver catálogo",
  "Solicitar presupuesto",
  "Señalización",
  "Letras, números de habitación y pictogramas",
  "Herrajes para puertas",
  "Manillas, tiradores y topes",
  "Tiradores para muebles",
  "Para armarios, cajones y mesitas de noche",
  "Baño",
  "Grifería, toalleros y ganchos",
  "Catálogo para hoteles",
  "Esta es solo una selección. Si lo desea, le enviaremos el catálogo completo de la categoría que le interese.",
  "Ir al contenido",
  "Descargar PDF",
  "páginas",
  "Ver tiradores",
  "Solicitar catálogo"
 ],
 "fr": [
  "Pour les hôtels",
  "Collection hôtellerie",
  "Des lettres de la réception aux poignées des tables de chevet. Associez signalétique, quincaillerie et accessoires de bain dans des tons de laiton assortis.",
  "Voir le catalogue",
  "Demander un devis",
  "Signalétique",
  "Lettres, numéros de chambre et pictogrammes",
  "Quincaillerie de porte",
  "Béquilles, poignées de tirage et butées",
  "Poignées de meuble",
  "Pour armoires, tiroirs et tables de chevet",
  "Salle de bains",
  "Robinetterie, porte-serviettes et patères",
  "Catalogue hôtelier",
  "Découvrez une sélection de produits. Sur demande, nous vous enverrons le catalogue complet de la catégorie de votre choix.",
  "Aller au contenu",
  "Télécharger le PDF",
  "pages",
  "Voir les poignées",
  "Demander le catalogue"
 ],
 "it": [
  "Per hotel",
  "Collezione hotel",
  "Dalle lettere della reception alle maniglie dei comodini. Abbina segnaletica, ferramenta e accessori da bagno in tonalità di ottone coordinate.",
  "Apri il catalogo",
  "Richiedi un preventivo",
  "Segnaletica",
  "Lettere, numeri di camera e pittogrammi",
  "Ferramenta per porte",
  "Maniglie, maniglioni e fermaporta",
  "Maniglie per mobili",
  "Per armadi, cassetti e comodini",
  "Bagno",
  "Rubinetteria, portasciugamani e ganci",
  "Catalogo per hotel",
  "Questa è solo una selezione. Su richiesta inviamo il catalogo completo della categoria di tuo interesse.",
  "Vai al contenuto",
  "Scarica PDF",
  "pagine",
  "Scopri le maniglie",
  "Richiedi il catalogo"
 ]
};
for(const [lang,name] of Object.entries({pl:'Klamki',en:'Door handles',de:'Türdrücker',fr:'Poignées de porte',it:'Maniglie per porte',es:'Manillas de puerta'}))copy[lang][8]=name;
for(const [lang,pair] of Object.entries({"pl":["Akcesoria drzwiowe","Stopery, zawiasy, zamki i gałki","Pochwyty"],"en":["Door accessories","Stops, hinges, locks and knobs","Pull handles"],"de":["Türzubehör","Türstopper, Scharniere, Schlösser und Knäufe","Stoßgriffe"],"es":["Accesorios para puertas","Topes, bisagras, cerraduras y pomos","Tiradores"],"fr":["Accessoires de porte","Butées, charnières, serrures et boutons","Poignées de tirage"],"it":["Accessori per porte","Fermaporta, cerniere, serrature e pomoli","Maniglioni"]})) [copy[lang][20],copy[lang][21],copy[lang][22]]=pair;
for(const [lang,title] of Object.entries({"pl":"Numery i litery","en":"Numbers and letters","de":"Zahlen und Buchstaben","es":"Números y letras","fr":"Chiffres et lettres","it":"Numeri e lettere"})) copy[lang][6]=title;
for(const [lang,title] of Object.entries({"pl":"Piktogramy WC","en":"Restroom signs","de":"WC-Piktogramme","es":"Pictogramas para aseos","fr":"Pictogrammes WC","it":"Pittogrammi per i servizi"})) copy[lang][23]=title;
for(const [lang,pair] of Object.entries({"pl":["Armatura łazienkowa","Baterie umywalkowe, wannowe i prysznicowe"],"en":["Bathroom fittings","Basin, bath and shower mixers"],"de":["Badarmaturen","Waschtisch-, Wannen- und Duscharmaturen"],"es":["Grifería de baño","Grifos de lavabo, bañera y ducha"],"fr":["Robinetterie de salle de bains","Mitigeurs de lavabo, de baignoire et de douche"],"it":["Rubinetteria da bagno","Miscelatori per lavabo, vasca e doccia"]})) copy[lang].splice(11,2,...pair);
for(const [lang,pair] of Object.entries({"pl":["Akcesoria łazienkowe","Relingi, wieszaki i uchwyty na papier"],"en":["Bathroom accessories","Towel rails, hooks and toilet roll holders"],"de":["Badaccessoires","Handtuchhalter, Haken und Toilettenpapierhalter"],"es":["Accesorios de baño","Toalleros, perchas y portarrollos"],"fr":["Accessoires de salle de bains","Porte-serviettes, patères et porte-papier toilette"],"it":["Accessori da bagno","Portasciugamani, ganci e portarotolo"]})) [copy[lang][24],copy[lang][25]]=pair;
const use=()=>{
 const lang=document.documentElement.lang;
 const a=copy[lang]||copy.pl;
 document.querySelectorAll('[data-h]').forEach(el=>el.textContent=a[el.dataset.h]);
 document.title=a[0]+' — Niedźwieccy';
 document.querySelector('[property="og:title"]').content=document.title;
 document.querySelectorAll('meta[name="description"],meta[property="og:description"]').forEach(el=>el.content=a[2]);
 const pdf='/katalogi/Niedzwieccy_'+({pl:'Hotele',es:'Hoteles'}[lang]||'Hotels')+'_'+lang.toUpperCase()+'_v15.pdf';
 document.querySelectorAll('[data-pdf]').forEach(el=>{
 el.href=pdf+(el.dataset.pdf?'#page='+el.dataset.pdf:'');
 if(!el.hasAttribute('download')){el.target='_blank';el.rel='noopener'}
 });
 document.querySelectorAll('[data-enquiry]').forEach(el=>el.href='mailto:biuro@niedzwieccy.com?subject='+encodeURIComponent(a[1]+' — '+a[4]));
};
use();
document.querySelector('[data-language]').addEventListener('change',use);
})();
