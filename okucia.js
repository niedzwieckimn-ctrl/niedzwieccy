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
const accessory=document.getElementById('main').hasAttribute('data-accessories');
const sectionNames={"pl":["Akcesoria drzwiowe"],"en":["Door accessories"],"de":["Türzubehör"],"es":["Accesorios para puertas"],"fr":["Accessoires de porte"],"it":["Accessori per porte"]};
const order=[9,10,8,7,6];
const pulls=$('main').hasAttribute('data-pulls');
const finish=code=>code.split('-').find(part=>/^(MB|BB|AB|BN|BLK|Gold|White|Grey|BG|GM)$/.test(part));
function options(m){return m.variants.length?m.variants.map(([v])=>v):[...new Set(m.codes.map(finish).filter(Boolean))]}
function tile(m){
 const wide=m.id.startsWith('TA')||m.id==='A52-06';
 return '<a href="'+url(m.cat,m)+'"><figure><img class="'+(wide?'wide':'')+'" loading="lazy" src="'+img(m.cover)+'" alt="'+t[m.cat-4]+' '+m.id+'"></figure><h2>'+title(m)+'</h2><small>'+[...new Set(options(m).map(v=>v.split('-')[0]))].join(' · ')+'</small></a>'
}
let current=-1,t;
const stopDetails={
 pl:['Podstawa','Regulowana wysokość','Stoper podłogowy','Stoper ścienny'],
 en:['Base','Adjustable height','Floor door stop','Wall door stop'],
 de:['Sockel','Höhenverstellbar','Bodentürstopper','Wandtürstopper'],
 es:['Base','Altura regulable','Tope de suelo','Tope de pared'],
 fr:['Base','Hauteur réglable','Butée de sol','Butée murale'],
 it:['Base','Altezza regolabile','Fermaporta a pavimento','Fermaporta a parete']
};
function show(m){
 const detail=stopDetails[document.documentElement.lang],floor=m.id<'DS004';
 const info=m.measure?'<p class="hw-detail">'+detail[floor?2:3]+'<br>'+m.measure+(floor?'':'<br>'+detail[0]+' Ø 50 mm')+(m.id==='DS001'?'<br>'+detail[1]:'')+'</p>':'';
 const name=title(m),has=m.variants.length,values=options(m),choose=values.length>0;
 $('hwContent').innerHTML='<div class="hw-photo'+(m.photos?' hw-selected':'')+'"><img id="hwMainImage" '+(m.photos?'':'src="'+img(m.cover)+'"')+' alt="'+name+'"></div><div class="hw-info"><p class="hw-k">'+t[m.cat-4]+'</p><h2 id="hwName">'+name+'</h2>'+info+
 (choose?'<label for="hwFinish">'+t[8]+'</label><select id="hwFinish">'+values.map(v=>'<option>'+v+'</option>').join('')+'</select>'+(has?'<img id="hwSample" alt="">':''):'')+
 (m.scene?'<img id="hwDetailPicture" alt="">':'')+'<div id="hwCodes"></div><a id="hwMail" class="button button-primary">'+t[10]+'</a><h3>'+t[9]+'</h3>'+
 m.drawings.map((h,i)=>{const a=has?t[13]+' '+(i?'65 mm · '+t[14]:'52 mm'):'';return '<p>'+a+'</p><a target="_blank" rel="noopener" href="'+img(h)+'"><img loading="lazy" src="'+img(h)+'" alt="'+name+' '+t[9]+' '+a+'"></a>'}).join('')+'<div id="hwPairs"></div></div>';
 function picture(id,hash,v){
  const next=document.createElement('img');
  next.id=id;
  next.alt=hash?name+' '+v:'';
  if(hash){
   next.onerror=()=>{next.style.display='none'};
   next.src=img(hash);
  }else next.style.display='none';
  $(id).replaceWith(next);
 }
 function select(){
 const v=choose?$('hwFinish').value:'';
 if(has){$('hwSample').src=img(m.variants.find(x=>x[0]===v)[1]);$('hwSample').alt=name+' '+v}
 if(m.photos){
  picture('hwMainImage',m.photos[v],v);
  if(m.scene)picture('hwDetailPicture',m.scene[v],v);
  if(m.pairs)$('hwPairs').innerHTML=m.pairs[v].map(h=>'<a target="_blank" rel="noopener" href="'+img(h)+'"><img loading="lazy" src="'+img(h)+'" alt="'+name+' '+v+'"></a>').join('');
 }
 const matches=m.codes.filter(x=>!choose||(!has?finish(x)===v:x.replace(/^[ABC](52|65)H?-\d+-(?:(?:PA|PR|Key|\d*BK)-)?/,'')===v));
 $('hwCodes').innerHTML=matches.length?'<h3>'+t[12]+'</h3><ul>'+matches.map(x=>'<li>'+x+'</li>').join('')+'</ul>':'';
 $('hwMail').href='mailto:biuro@niedzwieccy.com?subject='+encodeURIComponent(t[10]+' — '+name+' '+v);
 }
 if(choose){$('hwFinish').value=values[0];$('hwFinish').onchange=select;}
 select();if(!dialog.open)dialog.showModal();dialog.scrollTop=0;
}
function render(){
 const lang=document.documentElement.lang;
 t=(copy[lang]||copy.pl).split('|');
 const [group,id]=location.hash.slice(1).split('/');
 const cat=cats.includes(group)?cats.indexOf(group)+5:accessory?0:pulls?11:5;
 const acc=sectionNames[lang][0],heading=cat?t[cat-4]:acc;
 const list=hardwareModels.filter(m=>m.cat===cat);
 const model=list.find(m=>encodeURIComponent(m.id)===id);
 $('hwBack').textContent=SiteNavigation.copy[lang].hotels;
 $('hwTitle').textContent=heading;$('hwLabel').textContent=t[0];$('hwAsk').textContent=t[10];$('hwClose').ariaLabel=t[11];
 document.title=(model?title(model)+' · ':'')+heading+' · '+t[0]+' — Niedźwieccy';
 document.querySelector('[property="og:title"]').content=document.title;
 document.querySelectorAll('meta[name="description"],meta[property="og:description"]').forEach(el=>el.content=t[0]+' Niedźwieccy. '+(accessory?t.slice(2,7):pulls?[t[7]]:t.slice(1,8)).join(', ')+'. '+t[9]+'.');
 $('hwNav').ariaLabel=t[0];
 const link=(href,label,active)=>'<a href="'+href+'" '+(active?'aria-current="page"':'')+'>'+label+'</a>';
 const langQuery='?lang='+lang;
 $('hwNav').innerHTML=link(accessory||pulls?'/klamki'+langQuery:'#klamki',t[1],cat===5)+link(pulls?'#pochwyty':'/pochwyty'+langQuery,t[7],cat===11)+link(accessory?'#akcesoria':'/akcesoria-drzwiowe'+langQuery,acc,!cat)+order.map(k=>link((accessory?'':'/akcesoria-drzwiowe'+langQuery)+'#'+cats[k-5],t[k-4],cat===k)).join('');
 if(current!==cat||$('hwGrid').lang!==lang){
 $('hwGrid').lang=lang;
 $('hwGrid').innerHTML=cat?list.map(tile).join(''):order.map(k=>'<h2 class="hw-section">'+link('#'+cats[k-5],t[k-4],false)+'</h2>'+hardwareModels.filter(m=>m.cat===k).map(tile).join('')).join('');
 if(current!==-1&&current!==cat&&!model) $('hwTitle').scrollIntoView({block:'center'});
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
