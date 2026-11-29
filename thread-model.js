/* Editorial links: not a causal graph. Uses the existing source-backed timeline. */
(function(root){
'use strict';
const links=[['yubaka','geracoes','Dos encontros locais à segunda conferência'],['geracoes','nomes','Transmissão dos conhecimentos e diversidade de línguas']];
function connections(D,id){return links.filter(l=>l[0]===id||l[1]===id).map(l=>{const target=l[0]===id?l[1]:l[0];for(const [theme,steps] of Object.entries(D.routes)){const index=steps.findIndex(s=>s.id===target);if(index>=0)return{theme,index,step:steps[index],label:l[2]}}return null}).filter(Boolean)}
function units(value){if(!Number.isFinite(value)||value<0||value>100)throw new RangeError('Percentual inválido');return Array.from({length:100},(_,i)=>Math.max(0,Math.min(1,Math.round((value-i)*1000)/1000)))}
function seriesPoints(rows){const a=rows[0]?.year,b=rows.at(-1)?.year;return rows.map(r=>({x:a===b?160:30+(r.year-a)/(b-a)*260,y:115-r.value,label:r.label,value:r.value}))}
const api={links,connections,units,seriesPoints};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.LastroThread=api;
})(typeof globalThis==='undefined'?this:globalThis);
