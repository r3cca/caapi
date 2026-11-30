(() => {
 const grouped=new Map();
 for(const r of window.CaapiRecords){
  const key=r.url.trim();
  let item=grouped.get(key);
  if(!item){
   const kind=/conad|resolu[cç][aã]o/i.test(key+' '+r.source)?'Legislação':/carta/i.test(key)?'Carta pública':/scielo|ncbi|academia\.edu/i.test(key)?'Artigo ou estudo':/repositorio\.ufba/i.test(key)?'Livro': 'Referência histórica';
   item={id:'fonte-'+r.id,title:r.source,category:r.theme,categories:[],kind,url:key,relations:[],aliases:[],labels:[],locations:[]};
   grouped.set(key,item);
  }
  item.aliases.push('fonte-'+r.id);
  if(!item.categories.includes(r.theme))item.categories.push(r.theme);
  if(!item.labels.includes(r.source))item.labels.push(r.source);
  if(r.place&&!item.locations.includes(r.place))item.locations.push(r.place);
  for(const id of [r.id,r.related])if(!item.relations.some(([x])=>x===id))item.relations.push([id,'']);
 }
 const items=[...grouped.values()];
 for(const i of items){
  if(i.kind==='Carta pública'){
   if(/iv-conferencia/i.test(i.url))i.title='Carta da IV Conferência Indígena da Ayahuasca';
   else if(/2a-conferencia/i.test(i.url))i.title='Carta da II Conferência Indígena da Ayahuasca';
   else if(/da-v-conferencia/i.test(i.url))i.title='Carta da V Conferência Indígena da Ayahuasca';
  }
  if(i.labels.length>1&&i.kind!=='Carta pública')i.title=i.labels[0];
  i.description='';i.location='';i.source=i.title;
 }
 const lower=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 function search(query='',category='',kind='',context=''){
  return items.filter(i=>(!category||i.categories.includes(category))&&(!kind||kind===i.kind)&&(!context||i.relations.some(([id])=>id===context))&&lower([i.title,i.kind,...i.labels,...i.categories,...i.locations,...i.relations.map(([id])=>window.LastroCatalog.nodes.find(n=>n.id===id)?.title||'')].join(' ')).includes(lower(query)));
 }
 window.LastroFuture={items,search,related:id=>search('','','',id)};
})();