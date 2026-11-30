// Resumos editoriais. A autoria dos documentos é coletiva e está identificada em cada carta.
(() => {
  const records = [
    {id:'yubaka', year:2017, title:'Yubaká Hayrá', place:'Terra Indígena Puyanawa', theme:'Conferências',
     summary:'Em Mâncio Lima, representantes de povos do Vale do Juruá se reuniram na primeira Conferência Indígena da Ayahuasca.',
     note:'A carta de recomendação interna encaminhou debates para encontros de cada povo. Suas respostas ajudariam a preparar a segunda conferência.',
     source:'Carta da 1ª Conferência', url:'https://portal.ifac.edu.br/images/conteudo/documentos/Carta_De_Recomendacao_Interna_I_Conferencia_Da_Ayahuasca.pdf',
     related:'assembleias', subject:'O diálogo continua nas aldeias', detail:'Cada povo foi convidado a discutir como transmite seus conhecimentos e quais assuntos deseja compartilhar fora da comunidade.'},
    {id:'geracoes', year:2018, title:'A transmissão dos saberes ancestrais', place:'Terra Indígena Puyanawa', theme:'Transmissão',
     summary:'Na segunda conferência, representantes indígenas do Juruá, Envira e Tarauacá defenderam espaços em que os mais velhos pudessem ensinar.',
     note:'Os participantes relacionaram a continuidade das medicinas tradicionais ao cuidado com a floresta, às línguas maternas e ao aprendizado entre gerações.',
     source:'Carta da 2ª Conferência', url:'https://portal.ifac.edu.br/images/conteudo/documentos/Carta-2a-Conferencia-Indigena-da-Ayahuasca.pdf',
     related:'intercambios', subject:'Intercâmbio de saberes', detail:'A carta propõe intercâmbios entre comunidades indígenas. Os participantes também reivindicam espaço para jovens, mulheres e crianças na vida espiritual.'},
    {id:'nomes', year:2022, title:'Os diferentes nomes da Ayahuasca', place:'Marechal Thaumaturgo', theme:'Línguas',
     summary:'Na quarta conferência, os participantes explicaram por que empregavam “Ayahuasca” como termo comum nos encontros.',
     note:'A carta, datada de setembro de 2022 no Instituto Yorenka Tasorentsi, registra nomes como Kamarãpi, Uni e Caapi. Cada nome continua ligado à língua em que é usado.',
     source:'Carta da 4ª Conferência', url:'https://www.buukennedy.com.br/wp-content/uploads/2022/12/Carta-da-IV-Conferencia-Indigena-da-Ayahuasca-1.pdf',
     related:'autonomia', subject:'Autonomia sobre os saberes tradicionais', detail:'Os participantes defendem a autonomia dos povos sobre suas medicinas e se posicionam contra patentes que se apropriem de conhecimentos tradicionais.'}
  ];
  records.push(...[
  {
    "id": "ancestralidade",
    "year": "Ancestralidade",
    "title": "Saberes ancestrais",
    "place": "Amazônia",
    "theme": "Memória",
    "summary": "Não se conhece uma data precisa para o início do uso tradicional da Ayahuasca. Os registros escritos por viajantes e pesquisadores documentam tradições indígenas que já existiam antes de sua chegada.",
    "note": "As tradições orais preservam e transmitem conhecimentos entre gerações.",
    "related": "oralidade",
    "subject": "A sabedoria dos mais velhos",
    "detail": "Escutar os detentores dos conhecimentos e respeitar as condições em que desejam compartilhá-los é parte do trabalho de memória.",
    "source": "Carta da 4ª Conferência Indígena",
    "url": "https://www.buukennedy.com.br/wp-content/uploads/2022/12/Carta-da-IV-Conferencia-Indigena-da-Ayahuasca-1.pdf",
    "editorial": true
  },
  {
    "id": "diversidade",
    "year": "Tradições vivas",
    "title": "Uma diversidade de povos e tradições",
    "place": "Amazônia",
    "theme": "Diversidade",
    "summary": "O termo Ayahuasca reúne práticas que não constituem uma tradição indígena única. Cada povo possui histórias, línguas e formas próprias de compreender suas medicinas.",
    "note": "Cada povo possui seus próprios conhecimentos, práticas e formas de compreender o mundo.",
    "related": "cosmologias",
    "subject": "Cosmologias amazônicas",
    "detail": "As relações entre pessoas, floresta e espiritualidade devem ser apresentadas a partir de contextos e vozes específicos, sem generalizações.",
    "source": "Carta da 4ª Conferência Indígena",
    "url": "https://www.buukennedy.com.br/wp-content/uploads/2022/12/Carta-da-IV-Conferencia-Indigena-da-Ayahuasca-1.pdf",
    "editorial": true
  },
  {
    "id": "territorio",
    "year": "Tradições vivas",
    "title": "Território, floresta e ancestralidade",
    "place": "Amazônia",
    "theme": "Território",
    "summary": "A continuidade dos conhecimentos tradicionais está ligada às condições de vida dos povos e à proteção de seus territórios.",
    "note": "A segunda conferência indígena relacionou a continuidade das medicinas ao cuidado com a floresta.",
    "related": "linguas",
    "subject": "Línguas e saberes originários",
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
    "title": "Autonomia e proteção dos conhecimentos tradicionais",
    "place": "Marechal Thaumaturgo",
    "theme": "Direitos",
    "summary": "A quarta conferência defendeu a autonomia dos povos sobre suas medicinas e se posicionou contra patentes que se apropriem de conhecimentos tradicionais.",
    "note": "A divulgação pública de um conhecimento não elimina os direitos e a autonomia de seus detentores.",
    "related": "nomes-proprios",
    "subject": "Os nomes das medicinas tradicionais",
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
    "detail": "Conhecido como Mestre Daniel, é a referência fundadora da Barquinha.",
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
    "detail": "Conhecido como Mestre Gabriel, é a referência fundadora da União do Vegetal.",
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
    "source": "O uso ritual da Ayahuasca — EDUFBA",
    "url": "https://repositorio.ufba.br/ri/bitstream/ri/33646/1/O%20uso%20ritual%20da%20ayahuasca-repositorio.pdf",
    "related": "expansao-contexto"
  },
  {
    "year": 2010,
    "id": "conad",
    "title": "Resolução CONAD nº 1/2010",
    "place": "Brasil",
    "theme": "Direitos",
    "summary": "Em 25 de janeiro de 2010, o CONAD estabeleceu diretrizes relativas ao uso religioso da Ayahuasca.",
    "note": "A resolução trata do contexto religioso e não constitui autorização geral para qualquer finalidade.",
    "subject": "Regulamentação e liberdade religiosa",
    "detail": "O documento apresenta princípios de responsabilidade para instituições religiosas.",
    "source": "Ministério da Justiça — Resolução CONAD nº 1/2010",
    "url": "https://www.gov.br/mj/pt-br/assuntos/sua-protecao/politicas-sobre-drogas/subcapas-senad/conad/atos-do-conad-1/2010/11___resolucao_n__01_2010___conad.pdf",
    "related": "conad-contexto"
  }
]);
  records.push(...[
  {
    "year": 1690,
    "id": "missoes",
    "title": "Relatos missionários dos séculos XVII e XVIII",
    "place": "Amazônia",
    "theme": "Documentação",
    "summary": "Textos missionários do final do século XVII e início do XVIII registram práticas indígenas com a bebida.",
    "note": "Esses documentos refletem perspectivas coloniais, não a origem das tradições.",
    "subject": "Olhares coloniais",
    "detail": "Ler esses registros exige distinguir a interpretação missionária dos saberes dos próprios povos.",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10395591/",
    "source": "Lima e Marinho (2023)",
    "related": "missoes-contexto",
    "editorial": false,
    "displayDate": "Final do séc. XVII – séc. XVIII"
  },
  {
    "year": 1870,
    "id": "borracha",
    "title": "Expansão da economia da borracha",
    "place": "Amazônia",
    "theme": "Território",
    "summary": "A expansão dos seringais transformou territórios e relações sociais na Amazônia nas últimas décadas do século XIX.",
    "note": "A circulação de conhecimentos ocorreu em contextos também marcados por exploração e violência.",
    "subject": "Resistência territorial",
    "detail": "Os povos indígenas mantiveram e transformaram seus conhecimentos diante das pressões coloniais.",
    "url": "https://www.academia.edu/38041395/Yubaka_Hayr%C3%A1_Notas_sobre_a_Confer%C3%AAncia_Indigena_da_Ayahuasca",
    "source": "Silva (2018), Campos",
    "related": "borracha-contexto",
    "editorial": false,
    "displayDate": "Final do séc. XIX"
  },
  {
    "year": 2025,
    "id": "quinta",
    "title": "V Conferência Indígena da Ayahuasca",
    "place": "Terra Indígena Rio Gregório, Acre",
    "theme": "Conferências",
    "summary": "De 24 a 30 de janeiro de 2025, representantes indígenas reuniram-se na Aldeia Sagrada do povo Yawanawa.",
    "note": "A carta coletiva dá continuidade às deliberações das quatro conferências anteriores.",
    "subject": "Articulação internacional",
    "detail": "O encontro reuniu representantes de povos de diferentes países e organizações indígenas.",
    "url": "https://cartasindigenasaobrasil.com.br/cartas/da-v-conferencia-indigena-da-ayahuasca-para-o-brasil/",
    "source": "Carta coletiva da V Conferência (2025)",
    "related": "quinta-contexto",
    "editorial": false
  },
  {
    "year": "Tradições vivas",
    "id": "huni-kuin",
    "title": "Huni Kuin",
    "place": "Amazônia",
    "theme": "Povos",
    "summary": "Nixi pae é uma denominação associada aos Huni Kuin na literatura histórica.",
    "note": "A terminologia deve ser respeitada em seu contexto linguístico.",
    "subject": "Nixi pae",
    "detail": "O nome não substitui a diversidade de práticas e conhecimentos das comunidades.",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10395591/",
    "source": "Lima e Marinho (2023)",
    "related": "huni-kuin-contexto",
    "editorial": true
  },
  {
    "year": "Tradições vivas",
    "id": "yawanawa",
    "title": "Yawanawá",
    "place": "Terra Indígena Rio Gregório, Acre",
    "theme": "Povos",
    "summary": "O povo Yawanawá recebeu a quinta conferência em 2025.",
    "note": "A carta registra a participação de organizações Yawanawa na coordenação.",
    "subject": "Uni",
    "detail": "Uni é uma das denominações registradas na literatura para essa tradição.",
    "url": "https://cartasindigenasaobrasil.com.br/cartas/da-v-conferencia-indigena-da-ayahuasca-para-o-brasil/",
    "source": "Carta coletiva da V Conferência (2025)",
    "related": "yawanawa-contexto",
    "editorial": true
  },
  {
    "year": "Tradições vivas",
    "id": "ashaninka",
    "title": "Ashaninka",
    "place": "Brasil e Peru",
    "theme": "Povos",
    "summary": "Representantes Ashaninka da Apiwtxa e da Selva Central peruana participaram da quinta conferência.",
    "note": "A participação transfronteiriça evidencia articulações entre comunidades.",
    "subject": "Kamarãpi",
    "detail": "A denominação aparece na carta coletiva de 2025.",
    "url": "https://cartasindigenasaobrasil.com.br/cartas/da-v-conferencia-indigena-da-ayahuasca-para-o-brasil/",
    "source": "Carta coletiva da V Conferência (2025)",
    "related": "ashaninka-contexto",
    "editorial": true
  },
  {
    "year": "Tradições vivas",
    "id": "shipibo",
    "title": "Shipibo-Konibo",
    "place": "Peru",
    "theme": "Povos",
    "summary": "A associação ASOMASHK participou da quinta conferência indígena.",
    "note": "A carta registra a participação de representantes dos médicos ancestrais Shipibo-Konibo.",
    "subject": "Organização dos saberes",
    "detail": "O acervo reconhece a representação coletiva sem atribuir conhecimentos reservados às comunidades.",
    "url": "https://cartasindigenasaobrasil.com.br/cartas/da-v-conferencia-indigena-da-ayahuasca-para-o-brasil/",
    "source": "Carta coletiva da V Conferência (2025)",
    "related": "shipibo-contexto",
    "editorial": true
  },
  {
    "year": "Tradições vivas",
    "id": "baniwa",
    "title": "Baniwa",
    "place": "Amazônia",
    "theme": "Povos",
    "summary": "Caapi é uma denominação associada aos Baniwa na literatura consultada.",
    "note": "Cada denominação deve permanecer ligada aos seus contextos culturais.",
    "subject": "Caapi e diversidade",
    "detail": "O nome do acervo não implica que todas as tradições sejam iguais.",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10395591/",
    "source": "Lima e Marinho (2023)",
    "related": "baniwa-contexto",
    "editorial": true
  }
]);
  records.sort((a,b)=>{const rank=r=>r.id==='ancestralidade'?-1:Number.isInteger(Number(r.year))?Number(r.year):Infinity;return rank(a)-rank(b)});
  // Ilustrações editoriais originais, não fotografias documentais.
  const motifs = {
    forest:'<path d="M0 105 Q45 65 90 104 T180 100 T320 90 V160 H0Z" fill="#47765e"/><path d="M35 125V45 M95 125V30 M245 125V40" stroke="#d2b77e" stroke-width="5"/><path d="M10 65L35 15 60 65 M65 55L95 5 125 55 M210 65L245 10 280 65" fill="#83a47a"/>',
    archive:'<rect x="80" y="19" width="160" height="122" rx="8" fill="#e2c895"/><path d="M104 45H215 M104 61H201 M104 77H215 M104 93H190 M104 109H211" stroke="#796144" stroke-width="4"/>',
    meeting:'<circle cx="160" cy="80" r="35" fill="none" stroke="#d2b77e" stroke-width="4"/><g fill="#92b58a"><circle cx="160" cy="20" r="11"/><circle cx="220" cy="56" r="11"/><circle cx="200" cy="130" r="11"/><circle cx="120" cy="130" r="11"/><circle cx="100" cy="56" r="11"/></g>',
    vine:'<path d="M70 145Q240 110 105 75T240 15" fill="none" stroke="#c9a66a" stroke-width="8"/><g fill="#8fb48b"><ellipse cx="112" cy="104" rx="34" ry="13" transform="rotate(-28 112 104)"/><ellipse cx="175" cy="62" rx="34" ry="13" transform="rotate(25 175 62)"/><ellipse cx="214" cy="30" rx="28" ry="12" transform="rotate(-25 214 30)"/></g>',
    river:'<path d="M-20 140Q100 30 170 95T340 20" fill="none" stroke="#81b6ae" stroke-width="40"/><path d="M-20 140Q100 30 170 95T340 20" fill="none" stroke="#b6d5c3" stroke-width="3"/>',
    building:'<path d="M65 70L160 18 255 70Z" fill="#c9a66a"/><rect x="85" y="70" width="150" height="70" fill="#e2c895"/><rect x="143" y="94" width="34" height="46" fill="#47765e"/>',
    rubber:'<path d="M132 0L118 160H195L180 0Z" fill="#a98253"/><path d="M135 46L180 75 137 83" fill="none" stroke="#e2c895" stroke-width="5"/><path d="M140 100H180L174 133H146Z" fill="#81b6ae"/>'
  };
  window.CaapiIllustration = (id) => {
    const r=records.find(x=>x.id===id||x.related===id);
    const theme=r?.theme||'';
    const k=r?.id==='borracha'?'rubber':theme==='Religiões'?'building':theme==='Documentação'||theme==='Direitos'?'archive':theme==='Conferências'||['yubaka','geracoes','nomes','mulheres'].includes(r?.id)?'meeting':theme==='Povos'||theme==='Território'?'river':theme==='Línguas'||theme==='Diversidade'?'vine':'forest';
    return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 160"><rect width="320" height="160" fill="#193e34"/>'+motifs[k]+'</svg>');
  };
  const documentaryImages = {"spruce":["Spruce Richard.jpg","Richard Spruce, 1860–1870 · Natural History Museum · domínio público","https://creativecommons.org/publicdomain/mark/1.0/"],"spruce-contexto":["Psychotria viridis (A) and Banisteriopsis caapi (B,C).png","Brito-da-Costa et al., 2020 · CC BY 4.0","https://creativecommons.org/licenses/by/4.0/"],"ancestralidade":["Ayahuasca Banisteriopsis caapi.jpg","Banisteriopsis caapi, Anthony Baratier, 2024 · CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0/"],"ashaninka":["Asháninka.jpg","Ashaninka, Marechal Taumaturgo, 2004 · Antônio Milena/ABr · CC BY 3.0 BR","https://creativecommons.org/licenses/by/3.0/br/"],"ashaninka-contexto":["Ashaninka people on the Amônia River - Ministério da Cultura - Acre, AC.jpg","Rio Amônea, 2010 · Pedro França/MinC · CC BY 2.0 (contexto territorial)","https://creativecommons.org/licenses/by/2.0/"]};
  Object.assign(documentaryImages,{"borracha":["Indian rubber gatherers on the upper Amazon, Brazil LCCN2001705614.jpg","Trabalhadores indígenas da borracha, Alto Amazonas, 1890–1923 · Ch. Hroehle / Library of Congress · domínio público nos EUA","https://creativecommons.org/publicdomain/mark/1.0/"],"borracha-contexto":["Peruvian rubber station in the upper Amazon.png","Estação de borracha no Alto Amazonas peruano, 1905 · Euclides da Cunha · domínio público; contexto da economia extrativista","https://creativecommons.org/publicdomain/mark/1.0/"],"expansao-contexto":["Ayahuasca Center.jpg","Elementos de um espaço ritual, 2015 · Paul Hessell · CC BY 2.0; registro contemporâneo de contexto, não do início da expansão","https://creativecommons.org/licenses/by/2.0/"]});
  Object.assign(documentaryImages,{"nomes-proprios":["Ayahuasca.JPG","Cipó Banisteriopsis caapi · Awkipuma · CC BY-SA 3.0; contexto botânico das denominações","https://creativecommons.org/licenses/by-sa/3.0/"],"expansao":["An Ayahuasca medicine Healing center.jpg","Centro de medicina ayahuasqueira próximo de Iquitos, 2024 · Anthony Baratier · CC BY-SA 4.0; contexto contemporâneo da circulação","https://creativecommons.org/licenses/by-sa/4.0/"],"diversidade":["Ayahuasca 2010.jpg","Registro documental de Ayahuasca · Awkipuma · domínio público; exemplo específico, não representação de todos os povos","https://creativecommons.org/publicdomain/mark/1.0/"]});
  Object.assign(documentaryImages,{"huni-kuin":["Liderança jovem Siriani Huni Kuin com a sua flauta mágica.jpg","Liderança Siriani Huni Kuin · Ilex Duca, 2023 · CC BY-SA 4.0; contexto Huni Kuin contemporâneo","https://creativecommons.org/licenses/by-sa/4.0/"],"huni-kuin-contexto":["Caminhada na floresta com o Pajé Bari Bai Huni Kuin.jpg","Caminhada com Pajé Bari Bai · Ilex Duca, 2023 · CC BY-SA 4.0; contexto Huni Kuin contemporâneo","https://creativecommons.org/licenses/by-sa/4.0/"],"oralidade":["Jovem Huni Kuin aprendendo numa roda de conversas.jpg","Aprendizado em roda de conversas · Ilex Duca, 2023 · CC BY-SA 4.0; contexto Huni Kuin contemporâneo","https://creativecommons.org/licenses/by-sa/4.0/"],"territorio":["Caminhada na floresta com roupas típicas.jpg","Festival Katxa Nawa na floresta · Ilex Duca, 2023 · CC BY-SA 4.0; contexto Huni Kuin contemporâneo","https://creativecommons.org/licenses/by-sa/4.0/"],"geracoes-vivas":["Aniversário e parabéns típico Huni Kuin.jpg","Celebração comunitária na Aldeia Segredo do Artesão · Ilex Duca, 2023 · CC BY-SA 4.0; contexto Huni Kuin contemporâneo","https://creativecommons.org/licenses/by-sa/4.0/"],"cosmologias":["Caminhada na floresta com o Pajé Bari Bai Huni Kuin.jpg","Exemplo específico Huni Kuin, não representação de todos os povos · Ilex Duca, 2023 · CC BY-SA 4.0; contexto Huni Kuin contemporâneo","https://creativecommons.org/licenses/by-sa/4.0/"]});
  Object.assign(documentaryImages,{"yawanawa":["Mariri Yawanawá festividade expõe uma cultura ativa na Amazônia brasileira (9398700511).jpg","Festival Mariri Yawanawá, 2013 · Sérgio Vale/Secom, Agência de Notícias do Acre · CC BY 2.0","https://creativecommons.org/licenses/by/2.0/"],"baniwa":["Tunuí do Içana.JPG","Comunidade Baniwa Tunuí do Içana, 2009 · Liana Amin Lima · CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0/"],"baniwa-contexto":["Aldevan Baniwa, ISA.jpg","Aldevan Baniwa com seu livro Brilhos na Floresta · Biblioteca Digital Curt Nimuendajú · CC BY 3.0; contexto cultural","https://creativecommons.org/licenses/by/3.0/"],"shipibo":["Chaman Shipibo.jpg","Especialista ritual Shipibo junto ao cipó, 2024 · Anthony Baratier · CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0/"],"udv":["Divina udv.jpg","Altar da União do Vegetal com imagem de Mestre Gabriel, 2023 · Bageense · CC BY-SA 4.0; registro contemporâneo","https://creativecommons.org/licenses/by-sa/4.0/"]});
  Object.assign(documentaryImages,{"alto-santo":["Festejo do Santo Daime na Amazônia em Marabá - Pará.jpg","Festejo de Nossa Senhora da Conceição no Santo Daime, Marabá, 2025 · Thiagoreis10 · CC BY-SA 4.0; continuidade da tradição, não registro da fundação","https://creativecommons.org/licenses/by-sa/4.0/"],"conad-contexto":["Flickr - Ministério da Cultura - Tombamento da Ayahuasca (1).jpg","Audiência sobre patrimônio imaterial, agosto de 2010 · Rodrigo Coimbra/Ministério da Cultura · CC BY 2.0; contexto institucional, não reunião do CONAD","https://creativecommons.org/licenses/by/2.0/"],"intercambios":["Curanderos tradicionales Juan Flores y Bernadette Rébienot.jpg","Encontro de especialistas Juan Flores e Bernadette Rébienot · Martín Huamán/Arquivo Centro Takiwasi, 2001 · CC BY-SA 4.0; contexto histórico, não registro das conferências brasileiras","https://creativecommons.org/licenses/by-sa/4.0/"],"mulheres":["Curandera awajún Isabel Taijin.jpg","Especialista Awajún Isabel Taijin · Martín Huamán/Arquivo Centro Takiwasi, 2001 · CC BY-SA 4.0; contexto histórico, não registro das conferências brasileiras","https://creativecommons.org/licenses/by-sa/4.0/"],"geracoes":["Curandero awajún Justo Duire.jpg","Especialista Awajún Justo Duire · Martín Huamán/Arquivo Centro Takiwasi, 2001 · CC BY-SA 4.0; contexto histórico, não registro das conferências brasileiras","https://creativecommons.org/licenses/by-sa/4.0/"],"assembleias":["Curanderos tradicionales amazónicos.jpg","Encontro de especialistas amazônicos em Tarapoto · Martín Huamán/Arquivo Centro Takiwasi, 2001 · CC BY-SA 4.0; contexto histórico, não registro das conferências brasileiras","https://creativecommons.org/licenses/by-sa/4.0/"]});
  Object.assign(documentaryImages,{"cefluris-contexto":["O Padrinho Sebastião.jpg","Retrato de Sebastião Mota de Melo · ficha Wikimedia: Gabriel Relich, publicação 2019 · CC BY-SA 4.0; data original do retrato não informada","https://creativecommons.org/licenses/by-sa/4.0/"]});
  Object.assign(documentaryImages,{"missoes":["Mapa geographica del rio Marañon o Amazonas, hecha - por el P. Samuel Fritz, de la Compania de Jesus, missionero en este mesmo rio de Amazonas - btv1b72002640 (3 of 7).jpg","Mapa de Samuel Fritz, 1691 · Bibliothèque nationale de France · domínio público; contexto cartográfico missionário","https://creativecommons.org/publicdomain/mark/1.0/"],"missoes-contexto":["Mapa del padre Samuel Fritz scaled.jpg","Mapa de Samuel Fritz, gravado por Juan de Narváez, 1707 · Bibliothèque nationale de France · domínio público; contexto colonial","https://creativecommons.org/publicdomain/mark/1.0/"]});
  Object.assign(documentaryImages,{"shipibo-contexto":["Céramique Shipibo-Konibo.jpg","Cerâmica contemporânea com grafismos Shipibo-Konibo · Simone Liliane, 2024 · CC0","https://creativecommons.org/publicdomain/zero/1.0/"]});
  Object.assign(documentaryImages,{"yawanawa-contexto":["Festival Yawanawá continua desenvolvendo etnoturismo acreano (15535104367).jpg","Festival Yawanawá, 30/10/2014 · Diego Gurgel/Secom, Agência de Notícias do Acre · CC BY 2.0","https://creativecommons.org/licenses/by/2.0/"]});
  Object.assign(documentaryImages,{"linguas":["Mais Educação Indígena (16076041490).jpg","Jorge Constant e alunas na escola Ixuay Rabui Puyanawa, 2014 · Sergio Amaral/MDS · CC BY-SA 2.0; contexto de educação indígena","https://creativecommons.org/licenses/by-sa/2.0/"],"nomes":["Ayahuasca. BANISTERIOPSIS CAAPI.jpg","Cipó em Yarinacocha, Peru, 2023 · NOYA RAO · CC BY-SA 4.0; contexto botânico, não registro da conferência","https://creativecommons.org/licenses/by-sa/4.0/"],"direitos":["Conferência Nacional Indígena.jpeg","Conferência Nacional Indígena, Brasília, 2006 · José Cruz/ABr · CC BY 3.0 BR; contexto de participação política, não conferência de Ayahuasca","https://creativecommons.org/licenses/by/3.0/br/"]});
  Object.assign(documentaryImages,{"yubaka":["Na Arena dos índios Puyanawa.jpg","Aldeia Ipiranga Puyanawa, 2016 · Jósimo da Costa Constant · CC BY-SA 4.0; contexto territorial anterior à conferência","https://creativecommons.org/licenses/by-sa/4.0/"],"udv-contexto":["Divina udv.jpg","Altar com retrato de Mestre Gabriel, 2023 · Bageense · CC BY-SA 4.0; registro contemporâneo","https://creativecommons.org/licenses/by-sa/4.0/"]});
  Object.assign(documentaryImages,{"autonomia":["Ashaninka people - Ministério da Cultura - Acre, AC (74).jpg","Roda de conversa entre lideranças indígenas e representantes do governo do Acre, 2010 · Pedro França/MinC · contexto de participação política, não registro da IV conferência","https://creativecommons.org/licenses/by/2.0/"]});
  Object.assign(documentaryImages,{"alto-santo-contexto":["Estrela Santo Daime.jpg","Estrela dos fardados do Santo Daime, 2010 · Tonelada · CC BY-SA 3.0; contexto simbólico, não retrato de Mestre Irineu","https://creativecommons.org/licenses/by-sa/3.0/"],"cefluris":["Santo Cruzeiro.png","Santo Cruzeiro, símbolo da tradição daimista, 2010 · Tonelada · CC BY-SA 3.0; contexto religioso, não registro da fundação do CEFLURIS","https://creativecommons.org/licenses/by-sa/3.0/"]});
  const founderPortraits = {
    'barquinha': ['assets/IMG_3873.jpeg','Barquinha — fotografia fornecida para o acervo CAAPI'],
    'udv': ['assets/IMG_3875.jpeg','União do Vegetal — fotografia fornecida para o acervo CAAPI'],
    'alto-santo': ['assets/IMG_3872.jpeg','Fotografia histórica da comunidade do Santo Daime, fornecida para o acervo CAAPI'],
    'alto-santo-contexto': ['assets/mestre-irineu.jpg','Mestre Irineu — retrato fornecido para o acervo CAAPI'],
    'barquinha-contexto': ['assets/mestre-daniel.jpg','Mestre Daniel — retrato fornecido para o acervo CAAPI'],
    'udv-contexto': ['assets/mestre-gabriel.jpg','Mestre Gabriel — retrato fornecido para o acervo CAAPI']
  };
  window.CaapiDocumentaryImage = id => {
    const portrait=founderPortraits[id];
    if(portrait)return {src:portrait[0],credit:portrait[1]+'; autoria e licença originais não confirmadas',source:portrait[0],license:portrait[0]};
    const item=documentaryImages[id];if(!item)return null;
    const file=encodeURIComponent(item[0].replaceAll(' ','_'));
    return {src:'https://commons.wikimedia.org/wiki/Special:FilePath/'+file+'?width=800',credit:item[1],license:item[2],source:'https://commons.wikimedia.org/wiki/File:'+file};
  };
  window.CaapiImageElement = id => {
    const data=window.CaapiDocumentaryImage(id);if(!data)return null;
    const figure=document.createElement('figure');figure.style.cssText='margin:0 0 12px';
    const img=document.createElement('img');img.src=data.src;img.alt=data.credit;img.loading='lazy';img.style.cssText='width:100%;max-height:220px;object-fit:contain;display:block';img.onerror=()=>figure.remove();
    const cap=document.createElement('figcaption');cap.style.cssText='font-size:11px;line-height:1.3;margin-top:4px';
    const link=document.createElement('a');link.href=data.source;link.target='_blank';link.rel='noopener noreferrer';link.textContent=data.credit;
    const license=document.createElement('a');license.href=data.license;license.textContent=' · Licença';license.target='_blank';license.rel='noopener noreferrer';cap.append(link,license);figure.append(img,cap);return figure;
  };
  const sources = Object.fromEntries(records.map(r => [r.id,{name:r.source,url:r.url}]));
  const steps = records.filter(r => !r.editorial && Number.isInteger(Number(r.year))).sort((a,b) => Number(a.year)-Number(b.year)).map(r => ({...r, date:r.displayDate||String(r.year), body:r.summary, bridge:r.note, phase:r.year<1900?'documentacao':r.year<1980?'religioes':r.year<2017?'expansao':'mobilizacao', sources:[r.id]}));
  window.CaapiRecords = records;
  window.LastroTimeline = {sources, routes:{cartas:steps}, phases:{documentacao:'Documentação histórica',religioes:'Tradições religiosas',expansao:'Expansão e direitos',mobilizacao:'Conferência indígena'}, visibleRows:()=>[]};
})();
