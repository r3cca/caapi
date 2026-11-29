(() => {
  const items = window.CaapiRecords.map(r=>({
    id:'carta-'+r.year,title:r.source,category:r.theme,kind:'Carta pública',location:r.place,
    description:r.note,source:'Participantes da conferência de '+r.year,url:r.url,
    relations:[[r.id,r.summary],[r.related,r.detail]]
  }));
  function search(query='',category='',kind='',context='') {
    const lower=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
    return items.filter(i=>(!category||category===i.category)&&(!kind||kind===i.kind)
      &&(!context||i.relations.some(([id])=>id===context))
      &&lower([i.title,i.description,i.location,i.source,i.category].join(' ')).includes(lower(query)));
  }
  window.LastroFuture={items,search,related:id=>search('','','',id)};
})();
