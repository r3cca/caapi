const chapters=window.CaapiRecords.map(r=>({label:String(r.year),tag:r.place,title:r.title,body:r.summary,extra:'<p>'+r.note+'</p><a class="source-link" href="'+r.url+'">'+r.source+' ↗</a>'}));
let current=0;
const steps=document.getElementById('steps'),content=document.getElementById('chapter-content'),prev=document.getElementById('prev'),next=document.getElementById('next');
function render(focus=false){
 const item=chapters[current];steps.replaceChildren();
 chapters.forEach((c,i)=>{const b=document.createElement('button');b.type='button';b.className='step';if(i===current)b.setAttribute('aria-current','step');b.innerHTML='<span>'+String(i+1).padStart(2,'0')+'</span>'+c.label;b.addEventListener('click',()=>go(i));steps.append(b)});
 document.getElementById('progress-label').textContent=String(current+1).padStart(2,'0')+' / '+String(chapters.length).padStart(2,'0');document.getElementById('progress-bar').style.width=((current+1)/chapters.length*100)+'%';
 content.innerHTML='<p class="eyebrow">'+item.tag+'</p><h3 id="chapter-title" tabindex="-1">'+item.title+'</h3><p>'+item.body+'</p>'+item.extra;
 
 prev.disabled=current===0;next.textContent=current===chapters.length-1?'Recomeçar ↺':'Próximo capítulo →';
 if(focus)document.getElementById('chapter-title').focus({preventScroll:false});
}
function go(i){current=Math.min(chapters.length-1,Math.max(0,i));render(true)}
prev.addEventListener('click',()=>go(current-1));next.addEventListener('click',()=>go((current+1)%chapters.length));render();
