(()=>{
const labels={
pl:'Oznakowanie|Numery i litery|Wykończenie|Znak|Zapytaj o ofertę|Zamknij|Kolekcje|Mosiądz matowy|Mosiądz antyczny|Czarny|Biały|Młotkowany mosiądz matowy|Młotkowany mosiądz antyczny|Mosiądz satynowy|Złoty|Srebrny',
en:'Signage|Numbers and letters|Finish|Character|Request a quote|Close|Collections|Matt brass|Antique brass|Black|White|Hammered matt brass|Hammered antique brass|Satin brass|Gold|Silver',
de:'Beschilderung|Zahlen und Buchstaben|Oberfläche|Zeichen|Angebot anfordern|Schließen|Kollektionen|Messing matt|Messing antik|Schwarz|Weiß|Messing matt gehämmert|Messing antik gehämmert|Messing satiniert|Goldfarben|Silberfarben',
es:'Señalización|Números y letras|Acabado|Carácter|Solicitar presupuesto|Cerrar|Colecciones|Latón mate|Latón envejecido|Negro|Blanco|Latón mate martillado|Latón envejecido martillado|Latón satinado|Dorado|Plateado',
fr:'Signalétique|Chiffres et lettres|Finition|Caractère|Demander un devis|Fermer|Collections|Laiton mat|Laiton vieilli|Noir|Blanc|Laiton mat martelé|Laiton vieilli martelé|Laiton satiné|Doré|Argenté',
it:'Segnaletica|Numeri e lettere|Finitura|Carattere|Richiedi un preventivo|Chiudi|Collezioni|Ottone opaco|Ottone anticato|Nero|Bianco|Ottone opaco martellato|Ottone anticato martellato|Ottone satinato|Oro|Argento'
};
const customSizes={
 pl:['Litery i cyfry na zamówienie','Wysokość','Grubość mosiądzu'],
 en:['Made-to-order letters and numbers','Height','Brass thickness'],
 de:['Buchstaben und Ziffern nach Maß','Höhe','Messingstärke'],
 es:['Letras y números a medida','Altura','Espesor del latón'],
 fr:['Lettres et chiffres sur mesure','Hauteur','Épaisseur du laiton'],
 it:['Lettere e numeri su misura','Altezza','Spessore dell’ottone']
};
const $=id=>document.getElementById(id),dialog=$('hwDialog'),src=h=>'/assets/numery/'+h+'.jpg';
const keys=['MB','AB','BLK','WH','HMB','HAB','SB','G','S'];
const symbols=[...'0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ-/→↑«'];
let active='',finish='',symbol='2';
function render(){
 const lang=document.documentElement.lang,t=(labels[lang]||labels.pl).split('|');
 const model=numberSeries.find(m=>m.name===location.hash.slice(1));
 const wcLink=$('wcLink');if(wcLink)wcLink.textContent={"pl":"Piktogramy WC","en":"Restroom signs","de":"WC-Piktogramme","es":"Pictogramas para aseos","fr":"Pictogrammes WC","it":"Pittogrammi per i servizi"}[lang]||'Piktogramy WC';
 $('hwLabel').textContent=t[0];$('hwTitle').textContent=t[1];$('hwNav').setAttribute('aria-label',t[6]);
 $('hwBack').textContent=SiteNavigation.copy[lang].hotels;
 $('hwAsk').textContent=t[4];$('hwClose').setAttribute('aria-label',t[5]);
 document.title=(model?model.name+' · ':'')+t[1]+' — Niedźwieccy';
 document.querySelector('[property="og:title"]').content=document.title;
 document.querySelectorAll('meta[name="description"],meta[property="og:description"]').forEach(m=>m.content=t[1]+' Niedźwieccy. '+numberSeries.map(x=>x.name).join(', ')+'.');
 document.querySelectorAll('#hwGrid img').forEach((el,i)=>el.alt=t[1]+' '+numberSeries[i].name);
 if(!model){active='';if(dialog.open)dialog.close();return}
 const {name,colors}=model;
 if(active!==name){active=name;finish=Object.keys(colors)[0];symbol='2'}
 const label=k=>t[7+keys.indexOf(k)]+(k.length>1&&!k.startsWith('H')?' · '+k:'');
 const [custom,height,thickness]=customSizes[lang]||customSizes.pl;
 const dimensions=['COCO','DARCY'].includes(name)
  ? '<p class="num-dimensions">'+custom+'<br><span>'+height+' 50–800 mm</span> <span>'+thickness+' 5 mm</span></p>'
  : '';
 $('hwContent').innerHTML='<div class="hw-photo" id="numScene"></div><div class="hw-info"><p class="hw-k">'+t[1]+'</p><h2 id="hwName">'+name+'</h2>'+dimensions+'<div id="numPick"><div><label for="numFinish">'+t[2]+'</label><select id="numFinish">'+Object.keys(colors).map(k=>'<option value="'+k+'">'+label(k)+'</option>').join('')+'</select></div></div><div id="numPreview"></div><a id="numMail" class="button button-primary">'+t[4]+'</a></div>';
 const selector=$('numFinish');selector.value=finish;
 function display(){
  const hash=colors[finish].chars[symbol],text=name+' · '+label(finish)+(hash?' · '+symbol:'');
  $('numPreview').innerHTML=hash?'<a target="_blank" rel="noopener" href="'+src(hash)+'"><img src="'+src(hash)+'" alt="'+text+'"></a>':'';
  $('numMail').href='mailto:biuro@niedzwieccy.com?subject='+encodeURIComponent(t[4]+' — '+text);
 }
 function change(){
  finish=selector.value;
  const {hero,chars}=colors[finish];
  $('numScene').innerHTML='<a href="'+src(hero)+'" target="_blank" rel="noopener"><img src="'+src(hero)+'" alt="'+name+' · '+label(finish)+'"></a>';
  $('numCharacter')?.remove();
  const available=symbols.filter(x=>chars[x]);
  if(available.length){
   if(!chars[symbol])symbol=available[0];
   $('numPick').insertAdjacentHTML('beforeend','<div id="numCharacter"><label for="numSymbol">'+t[3]+'</label><select id="numSymbol">'+available.map(x=>'<option>'+x+'</option>').join('')+'</select></div>');
   $('numSymbol').value=symbol;$('numSymbol').onchange=()=>{symbol=$('numSymbol').value;display()};
  }
  display();
 }
 selector.onchange=change;change();if(!dialog.open)dialog.showModal();dialog.scrollTop=0;
}
dialog.addEventListener('close',()=>{if(!dialog.open&&location.hash==='#'+active){history.replaceState(history.state,'',location.pathname+location.search);render()}});
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
window.addEventListener('hashchange',render);
document.querySelector('[data-language]').addEventListener('change',render);
render();
})();