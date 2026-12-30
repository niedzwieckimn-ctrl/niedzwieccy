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
["cerne","Cerne","CH011","cerne",[["BB",["cerne-bb-1.jpg","cerne-bb-2.jpg","cerne-bb-3.jpg"]],["AB",["cerne-ab-1.jpg","cerne-ab-2.jpg"]],["BLB",["variants/cerne-blb-1.jpg"]],["BLK",["variants/cerne-blk-1.jpg"]]],"96,128,160,192,224,416"],
["winsor","Winsor","CH010","winsor",[["BB",["winsor-bb-1.jpg","winsor-bb-2.jpg","winsor-bb-3.jpg"]],["AB",["winsor-ab-1.jpg","winsor-ab-2.jpg"]],["BN",["winsor-bn-1.jpg","winsor-bn-2.jpg"]],["BLK",["variants/winsor-blk-1.jpg"]]],"96,128,160,192,224,320"],
["carl","Carl","CH042","carl",[["BB",["carl-1.avif","carl-2.avif","carl-3.avif"]]],"64,96,128,160,192,224,256,320"],
["andre","Andre","CH101","andre",[["MB",["andre-mb-1.jpg","andre-mb-2.jpg","andre-mb-3.jpg"]],["AB",["andre-ab-1.jpg","andre-ab-2.jpg"]],["BLK",["variants/andre-blk-1.jpg"]]],"96,128,160,192,256,320"],
["lukas","Lukas","CH081","lukas",[["BB",["lukas-bb-1.jpg","lukas-bb-2.jpg","lukas-bb-3.jpg"]],["AB",["lukas-ab-1.jpg","lukas-ab-2.jpg"]],["BN",["lukas-bn-1.jpg","lukas-bn-2.jpg"]]],"96,128,160,192,224,320"],
["eric","Eric","CH037","eric",[["BB",["eric-bb-1.jpg","eric-bb-2.jpg","eric-bb-3.jpg"]],["AB",["eric-ab-1.jpg","eric-ab-2.jpg"]]],"96,128,160,192"],
["tom","Tom","CH030","tom",[["BB",["tom-1.jpg","tom-2.jpg","tom-3.jpg"]]],"96,128"],
["lacock","Lacock","CH013",null,[["gold",["lacock-1.jpg","lacock-2.jpg"]]],null],
["lacock-mlotek","Lacock Młotek","CH013 · CH014 · CH018","lacock-mlotek",[["PG",["lacock-mlotek-1.jpg","lacock-mlotek-2.jpg"]]],null],
["frink","Frink","CH015","frink-lynd-semicircle",[["BB",["frink-1.jpg","frink-2.jpg"]],["AB",["variants/frink-ab-1.jpg"]],["BLK",["variants/frink-blk-1.jpg"]],["WH",["variants/frink-wh-1.jpg"]]],null],
["dover","Dover","CH016","dover",[["BB",["dover-1.jpg","dover-2.jpg"]],["AB",["variants/dover-ab-1.jpg"]],["BLB",["variants/dover-blb-1.jpg"]],["BN",["variants/dover-bn-1.jpg"]]],null],
["semicircle","Semicircle","CH018","frink-lynd-semicircle",[["MB",["semicircle-1.jpg","semicircle-2.jpg"]]],null],
["lynd","Lynd","CH020 · CH021 · CH022","frink-lynd-semicircle",[["BB",["lynd-1.jpg","lynd-2.jpg"]]],null],
["ryan","Ryan","CH031","ryan",[["BB",["ryan-1.jpg","ryan-2.jpg"]],["AB",["variants/ryan-ab-1.jpg"]],["BN",["variants/ryan-bn-1.jpg"]]],null],
["leo","Leo","CH032","leo",[["BB",["leo-1.jpg","leo-2.jpg"]],["AB",["variants/leo-ab-1.jpg"]]],null],
["luke","Luke","CH033","luke",[["BB",["luke-1.jpg","luke-2.jpg"]]],null],
["avery","Avery","CH034","avery",[["BB",["avery-1.jpg","avery-2.jpg"]]],null],
["noah","Noah Diamond","CH035","noah",[["BB",["noah-1.jpg","noah-2.jpg"]],["AB",["variants/noah-ab-1.jpg"]]],null],
["sam","Sam","CH036","sam",[["BB",["sam-1.jpg","sam-2.jpg"]],["AB",["variants/sam-ab-1.jpg"]],["BLK",["variants/sam-blk-1.jpg"]],["BN",["variants/sam-bn-1.jpg"]]],null],
["duncan","Duncan","CH050","duncan",[["BB",["duncan-1.jpg","duncan-2.jpg"]],["AB",["variants/duncan-ab-1.jpg"]],["BLK",["variants/duncan-blk-1.jpg"]]],null],
["aosta","Aosta","CH052","aosta",[["MB",["aosta-1.jpg","aosta-2.jpg"]],["AB",["variants/aosta-ab-1.jpg"]],["BLK",["variants/aosta-blk-1.jpg"]]],null],
["elle","Elle","CH057 · CH058","elle",[["MB",["elle-1.jpg","elle-2.jpg"]],["AB",["variants/elle-ab-1.jpg","variants/elle-ab-2.jpg"]],["BLK",["variants/elle-blk-1.jpg","variants/elle-blk-2.jpg"]],["WH",["variants/elle-wh-1.jpg","variants/elle-wh-2.jpg"]]],null],
["adela","Adela","CH068–73","adela",[["white",["variants/adela-white-1.jpg","variants/adela-white-2.jpg"]],["multi",["variants/adela-multi-1.jpg","variants/adela-multi-2.jpg"]],["pearl",["variants/adela-pearl-1.jpg","variants/adela-pearl-2.jpg"]],["pink",["variants/adela-pink-1.jpg","variants/adela-pink-2.jpg"]]],null],
["gustav","Gustav","CH078","gustav",[["BB",["gustav-1.jpg","gustav-2.jpg"]]],null],
["hugo","Hugo","CH080","hugo",[["BB",["hugo-1.jpg","hugo-2.jpg"]]],null],
["david","David","CH087","david",[["BB",["david-1.jpg","david-2.jpg"]],["AB",["variants/david-ab-1.jpg"]],["BLK",["variants/david-blk-1.jpg"]],["BN",["variants/david-bn-1.jpg"]]],null],
["vincent","Vincent","CH099","vincent",[["MB",["vincent-1.jpg","vincent-2.jpg"]],["AB",["variants/vincent-ab-1.jpg"]],["BLK",["variants/vincent-blk-1.jpg"]],["WH",["variants/vincent-wh-1.jpg"]]],null],
["brink","Brink","CH100","brink",[["BB",["brink-1.jpg","brink-2.jpg"]],["AB",["variants/brink-ab-1.jpg"]],["BLK",["variants/brink-blk-1.jpg"]]],null],
["victor","Victor","CH102","victor",[["MB",["victor-1.jpg","victor-2.jpg"]],["AB",["variants/victor-ab-1.jpg"]]],null],
["elise","Elise","CH120",null,[["MB",["variants/elise-mb-1.jpg"]],["AB",["variants/elise-ab-1.jpg"]],["BLK",["variants/elise-blk-1.jpg"]],["BN",["variants/elise-bn-1.jpg"]],["COP",["variants/elise-cop-1.jpg"]]],null]
];
const $=id=>document.getElementById(id);
const hotel=!!$('ugHotel'),gallery=$('ugPhotos'),modal=$('ugDialog');
const input=document.querySelector('[data-catalog-search]');
const modeButtons=document.querySelectorAll('#ugModes button');
const path='/assets/uchwyty-meblowe/';
const models=hotel?records.filter(m=>m[5]).map(m=>{m[4]=m[4].filter(([c])=>!['BLK','BLB'].includes(c));return m}):records;
const terms={
 "pl": "Mosiądz szczotkowany|Mosiądz antyczny|Nikiel szczotkowany|Mosiądz matowy|Czarny|Biały|Czarny z mosiądzem|Złoto polerowane|Miedź|Biały|Wielobarwny|Perłowy|Różowy|Wybierz rozstaw|Poprzedni model|Następny model|Zobacz wymiary",
 "en": "Brushed brass|Antique brass|Brushed nickel|Matt brass|Black|White|Black and brass|Polished gold|Copper|White|Multicolour|Pearl|Pink|Select spacing|Previous model|Next model|View dimensions",
 "de": "Messing gebürstet|Antikmessing|Nickel gebürstet|Messing matt|Schwarz|Weiß|Schwarz mit Messing|Gold poliert|Kupfer|Weiß|Mehrfarbig|Perlmutt|Rosa|Bohrlochabstand wählen|Vorheriges Modell|Nächstes Modell|Maße ansehen",
 "es": "Latón cepillado|Latón antiguo|Níquel cepillado|Latón mate|Negro|Blanco|Negro y latón|Oro pulido|Cobre|Blanco|Multicolor|Nacarado|Rosa|Elegir distancia|Modelo anterior|Modelo siguiente|Ver medidas",
 "fr": "Laiton brossé|Laiton antique|Nickel brossé|Laiton mat|Noir|Blanc|Noir et laiton|Or poli|Cuivre|Blanc|Multicolore|Nacré|Rose|Choisir l’entraxe|Modèle précédent|Modèle suivant|Voir les dimensions",
 "it": "Ottone spazzolato|Ottone antico|Nichel spazzolato|Ottone opaco|Nero|Bianco|Nero e ottone|Oro lucido|Rame|Bianco|Multicolore|Perlato|Rosa|Scegli interasse|Modello precedente|Modello successivo|Vedi dimensioni"
};
const swatches={BB:'#c89b48',AB:'#87613c',BN:'#bbb9b3',MB:'#dbb86a',BLK:'#222',WH:'#fafafa',BLB:'linear-gradient(90deg,#202020 55%,#c49a52 55%)',PG:'#f6ca52',COP:'#c47854',white:'#f7f4ed',multi:'conic-gradient(#4e677e,#ab6049,#44695b,#4e677e)',pearl:'#e4ddc9',pink:'#e9baba',gold:'#d5ad62'};
const pageNumbers={"winsor":"05","noah":"06","avery":"07","sam":"09","gustav":"10","lacock-mlotek":"11","cerne":"12","david":"13","duncan":"14","dover":"15","eric":"16","hugo":"17","vincent":"18","carl":"19","lukas":"20","andre":"21","victor":"22","ryan":"23","luke":"24","aosta":"25","elle":"26","leo":"27","brink":"28","frink-lynd-semicircle":"29","tom":"30","adela":"31"};
let words;
function finishName(c){
 if(c==='gold')return {pl:'Złoty',en:'Gold',fr:'Doré',es:'Dorado',de:'Gold',it:'Oro'}[lang];
 return words[Object.keys(swatches).indexOf(c)];
}
function sizeList(row){
 if(row[5])return row[5].split(',');
 if(row[0]==='lacock')return [64,96,128,160,192,224,256,320,416,512,672,850];
 if(row[0]==='elise')return [];
 const entries=catalogVariants[row[3]]||[];
 const entry=entries.length>1&&row[3]==='frink-lynd-semicircle'?entries.find(([text])=>text.startsWith(row[0]+' ')):entries[0];
 return entry?entry[1]:[];
}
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
  if(variants.some(([c])=>q===normalize(c)||q===normalize(finishName(c))))return true;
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
 gallery.innerHTML=items.map(([id,name,code,ref,variants],i)=>{const [key,shots]=(!hotel&&q&&variants.find(([c])=>normalize(c)===q||normalize(finishName(c))===q))||variants[0];return '<a href="#foto/'+id+(q?'/'+key:'')+'"><figure><img '+(i<3?'':'loading="lazy"')+' decoding="async" src="'+path+shots[0]+'" alt=""></figure><h3>'+name+'</h3><small>'+code+'</small></a>'}).join('')||'<p>'+t[9]+'</p>';
}
let active='',chosen='',sheetOpen=false;
function detail(){
 const [prefix,key,finish]=location.hash.split('/');
 const legacy=!hotel&&(document.body.dataset.model||location.hash.slice(1));
 const row=prefix==='#foto'?models.find(m=>m[0]===key):models.find(m=>legacy&&m[3]===legacy);
 if(!row){if(modal.open)modal.close();return}
 const [id,name,code,ref,variants]=row;
 if(active!==id){chosen='';active=id}
 const [color,files]=variants.find(v=>v[0]===finish)||variants[0];
 const display=finishName(color)+(color===color.toUpperCase()?' ('+color+')':'');
 const caption=[name,code,display].join(' · ');
 $('ugTitle').textContent=name;
 let group=$('ugGroup');
 if(!group){
  group=document.createElement('div');group.id='ugGroup';
  $('ugTitle').after(group);
 }
 group.replaceChildren();
 if(ref==='frink-lynd-semicircle'){
  for(const item of models.filter(m=>m[3]===ref)){
   const btn=document.createElement('button');
   btn.textContent=item[1];btn.type='button';
   btn.setAttribute('aria-pressed',String(item[0]===id));
   btn.onclick=()=>{history.replaceState(history.state,'','#foto/'+item[0]);sheetOpen=false;detail()};
   group.append(btn);
  }
 }
 $('ugCode').textContent=code;
 const sizes=sizeList(row);
 const spacing=$('ugSpacing');
 spacing.hidden=!sizes.length;
 spacing.innerHTML=sizes.length?'<label>'+t[12]+'<select><option value="">'+words[13]+'</option>'+sizes.map(s=>'<option value="'+s+'">'+s+' mm</option>').join('')+'</select></label>':'';
 function enquiry(){
  $('ugAsk').href='mailto:biuro@niedzwieccy.com?subject='+encodeURIComponent(t[7]+' — '+caption+(chosen?' · '+t[12]+' '+chosen+' mm':''));
 }
 if(sizes.length){
  const select=spacing.querySelector('select');
  select.value=chosen;
  select.onchange=()=>{chosen=select.value;enquiry()};
 }
 enquiry();
 const tech=$('ugTech');
 const sheet=sheets.includes(id)?path+id+'-dim.'+(id==='carl'?'avif':'png'):'/assets/catalog/catalog-'+pageNumbers[ref]+'.webp';
 const finishes=$('ugFinishes');
 finishes.setAttribute('aria-label',t[6]);
 finishes.innerHTML='<div class="ug-caption">'+t[6]+'</div>'+variants.map(([c])=>{
  const label=finishName(c)+(c===c.toUpperCase()?' ('+c+')':'');
  return '<button type="button" aria-pressed="'+(color===c)+'" aria-label="'+label+'" title="'+label+'"><i style="background:'+swatches[c]+'"></i>'+(c===c.toUpperCase()?c:finishName(c))+'</button>';
 }).join('')+'<div class="ug-current">'+display+'</div>';
 finishes.querySelectorAll('button').forEach((btn,i)=>btn.onclick=()=>{
  sheetOpen=false;
  history.replaceState(history.state,'','#foto/'+id+'/'+variants[i][0]);
  detail();finishes.querySelectorAll('button')[i].focus({preventScroll:true});
 });
 const thumbs=$('ugThumbs');
 thumbs.innerHTML=files.length>1?files.map((f,i)=>'<button><img src="'+path+f+'" alt="'+t[13]+' '+(i+1)+'"></button>').join(''):'';
 const buttons=thumbs.querySelectorAll('button');
 let selected=0;
 function select(i){
  const link=$('ugZoom'),image=link.querySelector('img');
  sheetOpen=i===-1;
  if(!sheetOpen)selected=i;
  link.href=sheetOpen?sheet:path+files[i];
  image.alt=sheetOpen?t[4]+' · '+name:caption;
  image.src=link.href;
  tech.textContent=sheetOpen?t[2]:t[4];
  tech.setAttribute('aria-pressed',String(sheetOpen));
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
 }
 tech.onclick=()=>select(sheetOpen?selected:-1);
 buttons.forEach((b,i)=>b.onclick=()=>select(i));
 select(sheetOpen?-1:0);
 if(!modal.open){modal.showModal();modal.scrollTop=0}
}
function move(step){
 const i=models.findIndex(m=>m[0]===active);
 const next=models[(i+step+models.length)%models.length];
 history.replaceState(history.state,'','#foto/'+next[0]);
 detail();modal.scrollTop=0;
}
$('ugPrev').onclick=()=>move(-1);
$('ugNext').onclick=()=>move(1);
function route(){
 sheetOpen=!hotel&&!location.hash.startsWith('#foto/')&&!document.body.dataset.model;
 detail();
}
function render(){
 lang=document.documentElement.lang;
 t=(labels[lang]||labels.pl).split('|');
 words=(terms[lang]||terms.pl).split('|');
 $('ugPrev').setAttribute('aria-label',words[14]);
 $('ugNext').setAttribute('aria-label',words[15]);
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
modal.addEventListener('close',()=>{
 if(modal.open)return;
 if(!hotel&&document.body.dataset.model)leaveModelPage();
 if(location.hash.startsWith('#foto/')||models.some(r=>r[3]&&location.hash==='#'+r[3]))history.replaceState(history.state,'',location.pathname+location.search);
 active='';chosen='';sheetOpen=false;
});
window.addEventListener('hashchange',route);
document.querySelector('[data-language]').addEventListener('change',render);
if(input)input.addEventListener('input',list);
modeButtons.forEach((btn,i)=>btn.onclick=()=>mode(i===0));
if(!hotel){
 window.openCollectionSheet=ref=>{
  const model=models.find(r=>r[3]===ref);
  if(!model)return false;
  history.replaceState(history.state,'','#foto/'+model[0]);
  sheetOpen=true;detail();return true;
 };
}
sheetOpen=!hotel&&!document.body.dataset.model&&models.some(r=>r[3]&&location.hash==='#'+r[3]);
mode(true);render();
})();