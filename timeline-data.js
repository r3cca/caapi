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
  records.push(...[
  {
    "year": 1851,
    "id": "spruce",
    "title": "Registros botânicos de Richard Spruce",
    "place": "Rio Negro",
    "theme": "Documentação",
    "summary": "O naturalista britânico registrou conhecimentos sobre o caapi entre povos da região do Rio Negro.",
    "note": "O registro europeu documenta conhecimentos preexistentes; não representa sua descoberta.",
    "subject": "Conhecimentos anteriores aos registros",
    "detail": "As tradições indígenas não começam com a documentação botânica.",
    "source": "Daime Luz — panorama histórico",
    "url": "https://daime.com.br/sobre-a-ayahuasca",
    "related": "spruce-contexto"
  },
  {
    "year": 1930,
    "id": "alto-santo",
    "title": "Formação do Santo Daime",
    "place": "Rio Branco, Acre",
    "theme": "Religiões",
    "summary": "Raimundo Irineu Serra organizou uma tradição religiosa em Rio Branco, no contexto de encontros culturais da Amazônia.",
    "note": "A história do Santo Daime é distinta das tradições indígenas que já existiam.",
    "subject": "Mestre Irineu",
    "detail": "Migrante maranhense, Raimundo Irineu Serra tornou-se referência espiritual da tradição do Alto Santo.",
    "source": "A união do vegetal e o transe mediúnico no Brasil",
    "url": "https://www.scielo.br/j/rs/a/Wczm4tnjLgqkR8RPJX69zWc/?lang=pt",
    "related": "alto-santo-contexto"
  },
  {
    "year": 1945,
    "id": "barquinha",
    "title": "Formação da Barquinha",
    "place": "Rio Branco, Acre",
    "theme": "Religiões",
    "summary": "Daniel Pereira de Mattos iniciou uma tradição religiosa própria em Rio Branco.",
    "note": "A Barquinha constitui uma trajetória religiosa distinta, embora compartilhe vínculos históricos com o Santo Daime.",
    "subject": "Mestre Daniel",
    "detail": "Daniel Pereira de Mattos, conhecido como Mestre Daniel, foi o fundador dessa tradição.",
    "source": "A política das religiões ayahuasqueiras brasileiras",
    "url": "https://www.scielo.br/j/rs/a/K4MWMcJxccGDN6vQTqrTZVr/?lang=pt",
    "related": "barquinha-contexto"
  },
  {
    "year": 1961,
    "id": "udv",
    "title": "Fundação da União do Vegetal",
    "place": "Fronteira Brasil–Bolívia",
    "theme": "Religiões",
    "summary": "José Gabriel da Costa fundou a União do Vegetal na região do seringal Sunta.",
    "note": "A formação da UDV integra a história dos encontros culturais nas zonas de extração de borracha.",
    "subject": "Mestre Gabriel",
    "detail": "José Gabriel da Costa, conhecido como Mestre Gabriel, é a referência fundadora da UDV.",
    "source": "A união do vegetal e o transe mediúnico no Brasil",
    "url": "https://www.scielo.br/j/rs/a/Wczm4tnjLgqkR8RPJX69zWc/?lang=pt",
    "related": "udv-contexto"
  },
  {
    "year": 1974,
    "id": "cefluris",
    "title": "Criação do CEFLURIS",
    "place": "Acre",
    "theme": "Religiões",
    "summary": "Sebastião Mota de Melo fundou uma organização religiosa ligada à tradição do Santo Daime.",
    "note": "A criação evidencia a existência de diferentes trajetórias institucionais dentro do universo daimista.",
    "subject": "Sebastião Mota de Melo",
    "detail": "Conhecido como Padrinho Sebastião, tornou-se uma liderança de uma vertente daimista.",
    "source": "A união do vegetal e o transe mediúnico no Brasil",
    "url": "https://www.scielo.br/j/rs/a/Wczm4tnjLgqkR8RPJX69zWc/?lang=pt",
    "related": "cefluris-contexto"
  },
  {
    "year": 1980,
    "id": "expansao",
    "title": "Expansão a partir dos anos 1980",
    "place": "Brasil e exterior",
    "theme": "Circulação",
    "summary": "A partir da década de 1980, tradições religiosas ayahuasqueiras passaram a circular mais amplamente fora da Amazônia.",
    "note": "A expansão suscita questões sobre transmissão, reconhecimento e contexto cultural.",
    "subject": "Intercâmbios culturais",
    "detail": "A circulação de tradições não torna equivalentes suas diferentes origens e formas de organização.",
    "source": "O uso ritual da ayahuasca — EDUFBA",
    "url": "https://repositorio.ufba.br/ri/bitstream/ri/33646/1/O%20uso%20ritual%20da%20ayahuasca-repositorio.pdf",
    "related": "expansao-contexto"
  },
  {
    "year": 2010,
    "id": "conad",
    "title": "Resolução CONAD nº 1/2010",
    "place": "Brasil",
    "theme": "Direitos",
    "summary": "Em 25 de janeiro de 2010, o CONAD estabeleceu diretrizes relativas ao uso religioso da ayahuasca.",
    "note": "A resolução trata do contexto religioso e não constitui autorização geral para qualquer finalidade.",
    "subject": "Regulamentação e liberdade religiosa",
    "detail": "O documento apresenta princípios de responsabilidade para instituições religiosas.",
    "source": "Ministério da Justiça — Resolução CONAD nº 1/2010",
    "url": "https://www.gov.br/mj/pt-br/assuntos/sua-protecao/politicas-sobre-drogas/subcapas-senad/conad/atos-do-conad-1/2010/11___resolucao_n__01_2010___conad.pdf",
    "related": "conad-contexto"
  }
]);
  records.sort((a,b)=>{const rank=r=>r.id==='ancestralidade'?-1:!r.editorial?Number(r.year):Infinity;return rank(a)-rank(b)});
  const sources = Object.fromEntries(records.map(r => [r.id,{name:r.source,url:r.url}]));
  const steps = records.filter(r => !r.editorial && Number.isInteger(Number(r.year))).sort((a,b) => Number(a.year)-Number(b.year)).map(r => ({...r, date:String(r.year), body:r.summary, bridge:r.note, phase:r.year<1900?'documentacao':r.year<1980?'religioes':r.year<2017?'expansao':'mobilizacao', sources:[r.id]}));
  window.CaapiRecords = records;
  window.LastroTimeline = {sources, routes:{cartas:steps}, phases:{documentacao:'Documentação histórica',religioes:'Tradições religiosas',expansao:'Expansão e direitos',mobilizacao:'Conferência indígena'}, visibleRows:()=>[]};
})();
