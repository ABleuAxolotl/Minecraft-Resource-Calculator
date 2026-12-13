// ---- Your Inventory (Materials plan page) ----
// Add what you own by hand (click an item), paste a list, or upload a screenshot of your in-game inventory.
// What you own is subtracted from the plan (S.have). The "Recommended recipes" switch now lives on the Materials plan page.
(function(){
  if(PAGE!="inventory")return;
  const P=$("invPanel"),esc=s=>String(s).replace(/[<>&"]/g,"");
  let built=false,editing=null,lastKey="",delMode=false;
  // ---------- undo toast ----------
  let undoSnap=null,toastT=null;
  const snap=()=>JSON.stringify(S.have);
  function toast(msg,before){
    undoSnap=before;const t=$("ivToast");
    t.innerHTML=`<span>${esc(msg)}</span>${before?`<button class="btn pri" type="button" id="ivUndo">Undo</button>`:""}<button class="x" type="button" id="ivToastX" aria-label="Dismiss">×</button>`;
    t.hidden=false;clearTimeout(toastT);toastT=setTimeout(hideToast,10000);
  }
  function hideToast(){clearTimeout(toastT);$("ivToast").hidden=true;undoSnap=null}
  $("ivToast").addEventListener("click",e=>{
    if(e.target.closest("#ivToastX"))return hideToast();
    if(e.target.closest("#ivUndo")&&undoSnap){S.have=JSON.parse(undoSnap);hideToast();plan();drawGrid2()}
  });

  // ---------- panel ----------
  function build(){
    built=true;
    P.innerHTML=`<div class="invtop">
      <div class="invbar">
        <button class="btn pri" id="ivAddBtn" type="button">+ Add an item</button>
        <button class="btn pri" id="ivPasteBtn" type="button">Paste a list</button>
        <button class="btn pri" id="ivShotBtn" type="button">Upload a screenshot</button>
        <button class="btn" id="ivClear" type="button">Clear inventory</button>
        <button class="btn danger" id="ivDel" type="button">Delete an item</button>
        <span class="vsep" aria-hidden="true"></span>
        <button class="btn" id="ivExp" type="button" title="Save your inventory as a file">Export</button>
        <button class="btn" id="ivImp" type="button" title="Load an inventory file">Import</button>
        <input type="file" id="ivImpFile" accept=".json,application/json" hidden>
      </div>
      <div class="delbar" id="ivDelBar" hidden><span>Delete mode: click an item's × to remove it from your inventory.</span><button class="btn danger" id="ivDelDone" type="button">Done</button></div>
      <input id="ivq" class="search" type="search" placeholder="Search your items…" aria-label="Search your items" autocomplete="off">
      <div class="invbar">
        <div class="seg" id="ivSort" role="group" aria-label="Item order"><button class="tab" type="button" data-sort="game">Game order</button><button class="tab" type="button" data-sort="az">A–Z</button></div>
        <span class="hint" id="ivCount" style="margin:0"></span>
      </div>
      <p class="hint" style="margin:0">Only the items you own are shown. Click one to change its amount (set it to 0 to remove it).</p>
    </div>
    <div class="gw"><div class="grid" id="ivGrid"></div></div>`;
    $("ivq").oninput=e=>{S.q=e.target.value;drawGrid2()};
    $("ivSort").onclick=e=>{const b=e.target.closest("[data-sort]");if(!b)return;S.az=b.dataset.sort=="az";try{localStorage.setItem(AZK,S.az?"1":"0")}catch(x){}drawGrid2()};
    let clrT=null;const clrBtn=$("ivClear"),clrReset=()=>{clearTimeout(clrT);clrT=null;clrBtn.textContent="Clear inventory";clrBtn.classList.remove("danger")};
    clrBtn.onclick=()=>{
      if(!clrT){const n=Object.keys(S.have).filter(id=>S.have[id]>0&&I[id]).length;clrBtn.textContent=`Click again to clear all ${n} item${n==1?"":"s"}`;clrBtn.classList.add("danger");clrT=setTimeout(clrReset,4000);return}
      clrReset();const b=snap();S.have={};plan();drawGrid2();toast("Inventory cleared.",b)};
    clrBtn.addEventListener("blur",clrReset);
    $("ivExp").onclick=exportInv;$("ivImp").onclick=()=>$("ivImpFile").click();$("ivImpFile").onchange=e=>{readImport(e.target.files[0]);e.target.value=""};
    $("ivDel").onclick=()=>setDelMode(!delMode);$("ivDelDone").onclick=()=>setDelMode(false);
    $("ivAddBtn").onclick=openPick;
    $("ivPasteBtn").onclick=openPaste;$("ivShotBtn").onclick=BBShot.open;BBShot.apply=applyInv;
    const g=$("ivGrid");
    g.onclick=e=>{const s=e.target.closest(".slot");if(!s||e.target.closest(".ivqin"))return;if(delMode)setHave(s.dataset.id,0);else openEdit(s)};
    document.addEventListener("pointerdown",e=>{if(editing&&!e.target.closest(".ivqin"))commitEdit()},true);
    drawGrid2();
  }
  function ids2(){
    const q=S.q.trim().toLowerCase(),pos={};BOARD.forEach((id,i)=>pos[id]=i);
    let ids=Object.keys(S.have).filter(id=>S.have[id]>0&&I[id]&&!id.startsWith("__")&&(!q||bbMatch(I[id].name,q)));
    ids.sort(S.az?(a,b)=>I[a].name.localeCompare(I[b].name,undefined,{numeric:true}):(a,b)=>(pos[a]??1e9)-(pos[b]??1e9));
    return ids;
  }
  const tileStk=(n,id)=>stackOf(id)==1?(n>1?n+" slots":""):stackTxt(n,id);
  function slotHtml(id){const it=I[id],n=S.have[id]||0;
    return `<button class="slot named${n?" has":""}" data-id="${id}" title="${esc(it.name)}" aria-label="${esc(it.name)}">${icon(it)}${slotNm(id)}${n?`<span class="cnt">${n}</span>`:""}${n&&tileStk(n,id)?`<small class="stk">${esc(tileStk(n,id))}</small>`:""}${delMode?'<span class="dx" aria-hidden="true">×</span>':""}</button>`}
  function setDelMode(on){
    delMode=!!on;commitEdit();
    $("ivDel").textContent=delMode?"Exit delete mode":"Delete an item";
    $("ivDelBar").hidden=!delMode;$("ivGrid").classList.toggle("delmode",delMode);drawGrid2();
  }
  function drawGrid2(){
    commitEdit();
    const ids=ids2(),g=$("ivGrid");
    const owned=Object.keys(S.have).some(id=>S.have[id]>0&&I[id]);
    g.innerHTML=ids.length?ids.map(slotHtml).join(""):`<p class="empty big">${owned?"None of your items match \""+esc(S.q)+"\".":"Your inventory is empty. Add an item, paste a list or upload a screenshot."}</p>`;
    sync();
  }
  function sync(){
    if(!built)return;
    document.querySelectorAll("#ivSort [data-sort]").forEach(b=>b.setAttribute("aria-selected",String((b.dataset.sort=="az")==!!S.az)));
    const owned=Object.keys(S.have).filter(id=>S.have[id]>0&&I[id]).length;
    $("ivCount").textContent=`${owned} item${owned==1?"":"s"} owned`;
    $("ivClear").disabled=!owned;
    if(!owned&&delMode){delMode=false;$("ivDel").textContent="Delete an item";$("ivDelBar").hidden=true;$("ivGrid").classList.remove("delmode")}
    $("ivDel").disabled=!owned;$("ivExp").disabled=!owned;const pc=document.getElementById("planCount");if(pc)pc.textContent="";
  }
  build();

  // ---------- inline amount ----------
  function setHave(id,v){
    if(v>0)S.have[id]=v;else{if(S.have[id])toast("Removed "+I[id].name+".",snap());delete S.have[id]}
    plan();drawGrid2();
  }
  function openEdit(s){
    commitEdit();const id=s.dataset.id;editing=id;s.classList.add("sel");
    const c=s.querySelector(".cnt");if(c)c.hidden=true;const sk=s.querySelector(".stk");if(sk)sk.hidden=true;
    const i=document.createElement("input");i.type="number";i.min=0;i.className="ivqin";i.value=S.have[id]||0;i.setAttribute("aria-label","Amount of "+I[id].name);
    i.onkeydown=e=>{if(e.key=="Enter"){e.preventDefault();commitEdit()}else if(e.key=="Escape"){e.preventDefault();closeEdit()}};
    s.appendChild(i);i.focus();i.select();
  }
  function closeEdit(){
    if(!editing)return;const s=document.querySelector(`#ivGrid .slot[data-id="${editing}"]`);editing=null;
    if(s){s.classList.remove("sel");const i=s.querySelector(".ivqin");if(i)i.remove();const c=s.querySelector(".cnt");if(c)c.hidden=false;const sk=s.querySelector(".stk");if(sk)sk.hidden=false}
  }
  function commitEdit(){
    if(!editing)return;const id=editing,s=document.querySelector(`#ivGrid .slot[data-id="${id}"]`),i=s&&s.querySelector(".ivqin"),raw=i?i.value:"";
    closeEdit();if(raw==="")return;setHave(id,Math.max(0,Math.floor(+raw)||0));
  }

  // ---------- add one item by hand ----------
  let pickQ="";
  function drawPick(){
    const q=pickQ.trim().toLowerCase(),inB=new Set(BOARD),ok=id=>I[id]&&!isMob(id)&&!id.startsWith("__")&&!HID.has(id)&&!(S.surv&&notSurv(id))&&(!q||bbMatch(I[id].name,q));
    const ids=BOARD.filter(ok).concat(q?Object.keys(I).filter(id=>!inB.has(id)&&ok(id)):[]);
    $("ivPickGrid").innerHTML=ids.length?ids.map(id=>`<button class="slot named${S.have[id]?" has":""}" type="button" data-id="${id}" title="${esc(I[id].name)}" aria-label="${esc(I[id].name)}">${icon(I[id])}${slotNm(id)}${S.have[id]?`<span class="cnt">${S.have[id]}</span>`:""}${S.have[id]&&tileStk(S.have[id],id)?`<small class="stk">${esc(tileStk(S.have[id],id))}</small>`:""}</button>`).join(""):`<p class="empty big">No items found.</p>`;
  }
  // Click an item: an amount box opens inside it (new items start at 1). Enter or a click anywhere else confirms.
  // The window stays open. It closes with ×, a click outside the box, or Enter when no amount is being edited.
  let pEd=null;
  function pickSlot(id){return document.querySelector(`#ivPickGrid .slot[data-id="${id}"]`)}
  function pickPaint(id){
    const b=pickSlot(id);if(!b)return;const n=S.have[id]||0;
    b.classList.toggle("has",n>0);let c=b.querySelector(".cnt");
    if(n>0){if(!c){c=document.createElement("span");c.className="cnt";b.appendChild(c)}c.textContent=n;c.hidden=false}else if(c)c.remove();
    let k=b.querySelector(".stk");const t=n>0?tileStk(n,id):"";
    if(t){if(!k){k=document.createElement("small");k.className="stk";b.appendChild(k)}k.textContent=t;k.hidden=false}else if(k)k.remove();
  }
  function pickClose(){ // remove the amount box without saving
    if(!pEd)return;const id=pEd,b=pickSlot(id);pEd=null;
    if(b){b.classList.remove("sel");const i=b.querySelector(".ivqin");if(i)i.remove();const c=b.querySelector(".cnt");if(c)c.hidden=false;const k=b.querySelector(".stk");if(k)k.hidden=false}
  }
  function pickCommit(){
    if(!pEd)return false;const id=pEd,b=pickSlot(id),i=b&&b.querySelector(".ivqin"),raw=i?i.value:"";
    pickClose();
    if(raw!==""){const v=Math.max(0,Math.floor(+raw)||0);if(v>0)S.have[id]=v;else delete S.have[id];plan();drawGrid2();pickPaint(id)}
    return true;
  }
  function pickOpenEdit(b){
    pickCommit();const id=b.dataset.id;pEd=id;b.classList.add("sel");
    const c=b.querySelector(".cnt");if(c)c.hidden=true;const k=b.querySelector(".stk");if(k)k.hidden=true;
    const i=document.createElement("input");i.type="number";i.min=0;i.className="ivqin";i.value=S.have[id]||1;i.setAttribute("aria-label","Amount of "+I[id].name);
    i.onkeydown=e=>{
      if(e.key=="Enter"){e.preventDefault();e.stopPropagation();pickCommit();$("ivPickQ").focus()}
      else if(e.key=="Escape"){e.preventDefault();e.stopPropagation();pickClose();$("ivPickQ").focus()}
    };
    b.appendChild(i);i.focus();i.select();
  }
  function openPick(){pEd=null;pickQ="";$("ivPickQ").value="";drawPick();$("ivPick").showModal();$("ivPickQ").focus()}
  $("ivPickQ").oninput=e=>{pickCommit();pickQ=e.target.value;drawPick()};
  const closePick=()=>{pickCommit();$("ivPick").close()};
  $("ivPickClose").onclick=closePick;
  $("ivPick").addEventListener("cancel",e=>{if(pEd){e.preventDefault();pickClose()}}); // Esc cancels the amount box first
  $("ivPick").addEventListener("keydown",e=>{
    if(e.key!="Enter"||e.target.closest(".ivqin")||e.target.closest(".slot"))return;
    e.preventDefault();closePick(); // Enter again (nothing being edited) closes
  });
  $("ivPick").addEventListener("click",e=>{
    if(e.target==$("ivPick"))return closePick();
    if(e.target.closest(".ivqin"))return;
    const b=e.target.closest(".slot");
    if(b)pickOpenEdit(b);else pickCommit(); // a click anywhere else confirms
  });

  // ---------- export / import (a .json file) ----------
  function exportInv(){
    const items=Object.keys(S.have).filter(id=>S.have[id]>0&&I[id]&&!id.startsWith("__")).map(id=>({id,name:I[id].name,amount:S.have[id]}));
    if(!items.length)return;
    const d=new Date(),pad=n=>String(n).padStart(2,"0"),stamp=`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
    const blob=new Blob([JSON.stringify({app:"minecraft-resource-calculator",type:"inventory",version:1,exported:d.toISOString(),items},null,2)],{type:"application/json"});
    const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=`minecraft-inventory-${stamp}.json`;document.body.appendChild(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(a.href),2000);
    toast(`Exported ${items.length} item${items.length==1?"":"s"} to ${a.download}.`,null);
  }
  // accepts this app's export, or a plain {"oak_log":64} map, or a list of {id|name, amount}
  function parseImport(txt){
    let d;try{d=JSON.parse(txt)}catch(e){return null}
    const src=d&&typeof d=="object"?(d.items||d.have||d):null;if(!src||typeof src!="object")return null;
    const map={},miss=[],entries=Array.isArray(src)?src.filter(x=>x&&typeof x=="object").map(x=>({key:x.id||x.name,id:x.id,name:x.name,n:+(x.amount??x.n??x.count??x.qty)})):Object.keys(src).map(k=>({key:k,id:k,name:k,n:+(src[k]&&typeof src[k]=="object"?(src[k].amount??src[k].n??src[k].count):src[k])}));
    entries.forEach(x=>{
      if(!isFinite(x.n)||x.n<=0)return;
      const id=(x.id&&I[x.id]&&!String(x.id).startsWith("__"))?x.id:(x.name?BBParse.find(String(x.name)):null);
      if(!id){miss.push(String(x.key));return}
      map[id]=(map[id]||0)+Math.floor(x.n);
    });
    return{found:Object.keys(map).map(id=>({id,n:map[id]})),miss};
  }
  let impFound=[];
  function readImport(file){
    if(!file)return;
    const r=new FileReader();
    r.onload=()=>{
      const p=parseImport(String(r.result));
      if(!p||(!p.found.length&&!p.miss.length)){toast("That file has no inventory in it.",null);return}
      impFound=p.found;$("ivimFile").textContent=file.name;
      $("ivimCount").textContent="Found "+p.found.length+(p.found.length==1?" item":" items");
      $("ivimSum").textContent=p.found.length?p.found.reduce((a,b)=>a+b.n,0).toLocaleString()+" pieces":"";
      $("ivimPrev").innerHTML=p.found.map(f=>`<div class="row">${icon(I[f.id])}<div class="t">${esc(I[f.id].name)}</div><b>${f.n}</b></div>`).join("")
        +(p.miss.length?`<div class="plmiss"><b>Not recognised (${p.miss.length}):</b><br>${p.miss.map(esc).join("<br>")}</div>`:"");
      $("ivimAdd").disabled=$("ivimReplace").disabled=!p.found.length;
      $("ivImpD").showModal();
    };
    r.onerror=()=>toast("The file could not be read.",null);
    r.readAsText(file);
  }
  $("ivimClose").onclick=$("ivimCancel").onclick=()=>$("ivImpD").close();
  $("ivimAdd").onclick=()=>{applyInv(impFound,false);$("ivImpD").close()};
  $("ivimReplace").onclick=()=>{applyInv(impFound,true);$("ivImpD").close()};
  $("ivImpD").addEventListener("click",e=>{if(e.target==$("ivImpD"))$("ivImpD").close()});

  // ---------- add to inventory (shared by paste + screenshot) ----------
  function applyInv(list,replace){
    const b=snap(),cnt=list.filter(f=>I[f.id]&&f.n>0).length;
    if(replace)S.have={};
    list.forEach(f=>{if(I[f.id]&&f.n>0)S.have[f.id]=(replace?0:(S.have[f.id]||0))+f.n});
    drawGrid2();plan();
    toast(replace?`Inventory replaced (${cnt} item${cnt==1?"":"s"}).`:`Added ${cnt} item${cnt==1?"":"s"}.`,b);
  }

  // ---------- paste a list ----------
  let pfound=[],pmiss=[];
  function pasteDraw(){
    const r=BBParse.parseText($("ivpText").value);pfound=r.found;pmiss=r.miss;
    $("ivpCount").textContent="Found "+pfound.length+(pfound.length==1?" item":" items");
    $("ivpSum").textContent=pfound.length?pfound.reduce((a,b)=>a+b.n,0).toLocaleString()+" pieces":"";
    $("ivpPrev").innerHTML=(pfound.length?pfound.map(f=>`<div class="row">${icon(I[f.id])}<div class="t">${esc(I[f.id].name)}</div><b>${f.n}</b></div>`).join(""):`<p class="empty">${$("ivpText").value.trim()?"Nothing recognised yet.":"Your items show up here as you paste."}</p>`)
      +(pmiss.length?`<div class="plmiss"><b>Not recognised (${pmiss.length}):</b><br>${pmiss.map(esc).join("<br>")}</div>`:"");
    $("ivpAdd").disabled=$("ivpReplace").disabled=!pfound.length;
  }
  function openPaste(){$("ivPaste").showModal();pasteDraw();$("ivpText").focus()}
  $("ivpText").oninput=pasteDraw;
  $("ivpClose").onclick=$("ivpCancel").onclick=()=>$("ivPaste").close();
  $("ivpAdd").onclick=()=>{applyInv(pfound,false);$("ivpText").value="";$("ivPaste").close()};
  $("ivpReplace").onclick=()=>{applyInv(pfound,true);$("ivpText").value="";$("ivPaste").close()};
  const readTxt=f=>{if(!f)return;const r=new FileReader();r.onload=()=>{$("ivpText").value=($("ivpText").value?$("ivpText").value+"\n":"")+r.result;pasteDraw()};r.readAsText(f)};
  $("ivpFile").onchange=e=>{readTxt(e.target.files[0]);e.target.value=""};
  $("ivPaste").addEventListener("click",e=>{if(e.target==$("ivPaste"))$("ivPaste").close()});
  $("ivPaste").addEventListener("dragover",e=>e.preventDefault());
  $("ivPaste").addEventListener("drop",e=>{e.preventDefault();readTxt(e.dataTransfer.files&&e.dataTransfer.files[0])});

})();

;(function(){const b=document.body;b.classList.add("boot");setTimeout(()=>b.classList.remove("boot"),1400)})();
