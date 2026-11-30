(() => {
  const records = window.CaapiRecords;
  const nodes = records.flatMap(r => [
    {id:r.id,title:r.title,summary:r.summary,kind:r.editorial?'Tema':r.theme==='Conferências'||['yubaka','geracoes','nomes'].includes(r.id)?'Conferência':'Marco histórico',topic:r.editorial?'saberes':r.theme==='Conferências'||['yubaka','geracoes','nomes','quinta'].includes(r.id)?'cartas':'historia'},
    {id:r.related,title:r.subject,summary:r.detail,kind:['alto-santo','barquinha','udv'].includes(r.id)?'Personalidade':'Tema',topic:'saberes'}
  ].map(n => ({...n,date:String(r.year),note:n.id===r.id?r.note:'',sources:[r.id],mapHref:'mapa.html#'+n.id})));
  const mapEdges = records.map(r=>[r.id,r.related,'Conexão temática']);
  for(let i=1;i<records.length;i++) mapEdges.push([records[i-1].id,records[i].id,'Sequência do percurso']);
  const normalize = s=>s.toLocaleLowerCase('pt-BR').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  window.LastroCatalog = {
    nodes, historicalMap:nodes, metrics:[], mapEdges, sources:window.LastroTimeline.sources, catalogId:id=>id,
    routes:Object.fromEntries(['historia','saberes','cartas'].map(t=>[t,nodes.filter(n=>n.topic===t).map(n=>n.id)])),
    search:(query,topic)=>nodes.filter(n=>(topic==='todos'||n.topic===topic)&&normalize([n.title,n.date,n.summary,n.note].join(' ')).includes(normalize(query))),
    neighbors:id=>mapEdges.filter(([a,b])=>a===id||b===id).map(([a,b,relation])=>({id:id===a?b:a,relation}))
  };
})();
