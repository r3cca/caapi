(() => {
  const items = window.CaapiRecords.map(r=>({
    id:'fonte-'+r.id,title:r.source,category:r.theme,kind:['yubaka','geracoes','nomes','ancestralidade','diversidade','territorio','mulheres','direitos'].includes(r.id)?'Carta pública':'Documento de referência',location:r.place,
    description:r.note,source:r.source,url:r.url,
    relations:[[r.id,'Documento de referência para '+r.title+'.'],[r.related,'Documento de referência para '+r.subject+'.']]
  }));
  function search(query='',category='',kind='',context='') {
    const lower=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
    return items.filter(i=>(!category||category===i.category)&&(!kind||kind===i.kind)
      &&(!context||i.relations.some(([id])=>id===context))
      &&lower([i.title,i.description,i.location,i.source,i.category].join(' ')).includes(lower(query)));
  }
  window.LastroFuture={items,search,related:id=>search('','','',id)};
})();
