(()=>{
const translations={
 "pl": "Armatura łazienkowa|Baterie umywalkowe, wannowe i prysznicowe|Kolekcje|Umywalka|Wanna|Prysznic|Zestawy prysznicowe|Baterie podtynkowe|Złoto|Chrom|Przejdź do treści|Zapytaj o ofertę|Zamknij|Bateria umywalkowa|Seria|Zapytaj o wykończenie mosiężne|Wylewka umywalkowa|Wszystkie serie|Szukaj po kodzie|Brak wyników|Rysunek techniczny|Akcesoria łazienkowe",
 "en": "Bathroom fittings|Basin, bath and shower mixers|Collections|Basin|Bath|Shower|Shower systems|Concealed controls|Gold|Chrome|Skip to content|Request a quote|Close|Basin mixer|Series|Enquire about a brass finish|Basin spout|All series|Search by code|No results|Technical drawing|Bathroom accessories",
 "de": "Badarmaturen|Waschtisch-, Wannen- und Duscharmaturen|Kollektionen|Waschtisch|Badewanne|Dusche|Duschsysteme|Unterputzarmaturen|Gold|Chrom|Zum Inhalt|Angebot anfordern|Schließen|Waschtischarmatur|Serie|Messingausführung anfragen|Waschtischauslauf|Alle Serien|Nach Artikelnummer suchen|Keine Treffer|Technische Zeichnung|Badaccessoires",
 "es": "Grifería de baño|Grifos de lavabo, bañera y ducha|Colecciones|Lavabo|Bañera|Ducha|Sistemas de ducha|Mandos empotrados|Oro|Cromo|Ir al contenido|Solicitar presupuesto|Cerrar|Grifo de lavabo|Serie|Consultar acabado en latón|Caño de lavabo|Todas las series|Buscar por código|Sin resultados|Plano técnico|Accesorios de baño",
 "fr": "Robinetterie de salle de bains|Mitigeurs de lavabo, de baignoire et de douche|Collections|Lavabo|Baignoire|Douche|Colonnes de douche|Commandes encastrées|Or|Chrome|Aller au contenu|Demander un devis|Fermer|Mitigeur de lavabo|Série|Demander une finition en laiton|Bec de lavabo|Toutes les séries|Rechercher par référence|Aucun résultat|Dessin technique|Accessoires de salle de bains",
 "it": "Rubinetteria da bagno|Miscelatori per lavabo, vasca e doccia|Collezioni|Lavabo|Vasca|Doccia|Sistemi doccia|Comandi da incasso|Oro|Cromo|Vai al contenuto|Richiedi un preventivo|Chiudi|Miscelatore per lavabo|Serie|Richiedi informazioni sulla finitura ottone|Bocca per lavabo|Tutte le serie|Cerca per codice|Nessun risultato|Disegno tecnico|Accessori da bagno"
};
const covers={110:5,601:7,602:10,603:13,821:16,858:19,862:22,863:25,872:28};
const pages=`0101 0301 1700 1701 2520 2540
2560 2561 3300 3500 3100 3110 1500 2600 3200 3210 2700 7600
0100 0101 0301 1700 1800 2520
2540 2560 3110 3200 2561 2600 3210 3300 2700 3100 3500 7802
7600 7700 1500 7200 2000 2100 2110 2511 2512 2513 2530 2531 2550 2551
0100 0101 0301 1700 1800 2520
2540 2561 3300 3110 3210 1500 3500 2600 2700 2100 2110
2511 2512 2530 2531 2513 7200 2550 2551
0100 0101 0301 1700 1800 2520
2540 2560 2700 3300 2561 3110 3500 7600 3210 2600 1500 7802
7700 7200 2512 2513 2000 2100 2530 2531 2110 2511 2500 2551
0100 0101 0301 1700 2520 2540
2560 2561 3300 3500 3110 3210 1500 7802 2600 2700 7600 7700
2000 2100 2530 2531 2110 2511 2550 2551 2512 2513 7200
0101 0301 1700 2520 2540 2560
2561 3110 2600 3210 2700 2802 7600 7802 3300 3500
7200 2000 2513 2100 2110 2530 2531 2511 2512 2550 2551
0101 0301 1700 2520 2540 2561
3100 3110 3300 3200 3500 7802 3210 1500 7600 7700
2802 2803 2600 2700 2000 2100 2110 2511 2512 2513 2530 2531 2550 2551 7200
0101 0301 1700 2520 2540 2561
3100 3110 3200 2800 2802 3210 1500 2600 2700
2000 2100 2530 2531 2110 2511 2550 2551 2512 2513 7200
0101 0301 1700 6100 2520 2540
2560 2561 3100 3110 3200 3210 1500 2600 2700 2802 2803 7802 7600 7700
2000 2100 2530 2531 2110 2511 2550 2551 2512 2513 7200`.split('\n');
const products=[];
for(const [i,line] of pages.entries()){
 const page=i+5;
 const family=Object.keys(covers).filter(k=>covers[k]<=page).pop();
 line.split(' ').forEach((part,index)=>{
  const type=/^(01|03|17|18|61)/.test(part)?3:/^(28|78)/.test(part)?6:/^(20|21|250|251|253|255|72)/.test(part)?7:/^(15|252|254|2560|32|33|35)/.test(part)&&!(family==='872'&&part==='2560')?4:5;
  products.push({family,part,type,page,index,code:'S'+family+'-'+part});
 });
}
const $=id=>document.getElementById(id), dialog=$('hwDialog'), search=$('findTap'), series=$('series');
const buttons=[...document.querySelectorAll('.finishes button')];
const url=subject=>'mailto:biuro@niedzwieccy.com?subject='+encodeURIComponent(subject);
const pic=(p,lazy=true)=>'<span class="frame"><img '+(lazy?'loading="lazy"':'')+' src="/assets/armatura/p'+p.page+'.jpg" alt="" style="left:-'+(p.index%4*100)+'%;top:-'+(Math.floor(p.index/4)*100)+'%"></span>';
let t,finish=0,mode=2;
function feature(){
 $('tap').src='/assets/armatura/'+(finish?'chrome':'gold')+'.jpg';
 $('tap').alt=t[13]+' 613-0102A · '+t[8+finish];
 buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===finish)));
 $('quote').href=url(t[11]+' — '+$('tap').alt);
}
buttons.forEach((b,i)=>b.onclick=()=>{finish=i;feature()});
function list(){
 const q=search.value.toUpperCase().replace(/[^A-Z0-9]/g,'');
 const grid=$('mixers'),overview=!q&&!series.value&&mode===2;
 grid.classList.toggle('collections',overview);
 $('types').querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i+2===mode)));
 if(overview){
  grid.innerHTML=Object.entries(covers).map(([k,n])=>'<button data-family="'+k+'"><img loading="lazy" src="/assets/armatura/s'+n+'.jpg" alt=""><span>'+t[14]+' '+k+'</span></button>').join('');
  grid.querySelectorAll('button').forEach(b=>b.onclick=()=>{series.value=b.dataset.family;list();$('tools').scrollIntoView();series.focus({preventScroll:true})});
  return;
 }
 const matches=products.filter(p=>(!series.value||series.value===p.family)&&(mode===2||mode===p.type)&&p.code.replace('-','').includes(q));
 const featured=q&&'6130102A'.includes(q)?'<a class="special613" href="#613-0102A"><img src="/assets/armatura/gold.jpg" alt="">613-0102A</a>':'';
 grid.innerHTML=featured+matches.map(p=>'<a href="#'+p.code+'">'+pic(p)+'<span>'+p.code+'</span></a>').join('')||'<p>'+t[19]+'</p>';
}
function detail(){
 const p=products.find(p=>'#'+p.code===location.hash);
 document.title=(p?p.code+' · ':'')+t[0]+' — Niedźwieccy';
 document.querySelector('[property="og:title"]').content=document.title;
 if(!p){if(location.hash==='#613-0102A'){finish=0;feature()}if(dialog.open)dialog.close();return}
 $('photo').innerHTML=pic(p,false);
 $('hwName').textContent=p.code;
 $('typeName').textContent=t[p.part==='6100'?16:p.type];
 $('mail').href=url(t[11]+' — '+t[0]+' '+p.code+' · '+t[9]);
 if(!dialog.open)dialog.showModal();
}
function render(){
 const lang=document.documentElement.lang;
 t=(translations[lang]||translations.pl).split('|');
 document.querySelectorAll('[data-t]').forEach(el=>el.textContent=t[el.dataset.t]);
 document.querySelectorAll('meta[name="description"],meta[property="og:description"]').forEach(m=>m.content=t[1]+' — Niedźwieccy');
 $('hwBack').textContent=SiteNavigation.copy[lang].hotels;
 $('hwClose').setAttribute('aria-label',t[12]);
 search.placeholder=t[18];search.setAttribute('aria-label',t[18]);
 $('brass').href=url(t[0]+' — '+t[15]);
 const saved=series.value;
 series.setAttribute('aria-label',t[14]);
 series.innerHTML='<option value="">'+t[17]+'</option>'+Object.keys(covers).map(k=>'<option value="'+k+'">'+t[14]+' '+k+'</option>').join('');
 series.value=saved;
 $('types').innerHTML=t.slice(2,8).map(title=>'<button>'+title+'</button>').join('');
 $('types').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{mode=2+i;search.value='';if(!i)series.value='';list()});
 feature();list();detail();
}
series.onchange=()=>{search.value='';list()};
search.oninput=()=>{mode=2;series.value='';list()};
dialog.addEventListener('close',()=>{if(!dialog.open&&location.hash==='#'+$('hwName').textContent){history.replaceState(history.state,'',location.pathname+location.search);detail()}});
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
window.addEventListener('hashchange',detail);
document.querySelector('[data-language]').addEventListener('change',render);
render();
})();