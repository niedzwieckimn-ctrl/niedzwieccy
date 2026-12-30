(()=>{
const copy={
pl:'Okucia drzwiowe|Klamki|Gałki|Drzwi przesuwne|Zamki|Stopery|Zawiasy|Pochwyty|Wykończenie|Wymiary i warianty|Zapytaj o ofertę|Zamknij|Kody produktów|Rozeta|Ameryka Północna',
en:'Door hardware|Door handles|Knobs|Sliding doors|Locks|Door stops|Hinges|Pull handles|Finish|Dimensions and options|Request a quote|Close|Product codes|Rose|North America',
de:'Türbeschläge|Türdrücker|Türknäufe|Schiebetüren|Schlösser|Türstopper|Scharniere|Stoßgriffe|Oberfläche|Maße und Varianten|Angebot anfordern|Schließen|Artikelnummern|Rosette|Nordamerika',
es:'Herrajes para puertas|Manillas|Pomos|Puertas correderas|Cerraduras|Topes|Bisagras|Tiradores|Acabado|Medidas y variantes|Solicitar presupuesto|Cerrar|Referencias|Roseta|Norteamérica',
fr:'Quincaillerie de porte|Poignées de porte|Boutons|Portes coulissantes|Serrures|Butées|Charnières|Poignées de tirage|Finition|Dimensions et variantes|Demander un devis|Fermer|Références|Rosace|Amérique du Nord',
it:'Ferramenta per porte|Maniglie|Pomoli|Porte scorrevoli|Serrature|Fermaporta|Cerniere|Maniglioni|Finitura|Dimensioni e varianti|Richiedi un preventivo|Chiudi|Codici prodotto|Rosetta|Nord America'
};
const $=id=>document.getElementById(id),img=h=>'/assets/okucia/'+h+'.jpg',dialog=$('hwDialog');
const cats=['klamki','galki','przesuwne','zamki','stopery','zawiasy','pochwyty'];
const title=m=>m.id+(m.codes.some(x=>x.startsWith('A65'))?' · '+m.id.replace('A52','A65'):'');
const url=(cat,m)=>'#'+cats[cat-5]+(m?'/'+encodeURIComponent(m.id):'');
let current=0,t;
function show(m){
 const name=title(m),has=m.variants.length;
 $('hwContent').innerHTML='<div class="hw-photo"><img src="'+img(m.cover)+'" alt="'+name+'"></div><div class="hw-info"><p class="hw-k">'+t[m.cat-4]+'</p><h2 id="hwName">'+name+'</h2>'+
 (has?'<label for="hwFinish">'+t[8]+'</label><select id="hwFinish">'+m.variants.map(([v])=>'<option>'+v+'</option>').join('')+'</select><img id="hwSample" alt="">':'')+
 '<div id="hwCodes"></div><a id="hwMail" class="button button-primary">'+t[10]+'</a><h3>'+t[9]+'</h3>'+
 m.drawings.map((h,i)=>{const a=has?t[13]+' '+(i?'65 mm · '+t[14]:'52 mm'):'';return '<p>'+a+'</p><a target="_blank" rel="noopener" href="'+img(h)+'"><img loading="lazy" src="'+img(h)+'" alt="'+name+' '+t[9]+' '+a+'"></a>'}).join('')+'</div>';
 function select(){
 const v=has?$('hwFinish').value:'';
 if(has){$('hwSample').src=img(m.variants.find(x=>x[0]===v)[1]);$('hwSample').alt=name+' '+v}
 const matches=m.codes.filter(x=>!has||x.replace(/^[ABC](52|65)H?-\d+-(?:(?:PA|PR|Key|\d*BK)-)?/,'')===v);
 $('hwCodes').innerHTML=matches.length?'<h3>'+t[12]+'</h3><ul>'+matches.map(x=>'<li>'+x+'</li>').join('')+'</ul>':'';
 $('hwMail').href='mailto:biuro@niedzwieccy.com?subject='+encodeURIComponent(t[10]+' — '+name+' '+v);
 }
 if(has)$('hwFinish').onchange=select;
 select();if(!dialog.open)dialog.showModal();dialog.scrollTop=0;
}
function render(){
 const lang=document.documentElement.lang;
 t=(copy[lang]||copy.pl).split('|');
 const [group,id]=location.hash.slice(1).split('/');
 const cat=Math.max(0,cats.indexOf(group))+5;
 const list=hardwareModels.filter(m=>m.cat===cat);
 const model=list.find(m=>encodeURIComponent(m.id)===id);
 $('hwBack').textContent=SiteNavigation.copy[lang].hotels;
 $('hwTitle').textContent=t[cat-4];$('hwLabel').textContent=t[0];$('hwAsk').textContent=t[10];$('hwClose').ariaLabel=t[11];
 document.title=(model?title(model)+' · ':'')+t[cat-4]+' · '+t[0]+' — Niedźwieccy';
 document.querySelector('[property="og:title"]').content=document.title;
 document.querySelectorAll('meta[name="description"],meta[property="og:description"]').forEach(el=>el.content=t[0]+' Niedźwieccy. '+t.slice(1,8).join(', ')+'. '+t[9]+'.');
 $('hwNav').ariaLabel=t[0];$('hwNav').innerHTML=cats.map((k,i)=>'<a href="#'+k+'" '+(cat===i+5?'aria-current="page"':'')+'>'+t[i+1]+'</a>').join('');
 if(current!==cat||$('hwGrid').lang!==lang){
 $('hwGrid').lang=lang;
 $('hwGrid').innerHTML=list.map(m=>'<a href="'+url(cat,m)+'"><figure><img class="'+(m.id.startsWith('TA')||m.id==='A52-06'?'wide':'')+'" loading="lazy" src="'+img(m.cover)+'" alt="'+t[cat-4]+' '+m.id+'"></figure><h2>'+title(m)+'</h2><small>'+[...new Set(m.variants.map(v=>v[0].split('-')[0]))].join(' · ')+'</small></a>').join('');
 }
 current=cat;
 if(model)show(model);else if(dialog.open)dialog.close();
}
dialog.addEventListener('close',()=>{if(!dialog.open&&location.hash.includes('/')){history.replaceState(history.state,'',url(current));render()}});
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
window.addEventListener('hashchange',render);
document.querySelector('[data-language]').addEventListener('change',render);
render();
})();
