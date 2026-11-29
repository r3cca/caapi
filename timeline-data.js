// Resumos editoriais. A autoria dos documentos é coletiva e está identificada em cada carta.
(() => {
  const records = [
    {id:'yubaka', year:2017, title:'Yubaká Hayrá', place:'Terra Indígena Puyanawa', theme:'Conferências',
     summary:'Em Mâncio Lima, representantes de povos do Vale do Juruá se reuniram na primeira Conferência Indígena da Ayahuasca.',
     note:'A carta de recomendação interna encaminhou debates para encontros de cada povo. Suas respostas ajudariam a preparar a segunda conferência.',
     source:'Carta da 1ª Conferência', url:'https://portal.ifac.edu.br/images/conteudo/documentos/Carta_De_Recomendacao_Interna_I_Conferencia_Da_Ayahuasca.pdf',
     related:'assembleias', subject:'A conversa volta às aldeias', detail:'Cada povo foi convidado a discutir como transmite seus conhecimentos e quais assuntos deseja compartilhar fora da comunidade.'},
    {id:'geracoes', year:2018, title:'Aprender com os mais velhos', place:'Terra Indígena Puyanawa', theme:'Transmissão',
     summary:'Na segunda conferência, representantes indígenas do Juruá, Envira e Tarauacá defenderam espaços em que os mais velhos pudessem ensinar.',
     note:'Os participantes relacionaram a continuidade das medicinas tradicionais ao cuidado com a floresta, às línguas maternas e ao aprendizado entre gerações.',
     source:'Carta da 2ª Conferência', url:'https://portal.ifac.edu.br/images/conteudo/documentos/Carta-2a-Conferencia-Indigena-da-Ayahuasca.pdf',
     related:'intercambios', subject:'Aprender entre comunidades', detail:'A carta propõe intercâmbios entre comunidades indígenas. Os participantes também reivindicam espaço para jovens, mulheres e crianças na vida espiritual.'},
    {id:'nomes', year:2022, title:'Os nomes de cada povo', place:'Marechal Thaumaturgo', theme:'Línguas',
     summary:'Na quarta conferência, os participantes explicaram por que empregavam “ayahuasca” como termo comum nos encontros.',
     note:'A carta, datada de setembro de 2022 no Instituto Yorenka Tasorentsi, registra nomes como Kamarãpi, Uni e Caapi. Cada nome continua ligado à língua em que é usado.',
     source:'Carta da 4ª Conferência', url:'https://www.buukennedy.com.br/wp-content/uploads/2022/12/Carta-da-IV-Conferencia-Indigena-da-Ayahuasca-1.pdf',
     related:'autonomia', subject:'Quem decide sobre os saberes?', detail:'Os participantes defendem a autonomia dos povos sobre suas medicinas e se posicionam contra patentes que se apropriem de conhecimentos tradicionais.'}
  ];
  const sources = Object.fromEntries(records.map(r => [r.id,{name:r.source,url:r.url}]));
  const steps = records.map(r => ({...r, date:String(r.year), body:r.summary, bridge:r.note, phase:'mobilizacao', sources:[r.id]}));
  window.CaapiRecords = records;
  window.LastroTimeline = {sources, routes:{cartas:steps}, phases:{mobilizacao:'Conferência indígena'}, visibleRows:()=>[]};
})();
