(()=>{
const translations={
  "pl": "Akcesoria łazienkowe|Relingi, wieszaki i uchwyty na papier|Armatura łazienkowa|Reling na ręcznik|Wieszak na ręcznik|Uchwyt na papier toaletowy|Haczyk|Złoto|Mosiądz antyczny|Nikiel szczotkowany|Przejdź do treści|Zapytaj o ofertę|Zamknij|Wykończenie|Rysunek techniczny|Seria",
  "en": "Bathroom accessories|Towel rails, hooks and toilet roll holders|Bathroom fittings|Towel rail|Open towel holder|Toilet roll holder|Hook|Gold|Antique brass|Brushed nickel|Skip to content|Request a quote|Close|Finish|Technical drawing|Series",
  "de": "Badaccessoires|Handtuchhalter, Haken und Toilettenpapierhalter|Badarmaturen|Handtuchstange|Offener Handtuchhalter|Toilettenpapierhalter|Haken|Gold|Antikmessing|Nickel gebürstet|Zum Inhalt|Angebot anfordern|Schließen|Oberfläche|Technische Zeichnung|Serie",
  "es": "Accesorios de baño|Toalleros, perchas y portarrollos|Grifería de baño|Barra para toallas|Toallero abierto|Portarrollos|Percha|Oro|Latón antiguo|Níquel cepillado|Ir al contenido|Solicitar presupuesto|Cerrar|Acabado|Plano técnico|Serie",
  "fr": "Accessoires de salle de bains|Porte-serviettes, patères et porte-papier toilette|Robinetterie de salle de bains|Barre porte-serviettes|Porte-serviettes ouvert|Porte-papier toilette|Patère|Or|Laiton antique|Nickel brossé|Aller au contenu|Demander un devis|Fermer|Finition|Dessin technique|Série",
  "it": "Accessori da bagno|Portasciugamani, ganci e portarotolo|Rubinetteria da bagno|Barra portasciugamani|Portasciugamani aperto|Portarotolo|Gancio|Oro|Ottone antico|Nichel spazzolato|Vai al contenuto|Richiedi un preventivo|Chiudi|Finitura|Disegno tecnico|Serie"
};
const models=[['TR500','500 × 78',510],['HD280','280 × 78',283],['HD160','160 × 78',237],['HK49','Ø 52 × 49',106]];
const colors=['MB','AB','BN'];
const $=id=>document.getElementById(id),dialog=$('hwDialog');
const path=name=>'/assets/ba01/'+name.toLowerCase();
let color=0,t,view=0;
function image(id,src,alt){
 const link=$(id),img=link.querySelector('img');
 link.href=src;img.alt=alt;img.src=src;
}
function render(){
 const lang=document.documentElement.lang;
 t=(translations[lang]||translations.pl).split('|');
 const [,model,selected]=location.hash.split('/');
 const index=models.findIndex(m=>m[0]===model);
 const show=location.hash.startsWith('#BA01/')&&index>=0;
 if(show&&colors.includes(selected))color=colors.indexOf(selected);
 const finish=colors[color],label=finish+' · '+t[7+color];
 $('hwBack').textContent=SiteNavigation.copy[lang].hotels;
 $('hwClose').setAttribute('aria-label',t[12]);
 document.querySelectorAll('[data-t]').forEach(el=>el.textContent=t[el.dataset.t]);
 document.title=(show?t[index+3]+' BA01'+finish+'-'+model+' — ':'')+t[0]+' — Niedźwieccy';
 document.querySelector('[property="og:title"]').content=document.title;
 document.querySelectorAll('meta[name="description"],meta[property="og:description"]').forEach(m=>m.content=t[1]+' BA01 — Niedźwieccy');
 document.querySelectorAll('.ba-options').forEach(group=>{
  group.setAttribute('aria-label',t[13]);group.setAttribute('data-current',t[7+color]);
  if(!group.childElementCount)group.innerHTML=colors.map(c=>'<button type="button" class="ba-'+c+'"><span></span><b>'+c+'</b> <small></small></button>').join('');
  group.querySelectorAll('button').forEach((btn,i)=>{
   btn.setAttribute('aria-pressed',String(i===color));
   btn.setAttribute('aria-label',colors[i]+' · '+t[7+i]);btn.querySelector('small').textContent=t[7+i];
   btn.onclick=()=>{
    color=i;
    if(show)history.replaceState(history.state,'','#BA01/'+model+'/'+colors[i]);
    render();
   };
  });
 });
 const shots=['series','view'].map(key=>path(finish+'-'+key+'.jpg'));
 const gallery=()=>{
  image('baHero',shots[view],'BA01 · '+label);
  $('baViews').querySelectorAll('button').forEach((btn,i)=>{
   btn.setAttribute('aria-pressed',String(i===view));
   const img=btn.querySelector('img');
   img.alt='BA01 '+finish+' · '+(i+1);img.src=shots[i];
   btn.onclick=()=>{view=i;gallery()};
  });
 };
 gallery();
 $('baList').innerHTML=models.map(([code,size],i)=>'<a href="#BA01/'+code+'/'+finish+'"><div><img src="'+path(finish+'-'+code+'.jpg')+'" alt=""></div><h2>'+t[3+i]+'</h2><small>BA01'+finish+'-'+code+'</small></a>').join('');
 if(!show){if(dialog.open)dialog.close();return}
 const [part,size,weight]=models[index],sku='BA01'+finish+'-'+part;
 $('baCode').textContent=sku;
 $('hwName').textContent=t[index+3];
 $('baSize').textContent=size+' mm · '+weight+' g';
 image('baZoom',path(finish+'-'+part+'.jpg'),t[index+3]+' · '+label);
 image('baDrawing',path(part+'.png'),t[14]+' BA01-'+part+' (mm)');
 $('baMail').href='mailto:biuro@niedzwieccy.com?subject='+encodeURIComponent(t[11]+' — '+sku+' · '+t[7+color]);
 if(!dialog.open){dialog.showModal();dialog.scrollTop=0}
}
dialog.addEventListener('close',()=>{if(!dialog.open&&location.hash.startsWith('#BA01/')){history.replaceState(history.state,'',location.pathname+location.search);render()}});
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
window.addEventListener('hashchange',render);
document.querySelector('[data-language]').addEventListener('change',render);
render();
})();