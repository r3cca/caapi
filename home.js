import * as M from './mapa-dados.js';
import {embeddedSelection} from './home-model.js';
const frame=document.getElementById('home-map-frame');
if(frame){
 const $=id=>document.getElementById(id);
 $('count-records').textContent=M.nodes.length;
 $('count-people').textContent=window.CaapiRecords.length;
 $('count-groups').textContent=M.groups.length;
 window.addEventListener('message',event=>{
  const selection=embeddedSelection(event,frame.contentWindow,location.origin,M.nodes);
  if(!selection)return;
  const node=M.nodes.find(n=>n.id===selection.id);
  const group=M.groups.find(g=>g.id===node.group);
  $('map-group-label').textContent=group?.label||'Memória';
  $('map-open-top').href=selection.href;$('map-open-fallback').href=selection.href;
  const catalogId=window.LastroCatalog.catalogId(node.id.replace(/-evidencia$/,''));const action=$('map-action-link');const related=window.LastroFuture.related(catalogId);action.href=related.length?'futuro.html?marco='+encodeURIComponent(catalogId)+'#buscar':'futuro.html';action.textContent=related.length?'Documentos relacionados ('+related.length+') ↗':'Documentos ↗';
  $('home-map-status').textContent=group?.label+' · '+selection.title;
 });
}
const legacy=document.getElementById('legacy-journey');
function revealLegacy(){if(legacy&&location.hash==='#journey')legacy.open=true}
revealLegacy();window.addEventListener('hashchange',revealLegacy);

// Fotografias documentais nos percursos guiados.
for(const card of document.querySelectorAll('.path-card')){
 const id=new URL(card.href).searchParams.get('marco');
 const photo=window.CaapiImageElement(id);if(!photo)continue;
 photo.querySelector('figcaption')?.remove();photo.style.cssText='margin:0 0 12px;overflow:hidden';
 photo.querySelector('img').style.cssText='display:block;width:100%;height:220px;object-fit:contain;background:#e5e2d8';
 card.querySelector('.path-art')?.replaceWith(photo);
}
