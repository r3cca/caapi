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
  records.push(...[
  {
    "id": "ancestralidade",
    "year": "Ancestralidade",
    "title": "Uma história sem data inaugural",
    "place": "Amazônia",
    "theme": "Memória",
    "summary": "A história das medicinas indígenas não começa com os primeiros registros escritos por visitantes. Não há uma data inaugural estabelecida para o uso da ayahuasca.",
    "note": "A ausência de uma data documental não equivale à ausência de história. A memória oral possui formas próprias de transmissão.",
    "related": "oralidade",
    "subject": "A memória dos mais velhos",
    "detail": "Escutar os detentores dos conhecimentos e respeitar as condições em que desejam compartilhá-los é parte do trabalho de memória.",
    "source": "Carta da 4ª Conferência — contexto para síntese editorial",
    "url": "https://www.buukennedy.com.br/wp-content/uploads/2022/12/Carta-da-IV-Conferencia-Indigena-da-Ayahuasca-1.pdf",
    "editorial": true
  },
  {
    "id": "diversidade",
    "year": "Tradições vivas",
    "title": "Muitos povos, muitas tradições",
    "place": "Amazônia",
    "theme": "Diversidade",
    "summary": "O termo ayahuasca reúne práticas que não constituem uma tradição indígena única. Cada povo possui histórias, línguas e formas próprias de compreender suas medicinas.",
    "note": "O acervo evita atribuir uma cosmologia ou prática específica a todos os povos.",
    "related": "cosmologias",
    "subject": "Cosmologias amazônicas",
    "detail": "As relações entre pessoas, floresta e espiritualidade devem ser apresentadas a partir de contextos e vozes específicos, sem generalizações.",
    "source": "Carta da 4ª Conferência — contexto para síntese editorial",
    "url": "https://www.buukennedy.com.br/wp-content/uploads/2022/12/Carta-da-IV-Conferencia-Indigena-da-Ayahuasca-1.pdf",
    "editorial": true
  },
  {
    "id": "territorio",
    "year": "Tradições vivas",
    "title": "Floresta e território",
    "place": "Amazônia",
    "theme": "Território",
    "summary": "A continuidade dos conhecimentos tradicionais está ligada às condições de vida dos povos e à proteção de seus territórios.",
    "note": "A segunda conferência indígena relacionou a continuidade das medicinas ao cuidado com a floresta.",
    "related": "linguas",
    "subject": "Línguas originárias",
    "detail": "A transmissão nas línguas maternas é uma das dimensões da continuidade cultural destacadas pelos participantes da segunda conferência.",
    "source": "Carta da 2ª Conferência",
    "url": "https://portal.ifac.edu.br/images/conteudo/documentos/Carta-2a-Conferencia-Indigena-da-Ayahuasca.pdf",
    "editorial": true
  },
  {
    "id": "mulheres",
    "year": "2018",
    "title": "Mulheres indígenas",
    "place": "Terra Indígena Puyanawa",
    "theme": "Participação",
    "summary": "A segunda conferência reivindicou espaço para mulheres, jovens e crianças na vida espiritual.",
    "note": "Essa reivindicação coletiva não significa que todos os povos tenham as mesmas regras ou papéis rituais.",
    "related": "geracoes-vivas",
    "subject": "Tradições vivas",
    "detail": "A transmissão entre gerações permite a continuidade dos conhecimentos sem pressupor que as culturas permaneçam imutáveis.",
    "source": "Carta da 2ª Conferência",
    "url": "https://portal.ifac.edu.br/images/conteudo/documentos/Carta-2a-Conferencia-Indigena-da-Ayahuasca.pdf",
    "editorial": true
  },
  {
    "id": "direitos",
    "year": "2022",
    "title": "Conhecimentos e autonomia",
    "place": "Marechal Thaumaturgo",
    "theme": "Direitos",
    "summary": "A quarta conferência defendeu a autonomia dos povos sobre suas medicinas e se posicionou contra patentes que se apropriem de conhecimentos tradicionais.",
    "note": "A divulgação pública de um conhecimento não elimina os direitos e a autonomia de seus detentores.",
    "related": "nomes-proprios",
    "subject": "Os nomes da medicina",
    "detail": "O uso de uma denominação comum em encontros interculturais não substitui os nomes próprios de cada língua e tradição.",
    "source": "Carta da 4ª Conferência",
    "url": "https://www.buukennedy.com.br/wp-content/uploads/2022/12/Carta-da-IV-Conferencia-Indigena-da-Ayahuasca-1.pdf",
    "editorial": true
  }
]);
  const sources = Object.fromEntries(records.map(r => [r.id,{name:r.source,url:r.url}]));
  const steps = records.filter(r => !r.editorial && Number.isInteger(Number(r.year))).sort((a,b) => Number(a.year)-Number(b.year)).map(r => ({...r, date:String(r.year), body:r.summary, bridge:r.note, phase:'mobilizacao', sources:[r.id]}));
  window.CaapiRecords = records;
  window.LastroTimeline = {sources, routes:{cartas:steps}, phases:{mobilizacao:'Conferência indígena'}, visibleRows:()=>[]};
})();
