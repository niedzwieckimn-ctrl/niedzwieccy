(()=>{
const labels={
 "pl": "Uchwyty meblowe|Uchwyty i gałki do szaf, szuflad i stolików nocnych|Zdjęcia|Karty techniczne|Karta techniczna|Wszystkie kolekcje|Wykończenie|Zapytaj o ofertę|Zamknij|Brak wyników|Przejdź do treści|Uchwyty do hoteli|Rozstaw otworów|Zdjęcie",
 "en": "Cabinet handles|Handles and knobs for wardrobes, drawers and bedside tables|Photos|Technical sheets|Technical sheet|All collections|Finish|Request a quote|Close|No results|Skip to content|Hotel cabinet handles|Hole spacing|Photo",
 "de": "Möbelgriffe|Griffe und Knöpfe für Schränke, Schubladen und Nachttische|Fotos|Datenblätter|Datenblatt|Alle Kollektionen|Oberfläche|Angebot anfordern|Schließen|Keine Treffer|Zum Inhalt|Möbelgriffe für Hotels|Bohrlochabstand|Foto",
 "es": "Tiradores para muebles|Tiradores y pomos para armarios, cajones y mesitas de noche|Fotos|Fichas técnicas|Ficha técnica|Todas las colecciones|Acabado|Solicitar presupuesto|Cerrar|Sin resultados|Ir al contenido|Tiradores para hoteles|Distancia entre centros|Foto",
 "fr": "Poignées de meuble|Poignées et boutons pour armoires, tiroirs et tables de chevet|Photos|Fiches techniques|Fiche technique|Toutes les collections|Finition|Demander un devis|Fermer|Aucun résultat|Aller au contenu|Poignées de meuble pour hôtels|Entraxe|Photo",
 "it": "Maniglie per mobili|Maniglie e pomoli per armadi, cassetti e comodini|Foto|Schede tecniche|Scheda tecnica|Tutte le collezioni|Finitura|Richiedi un preventivo|Chiudi|Nessun risultato|Vai al contenuto|Maniglie per hotel|Interasse|Foto"
};
const records=[
["cerne","Cerne","CH011","cerne",[["BB",["cerne-bb-1.jpg","cerne-bb-2.jpg","cerne-bb-3.jpg"]],["AB",["cerne-ab-1.jpg","cerne-ab-2.jpg"]]],"96,128,160,192,224,416"],
["winsor","Winsor","CH010","winsor",[["BB",["winsor-bb-1.jpg","winsor-bb-2.jpg","winsor-bb-3.jpg"]],["AB",["winsor-ab-1.jpg","winsor-ab-2.jpg"]],["BN",["winsor-bn-1.jpg","winsor-bn-2.jpg"]]],"96,128,160,192,224,320"],
["carl","Carl","CH042","carl",[["",["carl-1.avif","carl-2.avif","carl-3.avif"]]],"64,96,128,160,192,224,256,320"],
["andre","Andre","CH101","andre",[["MB",["andre-mb-1.jpg","andre-mb-2.jpg","andre-mb-3.jpg"]],["AB",["andre-ab-1.jpg","andre-ab-2.jpg"]]],"96,128,160,192,256,320"],
["lukas","Lukas","CH081","lukas",[["BB",["lukas-bb-1.jpg","lukas-bb-2.jpg","lukas-bb-3.jpg"]],["AB",["lukas-ab-1.jpg","lukas-ab-2.jpg"]],["BN",["lukas-bn-1.jpg","lukas-bn-2.jpg"]]],"96,128,160,192,224,320"],
["eric","Eric","CH037","eric",[["BB",["eric-bb-1.jpg","eric-bb-2.jpg","eric-bb-3.jpg"]],["AB",["eric-ab-1.jpg","eric-ab-2.jpg"]]],"96,128,160,192"],
["tom","Tom","CH030","tom",[["",["tom-1.jpg","tom-2.jpg","tom-3.jpg"]]],"96,128"],
["lacock","Lacock","CH013",null,[["",["lacock-1.jpg","lacock-2.jpg"]]],null],
["lacock-mlotek","Lacock Młotek","CH013 · CH014 · CH018","lacock-mlotek",[["",["lacock-mlotek-1.jpg","lacock-mlotek-2.jpg"]]],null],
["frink","Frink","CH015","frink-lynd-semicircle",[["",["frink-1.jpg","frink-2.jpg"]]],null],
["dover","Dover","CH016","dover",[["",["dover-1.jpg","dover-2.jpg"]]],null],
["semicircle","Semicircle","CH018","frink-lynd-semicircle",[["",["semicircle-1.jpg","semicircle-2.jpg"]]],null],
["lynd","Lynd","CH020 · CH021 · CH022","frink-lynd-semicircle",[["",["lynd-1.jpg","lynd-2.jpg"]]],null],
["ryan","Ryan","CH031","ryan",[["",["ryan-1.jpg","ryan-2.jpg"]]],null],
["leo","Leo","CH032","leo",[["",["leo-1.jpg","leo-2.jpg"]]],null],
["luke","Luke","CH033","luke",[["",["luke-1.jpg","luke-2.jpg"]]],null],
["avery","Avery","CH034","avery",[["",["avery-1.jpg","avery-2.jpg"]]],null],
["noah","Noah Diamond","CH035","noah",[["",["noah-1.jpg","noah-2.jpg"]]],null],
["sam","Sam","CH036","sam",[["",["sam-1.jpg","sam-2.jpg"]]],null],
["duncan","Duncan","CH050","duncan",[["",["duncan-1.jpg","duncan-2.jpg"]]],null],
["aosta","Aosta","CH052","aosta",[["",["aosta-1.jpg","aosta-2.jpg"]]],null],
["elle","Elle","CH057 · CH058","elle",[["",["elle-1.jpg","elle-2.jpg"]]],null],
["adela","Adela","CH068–73","adela",[["",["adela-1.jpg","adela-2.jpg"]]],null],
["gustav","Gustav","CH078","gustav",[["",["gustav-1.jpg","gustav-2.jpg"]]],null],
["hugo","Hugo","CH080","hugo",[["",["hugo-1.jpg","hugo-2.jpg"]]],null],
["david","David","CH087","david",[["",["david-1.jpg","david-2.jpg"]]],null],
["vincent","Vincent","CH099","vincent",[["",["vincent-1.jpg","vincent-2.jpg"]]],null],
["brink","Brink","CH100","brink",[["",["brink-1.jpg","brink-2.jpg"]]],null],
["victor","Victor","CH102","victor",[["",["victor-1.jpg","victor-2.jpg"]]],null],
["elise","Elise","CH120",null,[["",["elise-1.jpg","elise-2.jpg"]]],null]
];
const $=id=>document.getElementById(id);
const hotel=!!$('ugHotel'),gallery=$('ugPhotos'),modal=$('ugDialog');
const input=document.querySelector('[data-catalog-search]');
const modeButtons=document.querySelectorAll('#ugModes button');
const path='/assets/uchwyty-meblowe/';
const models=hotel?records.filter(m=>m[5]):records;
const sheets=['winsor','cerne','carl','andre','lukas','elise','lacock'];
let t,lang;
function mode(photos){
 if(!hotel)document.querySelector('.catalog-browser').classList.toggle('ug-photos',photos);
 gallery.hidden=!photos;
 modeButtons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===0?photos:!photos)));
}
function list(){
 const q=hotel?'':normalize(input.value.trim());
 const items=models.filter(([id,name,code,ref,variants,spacing])=>{
  if(!q||normalize(name+' '+code).includes(q))return true;
  if(id==='lacock'&&/^(64|96|128|160|192|224|256|320|416|512|672|850)(\s*mm)?$/.test(q))return true;
  if(!ref)return false;
  const product=products.find(p=>p.id===ref);
  if(!product)return false;
  if(ref==='frink-lynd-semicircle'){
   const v=catalogVariants[ref].find(([words])=>words.startsWith(id+' '));
   return v&&q.replace(/(\d)\s*mm/g,'$1').split(/\s+/).every(term=>v[0].includes(term)||v[1].includes(+term));
  }
  return matchesCatalog(product,q);
 });
 gallery.innerHTML=items.map(([id,name,code,ref,variants],i)=>'<a href="#foto/'+id+'"><figure><img '+(i<3?'':'loading="lazy"')+' decoding="async" src="'+path+variants[0][1][0]+'" alt=""></figure><h3>'+name+'</h3><small>'+code+'</small></a>').join('')||'<p>'+t[9]+'</p>';
}
function detail(){
 const [prefix,key,finish]=location.hash.split('/');
 const row=prefix==='#foto'&&models.find(m=>m[0]===key);
 if(!row){if(modal.open)modal.close();return}
 const [id,name,code,ref,variants,spacing]=row;
 const [color,files]=variants.find(v=>v[0]===finish)||variants[0];
 const caption=[name,code,color].filter(Boolean).join(' · ');
 $('ugTitle').textContent=name;
 $('ugCode').textContent=code;
 $('ugSpacing').hidden=!spacing;
 $('ugSpacing').textContent=spacing?t[12]+' · '+spacing.split(',').join(', ')+' mm':'';
 $('ugAsk').href='mailto:biuro@niedzwieccy.com?subject='+encodeURIComponent(t[7]+' — '+caption);
 const tech=$('ugTech');
 tech.hidden=!ref&&!sheets.includes(id);
 tech.href=sheets.includes(id)?path+id+'-dim.'+(id==='carl'?'avif':'png'):'/katalog?lang='+lang+'#'+ref;
 const finishes=$('ugFinishes');
 finishes.setAttribute('aria-label',t[6]);
 finishes.innerHTML=variants.length>1?variants.map(([c])=>'<button aria-pressed="'+(color===c)+'">'+c+'</button>').join(''):'';
 finishes.querySelectorAll('button').forEach((btn,i)=>btn.onclick=()=>{
  history.replaceState(history.state,'','#foto/'+id+'/'+variants[i][0]);
  detail();finishes.querySelectorAll('button')[i].focus({preventScroll:true});
 });
 const thumbs=$('ugThumbs');
 thumbs.innerHTML=files.map((f,i)=>'<button><img src="'+path+f+'" alt="'+t[13]+' '+(i+1)+'"></button>').join('');
 const buttons=thumbs.querySelectorAll('button');
 function select(i){
  const link=$('ugZoom'),image=link.querySelector('img');
  link.href=path+files[i];image.src=link.href;image.alt=caption;
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
 }
 buttons.forEach((b,i)=>b.onclick=()=>select(i));
 select(0);
 if(!modal.open){modal.showModal();modal.scrollTop=0}
}
function render(){
 lang=document.documentElement.lang;
 t=(labels[lang]||labels.pl).split('|');
 document.querySelectorAll('[data-u]').forEach(n=>n.textContent=t[n.dataset.u]);
 $('ug').setAttribute('aria-label',t[0]);
 $('ugClose').setAttribute('aria-label',t[8]);
 $('ugOther').href=(hotel?'/katalog':'/uchwyty-meblowe')+'?lang='+lang;
 if(hotel){
  $('hwBack').textContent=SiteNavigation.copy[lang].hotels;
  document.title=t[0]+' — Niedźwieccy';
  document.querySelector('[property="og:title"]').content=document.title;
  document.querySelectorAll('meta[name="description"],meta[property="og:description"]').forEach(m=>m.content=t[1]+' — Niedźwieccy');
 }
 list();detail();
}
modal.onclick=e=>{if(e.target===modal)modal.close()};
modal.addEventListener('close',()=>{if(!modal.open&&location.hash.startsWith('#foto/'))history.replaceState(history.state,'',location.pathname+location.search)});
window.addEventListener('hashchange',detail);
document.querySelector('[data-language]').addEventListener('change',render);
if(input)input.addEventListener('input',list);
modeButtons.forEach((btn,i)=>btn.onclick=()=>mode(i===0));
mode(true);render();
})();