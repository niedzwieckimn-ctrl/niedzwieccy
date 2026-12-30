(()=>{
const languages={
 "pl": [
  "Oznakowanie",
  "Piktogramy WC",
  "Konturowe",
  "Pełne",
  "Toaleta damska",
  "Toaleta męska",
  "Para",
  "Zapytaj o ofertę",
  "Zamknij",
  "Numery i litery",
  "Przejdź do treści"
 ],
 "en": [
  "Signage",
  "Restroom signs",
  "Outline",
  "Solid",
  "Women’s restroom",
  "Men’s restroom",
  "Pair",
  "Request a quote",
  "Close",
  "Numbers and letters",
  "Skip to content"
 ],
 "de": [
  "Beschilderung",
  "WC-Piktogramme",
  "Kontur",
  "Vollfläche",
  "Damen-WC",
  "Herren-WC",
  "Paar",
  "Angebot anfordern",
  "Schließen",
  "Zahlen und Buchstaben",
  "Zum Inhalt"
 ],
 "es": [
  "Señalización",
  "Pictogramas para aseos",
  "De contorno",
  "Sólidos",
  "Aseo de mujeres",
  "Aseo de hombres",
  "Pareja",
  "Solicitar presupuesto",
  "Cerrar",
  "Números y letras",
  "Ir al contenido"
 ],
 "fr": [
  "Signalétique",
  "Pictogrammes WC",
  "Contour",
  "Plein",
  "Toilettes femmes",
  "Toilettes hommes",
  "Duo",
  "Demander un devis",
  "Fermer",
  "Chiffres et lettres",
  "Aller au contenu"
 ],
 "it": [
  "Segnaletica",
  "Pittogrammi per i servizi",
  "A contorno",
  "Pieni",
  "Bagno donne",
  "Bagno uomini",
  "Coppia",
  "Richiedi un preventivo",
  "Chiudi",
  "Numeri e lettere",
  "Vai al contenuto"
 ]
};
const models={
 konturowe:['konturowe','kontur-d','kontur-m',2],
 pelne:['pelne','pelne-d','pelne-m',3]
};
const $=id=>document.getElementById(id);
const dialog=$('hwDialog');
let active='',choice=0;
function render(){
 const lang=document.documentElement.lang,t=languages[lang]||languages.pl;
 const key=location.hash.slice(1);
 const model=Object.hasOwn(models,key)?models[key]:null;
 document.querySelectorAll('[data-wc]').forEach(el=>el.textContent=t[el.dataset.wc]);
 $('hwBack').textContent=SiteNavigation.copy[lang].hotels;
 $('hwClose').setAttribute('aria-label',t[8]);
 $('hwNav').setAttribute('aria-label',t[0]);
 document.title=(model?t[model[3]]+' · ':'')+t[1]+' — Niedźwieccy';
 document.querySelector('[property="og:title"]').content=document.title;
 document.querySelectorAll('meta[name="description"],meta[property="og:description"]').forEach(el=>el.content=t[1]+' — '+t[2]+', '+t[3]+'. '+t[4]+', '+t[5]+'.');
 if(!model){active='';if(dialog.open)dialog.close();return}
 if(active!==key){active=key;choice=0}
 $('hwName').textContent=t[model[3]];
 function select(i){
  choice=i;
  const desc=[6,4,5];
  const title=[t[1],t[model[3]],t[desc[i]]].join(' · ');
  const path='/assets/wc/'+model[i]+'.jpg';
  $('wcPhoto').src=path;
  $('wcPhoto').alt=title;
  $('wcZoom').href=path;
  $('wcZoom').classList.toggle('pair',i===0);
  $('wcMail').href='mailto:biuro@niedzwieccy.com?subject='+encodeURIComponent(t[7]+' — '+title);
  document.querySelectorAll('#wcChoices button').forEach((button,j)=>{
   button.setAttribute('aria-pressed',String(i===j));
   button.onclick=()=>select(j);
  });
 }
 select(choice);
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;
}
dialog.addEventListener('close',()=>{if(!dialog.open&&location.hash==='#'+active){history.replaceState(history.state,'',location.pathname+location.search);render()}});
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
window.addEventListener('hashchange',render);
document.querySelector('[data-language]').addEventListener('change',render);
render();
})();