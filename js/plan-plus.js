/* Materials plan upgrades (groups A, B, C). Loaded after app.js on plan.html only.
   Wraps plan() and arrows() from app.js; nothing in app.js is edited. */
(function(){
if(typeof PAGE==="undefined"||PAGE!=="plan"||typeof plan!=="function")return;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const rid=n=>n.id==="__fuel"?S.fuel:n.id;
const nm=n=>n.id==="__fuel"?"Fuel: "+I[S.fuel].name:I[n.id].name;
const KH="bb_hidedone_v1",KP="bb_plans_v1";
let hideDone=false;try{hideDone=localStorage.getItem(KH)==="1"}catch(e){}

/* ---------- where does a raw material come from? (guessed from the item id) ---------- */
const GROUPS=["Wood","Mining & digging","Farming & plants","Mobs","Mob drops","Ocean","Nether","End","Other"];
const MOB=/^(string|bone|gunpowder|spider_eye|ender_pearl|rotten_flesh|feather|leather|slime_ball|ink_sac|glow_ink_sac|phantom_membrane|rabbit_hide|rabbit_foot|egg|scute|turtle_scute|armadillo_scute|breeze_rod|beef|porkchop|chicken|mutton|rabbit)$/;
const NETHER=/nether|quartz|blaze|glowstone|soul_|basalt|blackstone|crimson|warped|ancient_debris|magma|shroomlight|ghast|wither|piglin|gilded|weeping|twisting/;
const END=/end_stone|purpur|chorus|shulker|elytra|dragon|ender_|end_rod|end_crystal/;
const OCEAN=/prismarine|sponge|sea_|coral|nautilus|conduit|heart_of_the_sea|turtle/;
const WOOD=/(^|_)(log|wood|stem|hyphae|planks)$|^stripped_/;
const FARM=/wheat|sugar_cane|bamboo|pumpkin|melon|carrot|potato|beetroot|cocoa|kelp|honey|hay_|cactus|apple|berries|wool|seeds|mushroom|vine|moss|flower|dandelion|poppy|tulip|orchid|allium|azure|oxeye|cornflower|lily|rose|peony|lilac|sunflower|grass|fern|leaves|sapling|bone_meal|bee|snowball/;
const MINE=/stone|cobble|deepslate|ore|iron|gold|coal|diamond|redstone|lapis|emerald|copper|amethyst|sand|gravel|clay|dirt|tuff|granite|diorite|andesite|calcite|obsidian|flint|glass|brick|terracotta|ice|snow|mud|dripstone|raw_/;
function srcOf(id){
  if(isMob(id))return"Mobs";
  if(MOB.test(id))return"Mob drops";if(NETHER.test(id))return"Nether";if(END.test(id))return"End";
  if(OCEAN.test(id))return"Ocean";if(WOOD.test(id))return"Wood";if(FARM.test(id))return"Farming & plants";
  if(MINE.test(id))return"Mining & digging";return"Other"}
const rawNodes=()=>Object.values(PL.nodes).filter(n=>isRaw(n.id)&&(n.id==="__fuel"?n.need>0||n.have>0:true));
function grouped(list){const m={};list.forEach(n=>{(m[srcOf(rid(n))]=m[srcOf(rid(n))]||[]).push(n)});
  return GROUPS.filter(g=>m[g]).map(g=>[g,m[g].sort((a,b)=>b.need-a.need)])}
function unitsTxt(q,id,noStack){const z=stackOf(id),st=noStack?"":stackTxt(q,id),ch=isMob(id)?0:q/z/DOUBLE;
  return [st,ch>=0.25?"≈ "+(Math.round(ch*100)/100)+" double chest"+(ch>1.005?"s":""):""].filter(Boolean).join(" · ")}
const mins=s=>s<60?Math.round(s)+" s":s<3600?Math.round(s/60)+" min":(Math.round(s/360)/10)+" h";

/* ---------- inject the new UI (4 compact rows: tabs / search + More / status strip / summary cards) ---------- */
const helpTxt=[$("planHint").textContent,(document.querySelector(".recbar .hint")||{}).textContent].filter(Boolean).join(" ");
$("planQ").insertAdjacentHTML("beforebegin",'<div class="r2" id="r2"></div>');
$("r2").appendChild($("planQ"));
$("r2").insertAdjacentHTML("beforeend",'<button class="btn" id="ppSearch" type="button" aria-label="Search (same as Enter)" title="Search (same as Enter)"><svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" shape-rendering="crispEdges"><path fill="currentColor" d="M5 1h4v1h2v1h1v2h1v4h-1v2h-1v1H9v1H5v-1H3v-1H2V9H1V5h1V3h1V2h2zM4 4v1H3v4h1v1h1v1h4v-1h1V9h1V5h-1V4h-1V3H5v1z"/><path fill="currentColor" d="M11 11h2v1h1v1h1v2h-2v-1h-1v-1h-1z"/></svg></button>');
$("r2").insertAdjacentHTML("beforeend",'<button class="btn" id="ppInfo" type="button" aria-label="Show help" title="'+esc(helpTxt)+'">ⓘ</button>'+
 '<div class="ppmore"><button class="btn" id="ppMore" type="button" aria-haspopup="menu" aria-expanded="false">⋯ More</button><div class="ppmenu" id="ppMenu" role="menu" hidden>'+
 '<button class="mi" id="ppSave" type="button">Save plan</button><button class="mi" id="ppDel" type="button">Delete plan</button><button class="mi" id="ppShare" type="button">Share link</button>'+
 '<button class="mi" id="ppExp" type="button">Export (.json)</button><button class="mi" id="ppImp" type="button">Import (.json)</button><button class="mi" id="ppPrint" type="button">Print</button>'+
 '</div></div><input type="file" id="ppFile" accept=".json,application/json" hidden>');
$("resetP").classList.add("mi");$("ppMenu").appendChild($("resetP"));
document.querySelector(".recbar").hidden=true;
$("r2").insertAdjacentHTML("afterend",'<div class="strip" id="strip"><div class="sl1" id="sl1"></div></div><div class="sumrow" id="sumRow"></div>'+
 '<div class="sumdet" id="sumDet" hidden><div id="sdMat" hidden></div><div id="sdSmelt" hidden></div><div id="sdLeft" hidden></div></div>');
$("sl1").appendChild($("units"));
$("sl1").insertAdjacentHTML("beforeend",'<label class="sw" title="Hide cards and steps you have ticked off"><input type="checkbox" id="ppHide" role="switch"><span class="knob" aria-hidden="true"></span><span>Hide finished</span></label><span id="ppRecSlot" style="display:contents"></span><select id="ppPlans" aria-label="Saved plans"></select><a class="invstat" id="invStat" href="inventory.html"></a>');
$("ppRecSlot").appendChild(document.querySelector(".recbar .sw"));
$("strip").insertAdjacentHTML("beforeend",'<div class="prog" id="prog"></div>');
$("sdMat").appendChild($("stats"));
$("havePanel").insertAdjacentHTML("afterend",'<div class="route" id="routePanel" hidden></div>');
$("plan").insertAdjacentHTML("beforebegin",'<div class="ppbanner" id="ppBanner" hidden></div>');
$("ppHide").checked=hideDone;document.body.classList.toggle("hidedone",hideDone);
$("ppInfo").onclick=()=>document.body.classList.toggle("showhelp");
const menu=$("ppMenu"),more=$("ppMore");
const closeMenu=()=>{menu.hidden=true;more.setAttribute("aria-expanded","false")};
more.onclick=e=>{e.stopPropagation();menu.hidden=!menu.hidden;more.setAttribute("aria-expanded",String(!menu.hidden))};
menu.addEventListener("click",e=>{if(e.target.closest("button.mi"))setTimeout(closeMenu,0);e.stopPropagation()});
document.addEventListener("click",closeMenu);document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu()});
let sumOpen=null;
/* sticky header: tabs, search, status strip and summary cards stay on screen while you scroll */
$("plan").insertAdjacentHTML("afterbegin",'<div class="phead" id="phead"></div>');
const phead=$("phead");[document.querySelector("#plan .ph"),$("r2"),$("planHint"),document.querySelector(".recbar"),$("strip"),$("sumRow"),$("sumDet")].forEach(x=>x&&phead.appendChild(x));
const setPhh=()=>document.documentElement.style.setProperty("--phh",getComputedStyle(phead).position==="sticky"?phead.offsetHeight+"px":"0px");
if(window.ResizeObserver)new ResizeObserver(setPhh).observe(phead);addEventListener("resize",setPhh);setPhh();
/* ---------- Compact cards + Full screen (Flow area) ---------- */
$("ppInfo").insertAdjacentHTML("beforebegin",'<button class="btn" id="ppCompact" type="button" aria-pressed="false" title="Smaller cards so more fit on screen">Compact</button><button class="btn" id="ppFull" type="button" aria-pressed="false" title="Use the whole window for the plan (Esc to leave)">⛶ Full screen</button>');
const KC="bb_compact_v1",planEl=$("plan"),relayout=()=>setTimeout(()=>{setPhh();dispatchEvent(new Event("resize"))},80);
function setCompact(on,save){planEl.classList.toggle("compact",on);const b=$("ppCompact");b.setAttribute("aria-pressed",on);b.textContent=on?"Roomy cards":"Compact";
  if(save)try{localStorage.setItem(KC,on?"1":"0")}catch(e){}relayout()}
let wasCompact=false;try{wasCompact=localStorage.getItem(KC)==="1"}catch(e){}
$("ppCompact").onclick=()=>setCompact(!planEl.classList.contains("compact"),true);
if(wasCompact)setCompact(true,false);
function setFS(on){planEl.classList.toggle("fs",on);document.body.classList.toggle("fsmode",on);const b=$("ppFull");b.setAttribute("aria-pressed",on);b.textContent=on?"✕ Exit full screen":"⛶ Full screen";
  if(on&&planEl.requestFullscreen&&!document.fullscreenElement)planEl.requestFullscreen().catch(()=>{});
  if(!on&&document.fullscreenElement&&document.exitFullscreen)document.exitFullscreen().catch(()=>{});relayout()}
$("ppFull").onclick=()=>setFS(!planEl.classList.contains("fs"));
document.addEventListener("fullscreenchange",()=>{if(!document.fullscreenElement&&planEl.classList.contains("fs"))setFS(false)});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&planEl.classList.contains("fs")&&!document.fullscreenElement&&!document.querySelector("dialog[open]"))setFS(false)});
/* Enter in the search box jumps to the first match */
function jumpFirst(){
  if(!S.pq.trim())return;let el=null;
  if(S.view==="have")el=[...$("havePanel").querySelectorAll(".row")].find(r=>r.style.display!=="none");
  else if(S.view==="list")el=$("routePanel").querySelector(".rt-row")||[...$("flow").querySelectorAll("label")].find(c=>!c.classList.contains("dim")&&c.offsetParent);
  else{
    const find=()=>[...$("flow").querySelectorAll(".card,.sc,label")].find(c=>!c.classList.contains("dim")&&c.offsetParent&&!c.closest(".col.closed,.rnd.closed"));
    el=find();
    /* the match is inside a folded column / round: open it (and every other folded one that holds a match), then look again */
    if(!el&&S.view==="flow"){let open=false;Object.keys(PL.nodes).forEach(id=>{if(pHit(id)&&unfold(id))open=true});if(open){plan();el=find()}}
  }
  if(!el)return;el.scrollIntoView({block:"start",inline:"nearest",behavior:"smooth"});
  el.classList.add("ppflash");setTimeout(()=>el.classList.remove("ppflash"),1400)}
$("planQ").addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();jumpFirst()}});
/* what js/suggest.js needs for this box: the items in the plan, and where to go when one is chosen */
window.bbPlan={
  items(){
    if(S.view==="have")return[...$("havePanel").querySelectorAll("[data-have]")].map(i=>i.dataset.have).filter(id=>I[id]).map(id=>({id,name:I[id].name}));
    return Object.values(PL.nodes).map(n=>({id:n.id,name:nm(n),d:isDirect(n)?99:n.d,
      info:(isDirect(n)?"Place in build":n.d?"Round "+n.d:"Gather")+(S.done[n.id]?" · done":""),
      q:n.id==="__fuel"?qty(n.total,S.fuel):qty(isRaw(n.id)?n.need:n.total,n.id)}))},
  pick(id){
    S.focus=null;HV=null;if(S.only&&!chain(S.only).has(id))S.only=null;
    if(S.view==="flow")unfold(id);
    plan();
    if(S.view==="have")return;
    const r=S.view==="list"&&$("routePanel").querySelector('[data-rchk="'+id+'"]');
    if(!r)return showStep(id);
    const t=r.closest("label");t.scrollIntoView({block:"center",behavior:"smooth"});t.classList.add("ppflash");setTimeout(()=>t.classList.remove("ppflash"),1400)}};


/* ---------- wrap plan() and arrows() ---------- */
const _plan=plan;
plan=function(){
  _plan();
  try{post(S.view==="list")}catch(e){console.error("plan-plus",e)}
};
const _arrows=arrows;
arrows=function(){_arrows();
  if(!document.body.classList.contains("hidedone"))return;
  const f=$("flow"),svg=$("arr");if(!svg)return;
  svg.querySelectorAll("path").forEach(p=>{const A=f.querySelector('[data-id="'+p.dataset.a+'"]'),B=f.querySelector('[data-id="'+p.dataset.b+'"]');if(!A||!B||A.offsetParent===null||B.offsetParent===null)p.remove()})};

function post(route){
  $("invStat").innerHTML=`<i class="dot${S.invOn?" on":""}" aria-hidden="true"></i>Inventory is ${S.invOn?"on":"off"}`;
  const N=Object.values(PL.nodes),has=N.length>0;
  /* Checklist tab = gather route (what to collect) on top, then the craft checklist */
  $("routePanel").hidden=!route||!has;if(route&&has)drawRoute()
  $("r2").hidden=false;$("strip").hidden=$("sumRow").hidden=!has;
  const pq=$("planQ");if(!pq.dataset.ph)pq.dataset.ph=pq.placeholder;
  pq.placeholder=S.view==="have"||route?"Search items…":pq.dataset.ph;
  if(S.view==="have"&&has){let shown=0;$("havePanel").querySelectorAll(".row").forEach(r=>{const i=r.querySelector("[data-have]"),ok=!i||pHit(i.dataset.have);r.style.display=ok?"":"none";if(ok)shown++});
    let m=document.getElementById("haveNone");if(!m){$("havePanel").insertAdjacentHTML("beforeend",'<p class="hint" id="haveNone" hidden>No items match your search.</p>');m=document.getElementById("haveNone")}
    $("havePanel").querySelectorAll(".hsec").forEach(h=>{const g=h.nextElementSibling;h.style.display=g&&[...g.children].some(r=>r.style.display!=="none")?"":"none"});
    m.hidden=!!shown||!S.pq.trim();$("havePanel").appendChild(m)}
  drawPlansSel();
  if(!has){$("sumDet").hidden=true;return}
  drawProgress(N);drawSummary(N);patchHave();
}

/* A2: progress bar + next step */
function steps(N){return N.filter(n=>n.id==="__fuel"?n.need>0:isRaw(n.id)?n.need>0:n.crafts>0)}
function drawProgress(N){
  holdStop(); // the button is redrawn, so any hold on it ends
  const st=steps(N),done=st.filter(n=>S.done[n.id]).length,pct=st.length?Math.round(done/st.length*100):100;
  const todo=st.filter(n=>!S.done[n.id]);
  const gat=todo.filter(n=>isRaw(n.id)).sort((a,b)=>b.need-a.need),cr=todo.filter(n=>!isRaw(n.id)).sort((a,b)=>a.d-b.d||b.need-a.need);
  const nx=gat[0]||cr[0];
  $("prog").innerHTML=`<div class="ppbar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><i style="width:${pct}%"></i></div>`+
   `<div class="pptxt"><span><b>${done}</b> of <b>${st.length}</b> steps done (${pct}%)</span>`+
   (nx?`<span class="nx">Next up: <button type="button" class="btn" data-next="${nx.id}">${icon(I[rid(nx)])}${esc(nm(nx))}</button><small>${isRaw(nx.id)?"gather "+qty(nx.need,rid(nx)):"craft ×"+nx.crafts}</small></span>`:`<span class="nx">Next up: <button type="button" class="btn pri holdbtn" id="ppEnd" aria-describedby="ppEndHint"><span>Confirm Ending</span></button><small id="ppEndHint">hold for 3 seconds</small></span>`)+`</div>`;
}
function showStep(id){
  const el=$("flow").querySelector('[data-id="'+id+'"],[data-chk="'+id+'"]');if(!el)return;
  const t=el.closest(".card,.sc,label")||el;t.scrollIntoView({block:"start",inline:"nearest",behavior:"smooth"});
  t.classList.add("ppflash");setTimeout(()=>t.classList.remove("ppflash"),1400)}
/* open the folded column (Flow) or round (Step-by-Step) that holds a step */
function unfold(id){
  const n=PL.nodes[id];if(!n)return false;
  const k=S.steps?(id==="__fuel"?1:isRaw(id)?null:n.d):"f"+(isDirect(n)?"P":n.d);
  if(k===null||!S.rcol[k])return false;delete S.rcol[k];try{localStorage.setItem("bb_rcol_v1",JSON.stringify(S.rcol))}catch(e){}return true}
$("prog").onclick=e=>{const b=e.target.closest("[data-next]");if(!b)return;
  const id=b.dataset.next,from=S.view;
  if(from==="have"){S.view="flow";plan()}
  if(S.view==="flow"&&S.steps){
    /* Step-by-Step: tick it (not when coming from another tab, so nothing is ticked unseen) */
    const open=unfold(id);
    if(from==="flow"){S.done[id]=true;plan()}else if(open)plan();
    showStep(id)}
  else if(S.view==="flow"){
    /* Flow: light up the pressed item's line */
    const redraw=unfold(id)||(S.only&&!chain(S.only).has(id));
    if(S.only&&!chain(S.only).has(id))S.only=null;
    S.focus=id;HV=null;if(redraw)plan();else{fbar();applyHL()}
    showStep(id)}
  else showStep(id)};

/* Confirm Ending: only fires after the button is held for 3 seconds (mouse, touch, Space or Enter) */
const HOLD=3000;let hold=null;
function holdStop(){if(!hold)return;clearTimeout(hold.t);hold.b.classList.remove("holding");hold=null}
function holdStart(b){if(hold)return;hold={b,t:setTimeout(()=>{holdStop();endPlan()},HOLD)};b.classList.add("holding")}
const endBtn=e=>e.target.closest&&e.target.closest("#ppEnd");
$("prog").addEventListener("pointerdown",e=>{const b=endBtn(e);if(b&&e.button===0)holdStart(b)});
["pointerup","pointercancel"].forEach(t=>document.addEventListener(t,holdStop));
$("prog").addEventListener("pointerout",e=>{const b=endBtn(e);if(b&&!b.contains(e.relatedTarget))holdStop()});
$("prog").addEventListener("keydown",e=>{const b=endBtn(e);if(!b||(e.key!==" "&&e.key!=="Enter"))return;e.preventDefault();if(!e.repeat)holdStart(b)});
$("prog").addEventListener("keyup",holdStop);$("prog").addEventListener("focusout",holdStop);
$("prog").addEventListener("contextmenu",e=>{if(endBtn(e))e.preventDefault()});
addEventListener("blur",holdStop);
function endPlan(){
  const r=finishPlan(),bn=$("ppBanner");curPlan="";sumOpen=null;drawPlansSel();
  bn.hidden=false;bn.onclick=e=>{if(e.target.dataset.no)bn.hidden=true};
  bn.innerHTML=`<span><b>Plan finished.</b> ${S.invOn?`${r.added} extra item${r.added===1?"":"s"} added to Your Inventory, ${r.used} used item${r.used===1?"":"s"} taken out`:"Your inventory is off, so it was not changed"}.</span><a class="btn" href="inventory.html">View inventory</a><button class="btn" type="button" data-no="1">Dismiss</button>`;
  scrollTo({top:0,behavior:"smooth"})}

/* B6: "you have X · need Y more" on the Flow cards */
function patchHave(){
  document.querySelectorAll("#flow .card .hv").forEach(el=>{const c=el.closest(".card"),n=PL.nodes[c.dataset.id];if(!n||n.id==="__fuel"||!n.have)return;
    const owned=S.have[n.id]||n.have;
    el.textContent=n.need===0?`● you have ${owned} · covered`:`● you have ${n.have} · need ${n.need} more`})}

/* Summary cards: Materials / Smelting / Leftovers (B7 smelting, B8 waste warnings) */
function drawSummary(N){
  const raws=N.filter(n=>isRaw(n.id)),crafts=N.filter(n=>!isRaw(n.id)&&n.crafts>0),fu=PL.nodes.__fuel;
  const mobs=raws.filter(n=>isMob(n.id)).length,slots=raws.reduce((t,n)=>t+slotsOf(n.need,n.id),0),dbl=Math.ceil(slots/DOUBLE);
  const ex=crafts.filter(n=>n.left>0).sort((a,b)=>b.left-a.left);
  const w=ex.map(n=>{const r=selRec(n.id),made=n.crafts*r.out;return{n,made,ratio:n.left/made}}).filter(x=>x.n.left>=2&&x.ratio>=0.5);
  const sm=fu&&fu.smelts?fu.smelts:0,eff=sm&&fu.eff!=null?fu.eff:sm,minT=sm&&fu.slow>0?10:5;
  const card=(k,t,txt,off)=>`<button type="button" class="sumc${sumOpen===k?" on":""}" data-s="${k}" aria-expanded="${sumOpen===k}"${off?" disabled":""}><b>${t}</b><span>${txt}</span><i aria-hidden="true">▾</i></button>`;
  $("sumRow").innerHTML=card("mat","Materials",`${raws.length-mobs} base · ${mobs?mobs+" mob"+(mobs>1?"s":"")+" · ":""}${crafts.length} crafts · Gather: ${storTier(slots).mini} · Finish: ${storTier(Object.keys(S.list).reduce((t,id)=>t+(S.list[id]>0?slotsOf(S.list[id],id):0),0)).mini}`)+
   card("smelt","Smelting",sm?`${sm} items · ${fu.total} ${esc(I[S.fuel].name)} · ${mins(eff*10)}`:"nothing to smelt",!sm)+
   card("left","Leftovers",ex.length?`${ex.length} extra${ex.length>1?"s":""}${w.length?` · ${w.length} wasteful`:""}`:"none",!ex.length);
  if(sumOpen==="smelt"&&!sm||sumOpen==="left"&&!ex.length)sumOpen=null;
  $("sumDet").hidden=!sumOpen;$("sdMat").hidden=sumOpen!=="mat";$("sdSmelt").hidden=sumOpen!=="smelt";$("sdLeft").hidden=sumOpen!=="left";
  $("stats").querySelectorAll("span").forEach(x=>{if(/\d+\/\d+ (gathered|crafted)|with leftovers/.test(x.textContent))x.remove()});
  if(sm){const sec=sm*10,burn=(FUEL[S.fuel]||{burn:8}).burn,fi=icon(I[S.fuel]),fn=esc(I[S.fuel].name);
    // 1, 2, 4, 8 ... furnaces, ending at one item per furnace (10 s, the fastest it can go)
    const ns=[];for(let n=1;n<sm;n*=2)ns.push(n);ns.push(sm);
    const tm=t=>t<60?Math.round(t)+" s":t<600?Math.floor(t/60)+" min"+(Math.round(t%60)?" "+Math.round(t%60)+" s":""):mins(t);
    // Station name follows "I don't have" checkboxes: Blast Furnace and/or Smoker if you have them, otherwise Furnace
    const stIds=[!S.nh.bf&&I.blast_furnace?"blast_furnace":"",!S.nh.sm&&I.smoker?"smoker":""].filter(Boolean);if(!stIds.length&&I.furnace)stIds.push("furnace");
    const stIcons=stIds.map(k=>icon(I[k])).join(""),stName=pl=>stIds.map(k=>k.replace("_"," ")+(pl?(k==="furnace"||k==="blast_furnace"?"s":"s"):"")).join(" / ");
    const cols=ns.map((n,k)=>{const per=eff===sm?Math.ceil(sm/n):Math.ceil(eff/n*2)/2,fuel=Math.ceil(per/burn),last=k===ns.length-1;
      return `<div class="fz${last?" fast":""}"><dt><span class="fzi">${stIcons}</span><span>${n} ${stName(n>1)}</span>${last?'<em class="fzf">fastest</em>':""}</dt><dd>${tm(Math.max(minT,per*10))}</dd><dd class="ff"><span class="ffq">${qty(fuel,S.fuel)}</span><span class="ffx">×</span>${fi}<small>each</small></dd></div>`}).join("");
    $("sdSmelt").innerHTML=`<dl class="kv"><div><dt>Items to smelt</dt><dd>${sm}</dd></div><div><dt>Fuel needed</dt><dd class="nw">${qty(fu.total,S.fuel)} × ${fi}${fn}${fu.have?` (${fu.have} from inventory)`:""}</dd></div></dl><dl class="kv fzrow">${cols}</dl><small class="mute">${eff<sm?"10 s per item in a normal furnace, 5 s in a Blast Furnace (ores, metals, tools, armor) or a Smoker (food).":"10 s per item in a normal furnace."} Fuel under each time is for one furnace, rounded up, so using more furnaces can need a little more fuel in total.</small>`}
  $("sdLeft").innerHTML=(ex.length?`<div class="xl2">Extras you'll end up with</div><div class="xchips">`+ex.map(n=>`<span class="xchip" title="${esc(I[n.id].name)}: ${n.left} left over">${icon(I[n.id])}<b>+${n.left}</b><span>${esc(I[n.id].name)}</span></span>`).join("")+`</div>`:"")+
   (w.length?`<div class="xl2 warn">Wasteful rounding</div>`+w.slice(0,6).map(x=>`<div class="wchip">${icon(I[x.n.id])}${esc(I[x.n.id].name)}: ${x.n.crafts} craft${x.n.crafts>1?"s":""} make ${x.made}, you need ${x.made-x.n.left}, <b>+${x.n.left}</b> left over</div>`).join("")+`<small class="mute wnote">Raise the amount, or add something that uses them, to put the leftovers to work.</small>`:"")}
$("sumRow").onclick=e=>{const b=e.target.closest("[data-s]");if(!b||b.disabled)return;sumOpen=sumOpen===b.dataset.s?null:b.dataset.s;plan()};

/* A1 + B5 + C11: gather route, "still to gather", all units */
function drawRoute(){
  const q=!!S.pq.trim(),R=rawNodes().filter(n=>pHit(n.id)),need=R.filter(n=>n.need>0),got=R.filter(n=>n.need===0&&n.have>0);
  const slots=need.reduce((t,n)=>t+slotsOf(n.need,rid(n)),0);
  const row=n=>{const id=rid(n),d=!!S.done[n.id],own=haveQ(rid(n));
    const x=[own?`you have ${own}`:"",n.need?unitsTxt(n.need,id,S.unit=="stack"):""].filter(Boolean).join(" · ");
    return `<label class="rt-row${isMob(id)?" mob":""}${d?" done":""}${n.need?"":" got"}"><input type="checkbox" data-rchk="${n.id}" ${d?"checked":""}>${icon(I[id])}<span class="rn">${esc(nm(n))}</span><span class="rq"><b>${n.need?qty(n.need,id):"covered"}</b></span><small>${esc(x)}</small></label>`};
  const g=grouped(need);
  $("routePanel").innerHTML=`<p class="hint">${q?"Showing":"Still to gather:"} <b>${need.length}</b> material${need.length===1?"":"s"} · <b>${slots}</b> slots ≈ ${storTier(slots).short}. ${S.invOn?"Your inventory is already subtracted.":"Your inventory is switched off."} Groups are guessed from item names; anything unrecognised is under Other.</p>`+
   (q&&!need.length&&!got.length?'<p class="hint">No items in the gather route match "'+esc(S.pq.trim())+'".</p>':g.length?g.map(([name,a])=>`<h4 class="rt-h"><span>${name}</span><span>${a.length} item${a.length>1?"s":""} · ${a.reduce((t,n)=>t+slotsOf(n.need,rid(n)),0)} slots</span></h4>`+a.map(row).join("")).join(""):'<p class="hint">Nothing left to gather.</p>')+
   (got.length?`<h4 class="rt-h"><span>Already covered by your inventory</span><span>${got.length}</span></h4>`+got.map(row).join(""):"")}
$("routePanel").onchange=e=>{const id=e.target.dataset.rchk;if(!id)return;if(e.target.checked)S.done[id]=true;else delete S.done[id];plan()};

/* A3: hide finished */
$("ppHide").onchange=e=>{hideDone=e.target.checked;document.body.classList.toggle("hidedone",hideDone);try{localStorage.setItem(KH,hideDone?"1":"0")}catch(x){}plan()};

/* A4: print and a better text copy */
$("ppPrint").onclick=()=>{S.view="list";plan();setTimeout(()=>window.print(),60)};
$("copyP").onclick=()=>{
  build();const N=Object.values(PL.nodes);if(!N.length)return;
  const line=n=>{const id=rid(n),u=unitsTxt(n.need,id);return`  [${S.done[n.id]?"x":" "}] ${n.need} × ${nm(n)}${u?" ("+u+")":""}`};
  let t="Minecraft Resource Calculator · materials plan\n\n";
  const gather=rawNodes().filter(n=>n.need>0&&!isDirect(n)||(n.id==="__fuel"&&n.need>0));
  grouped(gather).forEach(([g,a])=>{t+="GATHER · "+g+"\n"+a.map(line).join("\n")+"\n\n"});
  const max=Math.max(0,...N.map(n=>n.d));
  for(let d=1;d<=max;d++){const a=N.filter(n=>n.d===d&&!isRaw(n.id)&&n.crafts>0).sort((x,y)=>y.need-x.need);
    if(a.length)t+="CRAFT · ROUND "+d+"\n"+a.map(n=>{const r=selRec(n.id);return`  [${S.done[n.id]?"x":" "}] ${n.crafts} craft${n.crafts>1?"s":""} → ${n.crafts*r.out} × ${I[n.id].name}${n.left?" (+"+n.left+" left over)":""}`}).join("\n")+"\n\n"}
  const pl=N.filter(n=>isDirect(n)&&n.need>0);if(pl.length)t+="PLACE IN BUILD\n"+pl.map(line).join("\n")+"\n\n";
  const fu=PL.nodes.__fuel;if(fu&&fu.smelts)t+=`SMELTING: ${fu.smelts} items, fuel ${fu.total} × ${I[S.fuel].name}, 1 furnace ≈ ${mins((fu.eff!=null?fu.eff:fu.smelts)*10)}\n`;
  const b=$("copyP"),orig=b.textContent,done=m=>{b.textContent=m;setTimeout(()=>b.textContent=orig,1500)};
  try{navigator.clipboard.writeText(t.trim()).then(()=>done("Copied!"),()=>done("Copy blocked"))}catch(e){done("Copy blocked")}};

/* C9: several saved plans */
const loadPlans=()=>{try{return JSON.parse(localStorage.getItem(KP)||"{}")||{}}catch(e){return{}}};
const savePlans=o=>{try{localStorage.setItem(KP,JSON.stringify(o));return true}catch(e){return false}};
const snap=()=>({list:S.list,sel:S.sel,man:S.man,base:S.base,done:S.done,fuel:S.ufuel,fm:S.fuelMan,rv:RV});
function applyPlan(o){
  const L={};for(const id in(o&&o.list)||{}){const n=Math.floor(+o.list[id]);if(I[id]&&n>0)L[id]=n}
  if(!Object.keys(L).length)return false;
  S.list=L;S.base={};S.done={};
  for(const id in o.sel||{}){if(!I[id])continue;const j=migSel(id,+o.sel[id],o.rv);if(I[id].rec[j])S.sel[id]=j}
  for(const k of["man","base","done"])for(const id in o[k]||{})if(I[id]&&o[k][id])S[k][id]=true;
  if(o.fuel&&FUEL[o.fuel]){S.ufuel=o.fuel;setFuel(o.fuel);fuelRender()}
  S.fuelMan=!!o.fm;
  S.focus=null;S.only=null;S.anim=true;refresh();return true}
let curPlan="";
function drawPlansSel(){const P=loadPlans(),ks=Object.keys(P).sort();
  $("ppPlans").innerHTML='<option value="">Saved plans…</option>'+ks.map(k=>`<option value="${esc(k)}"${k===curPlan?" selected":""}>${esc(k)} (${Object.keys(P[k].list||{}).length})</option>`).join("");
  $("ppDel").disabled=!curPlan||!P[curPlan]}
$("ppSave").onclick=()=>{if(!Object.keys(S.list).length)return;
  const name=(prompt("Name this plan (an existing name is overwritten):",curPlan||"My plan")||"").trim().slice(0,40);if(!name)return;
  const P=loadPlans();P[name]=snap();if(savePlans(P)){curPlan=name;drawPlansSel()}else alert("Could not save: browser storage is full or blocked.")};
$("ppPlans").onchange=e=>{const k=e.target.value;if(!k){curPlan="";drawPlansSel();return}
  const P=loadPlans();if(!P[k])return;
  if(Object.keys(S.list).length&&k!==curPlan&&!confirm('Replace the current build list with "'+k+'"? Use Save plan first to keep the current one.')){drawPlansSel();return}
  curPlan=k;applyPlan(P[k])};
$("ppDel").onclick=()=>{const P=loadPlans();if(!curPlan||!P[curPlan]||!confirm('Delete the saved plan "'+curPlan+'"?'))return;delete P[curPlan];savePlans(P);curPlan="";drawPlansSel()};

/* C10: share link, export, import */
const b64=o=>btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
const unb64=s=>JSON.parse(decodeURIComponent(escape(atob(s.replace(/-/g,"+").replace(/_/g,"/")))));
$("ppShare").onclick=()=>{if(!Object.keys(S.list).length)return;
  const o={list:S.list,sel:S.sel,man:S.man,base:S.base,fuel:S.ufuel,fm:S.fuelMan,rv:RV},url=location.href.split("#")[0]+"#p="+b64(o),b=$("ppShare"),orig=b.textContent;
  const ok=m=>{b.textContent=m;setTimeout(()=>b.textContent=orig,1600)};
  try{navigator.clipboard.writeText(url).then(()=>ok("Link copied!"),()=>{prompt("Copy this link:",url)})}catch(e){prompt("Copy this link:",url)}};
$("ppExp").onclick=()=>{if(!Object.keys(S.list).length)return;
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(Object.assign({app:"minecraft-resource-calculator",v:1},snap()),null,1)],{type:"application/json"}));
  a.download="minecraft-plan-"+new Date().toISOString().slice(0,10)+".json";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),2000)};
$("ppImp").onclick=()=>$("ppFile").click();
$("ppFile").onchange=e=>{const f=e.target.files[0];e.target.value="";if(!f)return;const r=new FileReader();
  r.onload=()=>{let o;try{o=JSON.parse(r.result)}catch(x){alert("That file is not valid JSON.");return}
    if(Object.keys(S.list).length&&!confirm("Replace the current build list with the imported plan?"))return;
    if(!applyPlan(o))alert("No known items found in that file.")};r.readAsText(f)};
function checkHash(){const m=/^#p=(.+)$/.exec(location.hash);if(!m)return;
  let o;try{o=unb64(m[1])}catch(e){return}
  const n=Object.keys((o&&o.list)||{}).filter(id=>I[id]).length,bn=$("ppBanner");if(!n)return;
  bn.hidden=false;bn.innerHTML=`<span>A shared plan with <b>${n}</b> item${n>1?"s":""} was opened. Loading it replaces your current build list.</span><button class="btn pri" type="button" data-go="1">Load it</button><button class="btn" type="button" data-no="1">Ignore</button>`;
  bn.onclick=e=>{if(e.target.dataset.go)applyPlan(o);if(e.target.dataset.go||e.target.dataset.no){bn.hidden=true;history.replaceState(null,"",location.href.split("#")[0])}}}
addEventListener("hashchange",checkHash);checkHash();
plan();
})();
