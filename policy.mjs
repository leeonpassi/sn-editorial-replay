export const policy='editor-v1';
export function evaluate({items,order}){
  if(!Array.isArray(items)||!items.length||items.length>12) throw Error('batch');
  const ids=new Set();
  for(const row of items){
    if(typeof row.id!=='string'||!/^[\w-]{1,48}$/.test(row.id)||ids.has(row.id)||
       typeof row.title!=='string'||!row.title.trim()||row.title.length>160||
       typeof row.mandatory!=='boolean'||typeof row.relevant!=='boolean')throw Error('source');
    ids.add(row.id);
  }
  const baseline=[...ids];
  const valid=Array.isArray(order)&&order.length===ids.size&&new Set(order).size===ids.size&&order.every(id=>ids.has(id));
  const proposed=valid?order:baseline;
  const pinned=items.filter(r=>r.mandatory).map(r=>r.id);
  const selected=[...new Set([...pinned,...proposed])].slice(0,3);
  const precision=list=>list.slice(0,3).filter(id=>items.some(r=>r.id===id&&r.relevant)).length/Math.min(items.length,3);
  const eligible=pinned.length<=3&&precision(selected)>=precision(baseline);
  return {decision:eligible?'REVIEW':'HOLD',eligible,evidence:{baseline,proposed,selected,
    pinned,mode:valid?'candidate':'fallback',baselinePrecision:precision(baseline),precision:precision(selected),
    displaced:baseline.slice(0,3).filter(id=>!selected.includes(id)),sources:items.map(({id,title})=>({id,title}))}};
}
