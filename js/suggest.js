/* Suggestion dropdown for the list searches (Build list, Materials plan). Loaded last on each page. Commas separate several searches. */
(function(){
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const owned=(o,ids)=>ids.filter(id=>I[id]&&o[id]>0).map(id=>({id,name:I[id].name,q:o[id]}));
/* these boxes filter an item board that is already on screen, so they get the comma hint but no dropdown */
const hint=box=>{if(!/comma/.test(box.placeholder))box.placeholder=box.placeholder.replace(/…( \(.*\))?$/,"… (use , for several)")};
["q","pq","ivPickQ","ivq"].forEach(k=>{const b=document.getElementById(k);if(b)hint(b)});
const boxes={
  lq:()=>owned(S.list,Object.keys(S.list)),
  planQ:()=>window.bbPlan?bbPlan.items():[]};
Object.entries(boxes).forEach(([key,items])=>{
  const box=document.getElementById(key);if(!box)return;
  const wrap=document.createElement("div");wrap.className="sgwrap";box.before(wrap);wrap.append(box);
  const list=document.createElement("div");list.className="sg";list.id=key+"Sg";list.hidden=true;list.setAttribute("role","listbox");wrap.append(list);
  box.setAttribute("role","combobox");box.setAttribute("aria-controls",list.id);box.setAttribute("aria-expanded","false");
  hint(box);
  let at=-1,picking=false;
  const close=()=>{list.hidden=true;at=-1;box.setAttribute("aria-expanded","false");box.removeAttribute("aria-activedescendant")};
  function draw(){
    const parts=box.value.split(","),last=parts.pop().trim(),q=bbNorm(last),have=parts.map(bbNorm);
    if(!q||bbExact.has(last))return close();
    const rank=s=>s.startsWith(q)?0:s.includes(" "+q)?1:2,seen=new Set();
    const found=items().filter(x=>{const n=bbNorm(x.name);if(!n.includes(q)||have.includes(n)||seen.has(x.id))return false;seen.add(x.id);return true})
      .sort((a,b)=>rank(bbNorm(a.name))-rank(bbNorm(b.name))||(a.d||0)-(b.d||0)||a.name.localeCompare(b.name)).slice(0,50);
    at=-1;box.removeAttribute("aria-activedescendant");
    list.innerHTML=found.map((x,i)=>{const s=x.name.toLowerCase().indexOf(q),e=s+q.length,n=x.name;
      return `<div class="sgi" role="option" id="${key}Sg${i}" aria-selected="false" data-id="${x.id}" data-name="${esc(n)}">${icon(I[x.id==="__fuel"?S.fuel:x.id])}<span class="sgn">${s<0?esc(n):`<b>${esc(n.slice(0,s))}</b>${esc(n.slice(s,e))}<b>${esc(n.slice(e))}</b>`}</span>${x.info?`<small>${x.info}</small>`:""}${x.q!==undefined?`<span class="pill">${x.q}</span>`:""}</div>`}).join("")
      ||'<p class="sgnone">No items match your search.</p>';
    list.hidden=false;list.scrollTop=0;box.setAttribute("aria-expanded","true")}
  function pick(o){
    const parts=box.value.split(",");parts.pop();
    bbExact.add(o.dataset.name);
    box.value=[...parts.map(p=>p.trim()).filter(Boolean),o.dataset.name].join(", ");
    close();picking=true;box.dispatchEvent(new Event("input",{bubbles:true}));picking=false;
    if(key==="planQ")bbPlan.pick(o.dataset.id)}
  box.addEventListener("input",()=>{if(picking)return;draw()});
  box.addEventListener("focus",draw);
  box.addEventListener("click",()=>{if(list.hidden)draw()});
  box.addEventListener("blur",close);
  list.addEventListener("mousedown",e=>e.preventDefault());
  list.addEventListener("click",e=>{e.stopPropagation();const o=e.target.closest(".sgi");if(o)pick(o)});
  box.addEventListener("keydown",e=>{
    if(e.isComposing)return;
    const o=list.querySelectorAll(".sgi"),open=!list.hidden;
    if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();if(!open)return draw();if(!o.length)return;
      const step=e.key==="ArrowDown"?1:-1;at=at<0?(step>0?0:o.length-1):(at+step+o.length)%o.length;
      o.forEach((x,i)=>x.setAttribute("aria-selected",i===at));box.setAttribute("aria-activedescendant",o[at].id);o[at].scrollIntoView({block:"nearest"})}
    else if(e.key==="Escape"&&open){e.preventDefault();e.stopImmediatePropagation();close()}
    else if(e.key==="Enter"&&open){if(o[at]){e.preventDefault();e.stopImmediatePropagation();pick(o[at])}else close()}},true);
});
})();
