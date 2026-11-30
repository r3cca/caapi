// Pergunta editorial e rótulo curto de cada núcleo. Evidências e relações vêm do acervo.
const topics = Object.fromEntries(window.CaapiRecords.map(r=>[r.id,[r.title,r.summary]]));

export function topicMap(id, abolitionNodes) {
  const D = window.LastroTimeline;
  const theme = Object.keys(D.routes).find(key => D.routes[key].some(s => s.id === id));
  if (!theme) return null;
  const route = D.routes[theme];
  const index = route.findIndex(s => s.id === id);
  const step = route[index];
  const connections = window.LastroThread.connections(D, id);
  function card(s, routeName) {
    return {
      id:s.id, mapId:s.id, mapDate:s.date, routeName, title:topics[s.id][0], date:s.date + ' · ' + D.phases[s.phase],
      summary:topics[s.id][1], context:s.body + '\n\n' + s.bridge,
      sources:s.sources.map(key => D.sources[key]), chart:s.chart && D.charts[s.chart],
      rows:D.visibleRows(s), effect:s.effect,
      chronicle:'historia.html#' + routeName + '/' + s.id
    };
  }
  const center = card(step, theme);
  const satellites = connections.map(c => ({node:card(c.step, c.theme), label:c.label}));
  // O fio cronológico também dá acesso às abas sem relação editorial direta.
  for (const neighbor of [route[index-1], route[index+1]]) {
    if (neighbor && !satellites.some(s => s.node.id === neighbor.id)) {
      satellites.push({node:card(neighbor, theme), label:'Sequência do percurso'});
    }
  }
  const catalog=window.LastroCatalog;
  for(const relation of catalog.neighbors(catalog.catalogId(id))){
    const node=abolitionNodes.find(n=>n.id===relation.id);
    if(node&&!satellites.some(s=>s.node.id===node.id))satellites.push({node,label:relation.relation});
  }
  // Complementa as relações documentadas sem duplicar personalidades já presentes.
  if (id === 'liberdade') {
    for (const node of abolitionNodes.filter(n => ['jose-do-patrocinio','luiz-gama','maria-firmina'].includes(n.id))) {
      if (!satellites.some(s => s.node.id === node.id)) satellites.push({node,label:'Personalidade ligada à abolição'});
    }
  }
  // Um nó de evidência mantém acessível o conteúdo específico deste marco.
  const evidence = {...center, mapId:null, id:id+'-evidencia', title:step.title, summary:step.body};
  satellites.unshift({node:evidence, label:step.chart ? 'Examinar os indicadores' : 'Conhecer o contexto histórico'});
  const nodes = [{...center, x:720, y:530}];
  const edges = [];
  const questions = {[id]:'Voltar à pergunta central'};
  for (const [i, {node, label}] of satellites.entries()) {
    // Reserve a faixa horizontal para o fio que une os marcos.
    const upper = i % 2 === 0;
    const count = upper ? Math.ceil(satellites.length / 2) : Math.floor(satellites.length / 2);
    const dx = (Math.floor(i / 2) - (count - 1) / 2) * 240;
    const dy = upper ? -258 : 258;
    nodes.push({...node, x:720+dx, y:530+dy});
    edges.push([id,node.id,720+dx*.12,530+dy*.72]);
    questions[node.id] = label;
  }
  // Preserve relações documentadas também entre os nós periféricos.
  const relations = new Map();
  const visible = new Map(nodes.map(n => [n.id,n]));
  for (const [a,b,label] of window.LastroThread.links) {
    if (a === id || b === id || !visible.has(a) || !visible.has(b)) continue;
    relations.set(a+'/'+b,label);
    relations.set(b+'/'+a,label);
    const u=visible.get(a), v=visible.get(b);
    edges.push([a,b,(u.x+v.x)/2+40,(u.y+v.y)/2-40]);
  }
  return {nodes,edges,questions,relations,theme,index,route,step,center};
}
