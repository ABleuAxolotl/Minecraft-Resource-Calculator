// ---- Upload an inventory screenshot: shared by the Item board (adds to the Build list) and Your Inventory ----
(function(){
  if(!document.getElementById("ivShot"))return;
  const esc=s=>String(s).replace(/[<>&"]/g,"");
  // ---------- screenshot import ----------
  // 1) find the inventory slots (Minecraft draws a dark #373737 line along the top of every slot), 2) read the stack count (white 5x7 digits),
  // 3) match the icon in the slot with the textures (12x12 colour signatures from js/icon-sigs.js). You review everything before it is added.
  const DIGITS={0:[".###.","#...#","#..##","#.#.#","##..#","#...#",".###."],1:["..#..",".##..","..#..","..#..","..#..","..#..",".###."],
    2:[".###.","#...#","....#","...#.","..#..",".#...","#####"],3:[".###.","#...#","....#","..##.","....#","#...#",".###."],
    4:["...#.","..##.",".#.#.","#..#.","#####","...#.","...#."],5:["#####","#....","####.","....#","....#","#...#",".###."],
    6:["..##.",".#...","#....","####.","#...#","#...#",".###."],7:["#####","....#","...#.","..#..",".#...",".#...",".#..."],
    8:[".###.","#...#","#...#",".###.","#...#","#...#",".###."],9:[".###.","#...#","#...#",".####","....#","...#.",".##.."]};
  // The newer Minecraft font draws some digits differently (the 4 has its stem in the last column). Variants are tried too, the closest one wins.
  const ALT={4:[["...##","..#.#",".#..#","#...#","#####","....#","....#"]]};
  const VARS=[];Object.keys(DIGITS).forEach(d=>VARS.push([d,DIGITS[d]]));Object.keys(ALT).forEach(d=>ALT[d].forEach(g=>VARS.push([d,g])));
  // each digit trimmed to its ink columns, as a list of 7 row-bitstrings
  const GLY=Object.keys(DIGITS).map(k=>{const rows=DIGITS[k];let c0=5,c1=-1;rows.forEach(r=>{for(let i=0;i<5;i++)if(r[i]=="#"){c0=Math.min(c0,i);c1=Math.max(c1,i)}});
    return{d:k,w:c1-c0+1,rows:rows.map(r=>r.slice(c0,c1+1))}});
  let sigs=null,cands=null,sigPromise=null;
  function loadSigs(){
    if(sigPromise)return sigPromise;
    sigPromise=new Promise((res,rej)=>{
      if(window.BB_SIGS)return res();
      const sc=document.createElement("script");sc.src="js/icon-sigs.js";sc.onload=()=>res();sc.onerror=()=>{sigPromise=null;rej(new Error("Could not load js/icon-sigs.js"))};document.head.appendChild(sc);
    }).then(()=>{
      const N=BB_SIGS.n,dec=b=>{const t=atob(b),u=new Uint8Array(t.length);for(let i=0;i<t.length;i++)u[i]=t.charCodeAt(i);return u};
      cands=[];const seen=new Set();
      Object.keys(I).forEach(id=>{const it=I[id];if(id.startsWith("__")||isMob(id)||!it.img||seen.has(it.img))return;const b=BB_SIGS.s[it.img];if(!b)return;seen.add(it.img);cands.push({id,sig:dec(b)})});
    });
    return sigPromise;
  }
  function pixelsOf(img){const W=img.naturalWidth||img.width,H=img.naturalHeight||img.height,c=document.createElement("canvas");c.width=W;c.height=H;const g=c.getContext("2d",{willReadFrequently:true});g.drawImage(img,0,0);return{W,H,D:g.getImageData(0,0,W,H).data}}
  function findSlots(W,H,D){
    const dark=i=>{const r=D[i],g=D[i+1],b=D[i+2];return Math.abs(r-55)<=16&&Math.abs(g-55)<=16&&Math.abs(b-55)<=16};
    const runs=[],hist={};
    for(let y=0;y<H;y++){let x=0;while(x<W){if(dark((y*W+x)*4)){let x0=x;while(x<W&&dark((y*W+x)*4))x++;const len=x-x0;if(len>=10&&len<=W/2){runs.push({x:x0,y,len});hist[len]=(hist[len]||0)+1}}else x++}}
    if(!runs.length)return null;
    // The slot edge is usually the most common dark run, but text and scenery around a chest (video or tutorial pictures)
    // make many short runs. So try several run lengths and keep the one that gives the most real slots.
    const score=l=>(hist[l-1]||0)+hist[l]+(hist[l+1]||0);
    const lens=[];Object.keys(hist).map(Number).sort((a,b)=>score(b)*b-score(a)*a).forEach(l=>{if(lens.length<12&&!lens.some(m=>Math.abs(m-l)<=2))lens.push(l)});
    let pick=null;
    for(const L of lens){const r=slotsFor(W,H,D,runs,L);if(r.slots.length&&(!pick||r.slots.length*r.L>pick.slots.length*pick.L))pick=r}
    return pick?fillGrid(W,H,D,pick):{slots:[],s:0,L:0};
  }
  function slotsFor(W,H,D,runs,L){
    let top=runs.filter(r=>Math.abs(r.len-L)<=1);
    // keep only the first row of a thick (scaled) line
    const key=new Set(top.map(r=>r.x+","+r.y));top=top.filter(r=>!key.has(r.x+","+(r.y-1)));
    // GUI scale from the distance between neighbouring slots on one row (18 units); fall back to run length / 17
    const rows={};top.forEach(r=>{(rows[r.y]=rows[r.y]||[]).push(r.x)});const dh={};
    for(const y in rows){const xs=rows[y].sort((a,b)=>a-b);for(let i=1;i<xs.length;i++){const d=xs[i]-xs[i-1];if(d>=L*0.9&&d<=L*1.25)dh[d]=(dh[d]||0)+1}}
    let pitch=0,pb=0;for(const k in dh){if(dh[k]>pb){pb=dh[k];pitch=+k}}
    let s=pitch?pitch/18:L/17;if(Math.abs(s-Math.round(s))<0.08)s=Math.round(s);
    if(s<1||s>16||Math.abs(L-17*s)>Math.max(3,s*1.6))s=L/17;
    if(s<1||s>16)return{slots:[],s,L};
    // a real slot also has a dark line down its left edge and a white line along its bottom edge (ignores dark/white spots inside item icons)
    const real=r=>{let d=0,w=0;for(let k=1;k<=8;k++){const p=sample(D,W,H,r.x+s*.5,r.y+(k+.5)*s);if(p&&p[0]<100&&p[1]<100&&p[2]<100)d++;
      if(k<=4){const q=sample(D,W,H,r.x+(k+.5)*s,r.y+17.5*s);if(q&&q[0]>212&&q[1]>212&&q[2]>212)w++}} // the bottom line is only checked near the top-left: stack counts are drawn over the rest
      return d>=7&&(w>=3||d==8)};
    const good=top.filter(real).sort((a,b)=>a.y-b.y||a.x-b.x),uniq=[];
    good.forEach(r=>{if(!uniq.some(q=>Math.abs(q.x-r.x)<=s*3&&Math.abs(q.y-r.y)<=s*3))uniq.push(r)}); // a noisy (blurry or compressed) line can be found twice
    return{slots:uniq.map(r=>({x:r.x+s,y:r.y+s})),s,L};
  }
  // Slots sit on a regular grid: line them up exactly and add any slot whose edge was hidden by an icon or blurred
  function fillGrid(W,H,D,f){
    const groups=[],p0=18*f.s,near=v=>Math.abs(v-Math.round(v))<.12;
    f.slots.forEach(a=>{let g=groups.find(g=>near((a.x-g[0].x)/p0)&&near((a.y-g[0].y)/p0));if(g)g.push(a);else groups.push([a])});
    const main=groups.reduce((a,b)=>b.length>a.length?b:a);
    let num=0,den=0;main.forEach(a=>{for(const k of["x","y"]){const n=Math.round((a[k]-main[0][k])/p0);num+=n*(a[k]-main[0][k]);den+=n*n}});
    const px=den?num/den:p0,s=px/18,out=[];
    const darkAt=(x,y)=>{const p=sample(D,W,H,x,y);return p&&p[0]<105&&p[1]<105&&p[2]<105};
    groups.forEach(g=>{
      const ij=g.map(a=>[Math.round((a.x-g[0].x)/px),Math.round((a.y-g[0].y)/px)]);
      const x0=g.reduce((t,a,k)=>t+a.x-ij[k][0]*px,0)/g.length,y0=g.reduce((t,a,k)=>t+a.y-ij[k][1]*px,0)/g.length;
      const is=ij.map(v=>v[0]),js=ij.map(v=>v[1]);
      for(let j=Math.min(...js);j<=Math.max(...js);j++)for(let i=Math.min(...is);i<=Math.max(...is);i++){
        const x=x0+i*px,y=y0+j*px;
        let l=0,t=0;for(let k=1;k<=14;k++){if(darkAt(x-s*.5,y+(k+.5)*s))l++;if(darkAt(x+(k+.5)*s,y-s*.5))t++}
        if((ij.some(v=>v[0]==i&&v[1]==j)||l>=10||t>=10)&&!out.some(q=>Math.abs(q.x-x)<px/2&&Math.abs(q.y-y)<px/2))out.push({x,y});
      }});
    return{slots:out,s,L:f.L};
  }
  const sample=(D,W,H,x,y)=>{x=Math.round(x);y=Math.round(y);if(x<0||y<0||x>=W||y>=H)return null;const i=(y*W+x)*4;return[D[i],D[i+1],D[i+2]]};
  function countAt(W,H,D,ox,oy,s,th){
    // The stack count is drawn at a fixed place: right-aligned, each digit takes 6 units (5 ink + 1 gap), rows 9..15 of the slot.
    // Digits are white with a dark shadow one unit down-right. For 1..4 digits, compare each cell with the digit bitmaps.
    const U=16,rows=[];
    for(let v=9;v<=15;v++){const row=[];for(let u=0;u<U;u++){
      const p=sample(D,W,H,ox+(u+.5)*s,oy+(v+.5)*s),q=sample(D,W,H,ox+(u+1.5)*s,oy+(v+1.5)*s);
      row.push(!!p&&p[0]>=th&&p[1]>=th&&p[2]>=th&&!!q&&(q[0]<135||(q[0]>=228&&q[1]>=228)))}rows.push(row)}
    const ink=(r,u)=>u>=0&&u<U&&rows[r][u]?1:0;
    const total=rows.reduce((a,r)=>a+r.filter(Boolean).length,0);
    let best={cost:1e9,n:0,digits:""};          // n = 0 digits: nothing is written, the stack is 1
    for(let n=1;n<=4;n++){
      const o0=17-6*n;let cost=0,txt="";
      for(let k=0;k<n;k++){const o=o0+6*k;let bd=null,bs=99;
        for(const [d,G] of VARS){let diff=0;for(let r=0;r<7;r++)for(let c=0;c<5;c++)if(ink(r,o+c)!=(G[r][c]=="#"?1:0))diff++;if(diff<bs){bs=diff;bd=d}}
        cost+=bs;txt+=bd}
      for(let r=0;r<7;r++)for(let u=0;u<Math.min(o0,U);u++)cost+=ink(r,u); // ink left of the digits means this is not the number
      if(cost<best.cost){best={cost,n,digits:txt}}}
    return{total,best};
  }
  // Pictures resized by a website or video are not pixel exact, so also try small shifts and a softer white
  function readCount(W,H,D,ox,oy,s){
    const exact=countAt(W,H,D,ox,oy,s,228);
    if(exact.best.cost<=2)return{n:Math.min(+exact.best.digits,9999),ok:true,digits:exact.best.n,cost:exact.best.cost};
    let hit=null,ink=exact.total;
    for(const th of[228,205])for(let dy=-1.5;dy<=1.5;dy+=.25)for(let dx=-1.25;dx<=1.25;dx+=.25){
      const r=countAt(W,H,D,ox+dx*s,oy+dy*s,s,th),score=r.best.cost+(Math.abs(dx)+Math.abs(dy))*.3;
      if(r.total>=8&&r.best.cost<=8&&r.best.cost<r.total*.4&&(!hit||score<hit.score))hit={score,b:r.best}}
    if(hit)return{n:Math.min(+hit.b.digits,9999),ok:hit.b.cost<=6,digits:hit.b.n,cost:hit.b.cost};
    if(exact.best.cost<exact.total)return{n:Math.min(+exact.best.digits,9999),ok:exact.best.cost<=6,digits:exact.best.n,cost:exact.best.cost}; // white icon behind the number
    return{n:1,ok:ink<=3,digits:0};
  }
  function slotSig(W,H,D,ox,oy,s){
    const N=BB_SIGS.n,sig=new Float32Array(N*N*3),sz=16*s;
    for(let cy=0;cy<N;cy++)for(let cx=0;cx<N;cx++){
      const x0=Math.floor(ox+cx*sz/N),x1=Math.max(x0+1,Math.floor(ox+(cx+1)*sz/N)),y0=Math.floor(oy+cy*sz/N),y1=Math.max(y0+1,Math.floor(oy+(cy+1)*sz/N));
      let r=0,g=0,b=0,n=0;for(let y=y0;y<y1&&y<H;y++)for(let x=x0;x<x1&&x<W;x++){const i=(y*W+x)*4;r+=D[i];g+=D[i+1];b+=D[i+2];n++}
      const k=(cy*N+cx)*3;if(n){sig[k]=r/n;sig[k+1]=g/n;sig[k+2]=b/n}
    }
    return sig;
  }
  function matchSig(sig,digits){
    const N=BB_SIGS.n,res=[];
    for(const c of cands){let d=0,w=0;
      for(let cy=0;cy<N;cy++)for(let cx=0;cx<N;cx++){const k=(cy*N+cx)*3,wt=(digits&&cy>=Math.floor(9*N/16)&&cx>=Math.floor((17-6*digits)*N/16))?0:(cx>=N/2&&cy>=N*.55)?.5:1;
        const dr=sig[k]-c.sig[k],dg=sig[k+1]-c.sig[k+1],db=sig[k+2]-c.sig[k+2];d+=wt*(dr*dr+dg*dg+db*db);w+=wt}
      res.push({id:c.id,d:Math.sqrt(d/w/3)})}
    res.sort((a,b)=>a.d-b.d);return res;
  }
  // best 6 matches, also trying the slot shifted a little and slightly larger or smaller
  function matchNear(W,H,D,ox,oy,s,digits){
    const best={};
    for(const z of[1,.94,1.06])for(const dy of[-.5,0,.5])for(const dx of[-.5,0,.5])
      matchSig(slotSig(W,H,D,ox+(dx+8*(1-z))*s,oy+(dy+8*(1-z))*s,s*z),digits).forEach(c=>{const d=c.d+(z!=1||dx||dy?.6:0);if(!(best[c.id]<=d))best[c.id]=d});
    return Object.keys(best).map(id=>({id,d:best[id]})).sort((a,b)=>a.d-b.d).slice(0,6);
  }
  function isEmpty(W,H,D,ox,oy,s){
    const px=[];for(let v=1.25;v<15;v+=.5)for(let u=1.25;u<15;u+=.5){const p=sample(D,W,H,ox+u*s,oy+v*s);if(p)px.push(p)}
    const mid=[0,1,2].map(k=>px.map(p=>p[k]).sort((a,b)=>a-b)[px.length>>1]);
    return px.filter(p=>Math.max(...[0,1,2].map(k=>Math.abs(p[k]-mid[k])))>30).length<px.length*.008;
  }
  function thumb(img,ox,oy,s){const c=document.createElement("canvas");c.width=c.height=48;const g=c.getContext("2d");g.imageSmoothingEnabled=false;
    try{g.drawImage(img,ox,oy,16*s,16*s,0,0,48,48)}catch(e){}return c.toDataURL()}
  async function analyze(img){
    await loadSigs();
    const {W,H,D}=pixelsOf(img),f=findSlots(W,H,D);
    if(!f||!f.slots.length)return{slots:[],s:0};
    const out=[];
    f.slots.sort((a,b)=>a.y-b.y||a.x-b.x).forEach(p=>{
      if(p.x+16*f.s>W+1||p.y+16*f.s>H+1)return;
      if(isEmpty(W,H,D,p.x,p.y,f.s))return;
      const cnt=readCount(W,H,D,p.x,p.y,f.s),m=matchNear(W,H,D,p.x,p.y,f.s,cnt.digits);
      out.push({x:p.x,y:p.y,thumb:thumb(img,p.x,p.y,f.s),cands:m,id:m[0].id,n:cnt.n,cok:cnt.ok,conf:m[0].d<22?"good":m[0].d<38?"ok":"low"});
    });
    const xs=f.slots.map(p=>p.x),ys=f.slots.map(p=>p.y),s2=f.s;
    return{slots:out,s:f.s,total:f.slots.length,W,H,box:{x0:Math.min(...xs),y0:Math.min(...ys),x1:Math.max(...xs)+16*s2,y1:Math.max(...ys)+16*s2}};
  }

  // ---------- screenshot dialog ----------
  const showCols=on=>{$("ivsCols").hidden=!on;$("ivsTools").hidden=!on};
  let shotSlots=[],shotUrl=null,shotDim=null;
  const names=()=>{const dl=$("ivNames");if(!dl.children.length)dl.innerHTML=Object.keys(I).filter(id=>!id.startsWith("__")&&!isMob(id)).map(id=>`<option value="${esc(I[id].name)}"></option>`).join("")};
  function openShot(){$("ivShot").showModal();names();if(!shotSlots.length)shotMsg("Upload, drop or paste (Ctrl+V) a screenshot of your Minecraft inventory, chest or shulker box. It works best with the default look at any GUI scale. You can fix anything before adding.")}
  function shotMsg(t,err){$("ivsMsg").textContent=t;$("ivsMsg").classList.toggle("err",!!err);}
  function drawBoxes(){
    if(!shotDim)return;const {W,H,s}=shotDim;fitShot();
    $("ivsBoxes").innerHTML=shotSlots.map((x,i)=>x.del?"":`<button type="button" class="shbox ${x.conf}${x.cok?"":" chk"}" data-box="${i}" aria-label="Slot ${i+1}" style="left:${x.x/W*100}%;top:${x.y/H*100}%;width:${16*s/W*100}%;height:${16*s/H*100}%"></button>`).join("");
  }
  // show just the inventory window (zoomed in) so slots are easy to compare; "Show whole screenshot" switches back
  function fitShot(){
    const d=shotDim,w=$("ivsWin"),n=$("ivsInner");if(!d||!w)return;
    if(d.full||!d.box){w.style.paddingTop=d.H/d.W*100+"%";n.style.cssText="left:0;top:0;width:100%";$("ivsZoom").textContent="Zoom to the inventory";return}
    const s=d.s,x0=Math.max(0,d.box.x0-12*s),y0=Math.max(0,d.box.y0-24*s),x1=Math.min(d.W,d.box.x1+12*s),y1=Math.min(d.H,d.box.y1+12*s),cw=x1-x0,ch=y1-y0;
    w.style.paddingTop=ch/cw*100+"%";
    n.style.cssText=`width:${d.W/cw*100}%;left:${-x0/cw*100}%;top:${-y0/ch*100}%`;
    $("ivsZoom").textContent="Show whole screenshot";
  }
  function hlBox(list,on){[].concat(list).forEach(i=>{const b=document.querySelector(`#ivsBoxes [data-box="${i}"]`);if(b)b.classList.toggle("hl",on)})}
  // Identical items (same matched item) share one card with their total; "Group identical items" off gives one card per slot.
  let shotGroup=true;
  function groups(){
    const live=[];shotSlots.forEach((x,i)=>{if(!x.del)live.push(i)});
    if(!shotGroup)return live.map(i=>[i]);
    const m=new Map();live.forEach(i=>{const k=shotSlots[i].id||("?"+i);if(!m.has(k))m.set(k,[]);m.get(k).push(i)});
    return [...m.values()];
  }
  const worst=g=>g.some(i=>shotSlots[i].conf=="low")?"low":g.some(i=>shotSlots[i].conf=="ok")?"ok":"good";
  function drawShot(){
    $("ivsAdd").disabled=$("ivsReplace").disabled=!shotSlots.some(x=>x.id&&x.n>0&&!x.del);
    const gs=groups();
    $("ivsGrid").innerHTML=gs.map(g=>{
      const x=shotSlots[g[0]],tot=g.reduce((a,i)=>a+shotSlots[i].n,0),bad=g.filter(i=>!shotSlots[i].cok).length,st=x.id?stackTxt(tot,x.id):"";
      return `<div class="shc ${worst(g)}${bad?" chk":""}" data-s="${g.join(",")}">
      <div class="shpair"><img class="shth" src="${x.thumb}" alt="Your screenshot">${g.length>1?`<span class="shmore" title="${g.length} slots">×${g.length}</span>`:""}<span aria-hidden="true">→</span>${x.id?icon(I[x.id]):""}</div>
      <b>${x.id?esc(I[x.id].name):"Unknown"}</b>${g.length>1?`<small class="hint" style="margin:0">${g.length} slots, total below</small>`:""}
      <label class="shn">${g.length>1?"Total":"Amount"} <input type="number" min="0" value="${tot}" data-n="1"></label>
      ${st?`<small class="shst">${esc(st)}</small>`:""}
      ${bad?`<small class="warn">${g.length>1?`Could not read ${bad} of ${g.length} amounts. Turn off grouping to check each slot.`:"Could not read the amount. Please check."}</small>`:""}
      <div class="shalt">${x.cands.slice(0,5).map(c=>`<button type="button" class="alt${c.id==x.id?" on":""}" data-alt="${c.id}" title="${esc(I[c.id].name)}">${icon(I[c.id])}</button>`).join("")}</div>
      <input class="shother" list="ivNames" placeholder="Other item…" data-other="1" aria-label="Choose another item">
      <button class="x shx" type="button" data-del="1" aria-label="Remove">×</button></div>`}).join("");
    drawBoxes();
    const k=shotSlots.filter(x=>!x.del);
    $("ivsCount").textContent=k.length?(gs.length<k.length?`${k.length} slots found in ${gs.length} groups. Check each one, then add.`:`${k.length} slot${k.length==1?"":"s"} found. Check each one, then add.`):"";
  }
  async function handleImage(file){
    if(!file||!/^image\//.test(file.type)){shotMsg("That file is not an image.",true);return}
    shotMsg("Reading your screenshot…");$("ivsGrid").innerHTML="";showCols(false);shotSlots=[];shotDim=null;$("ivsAdd").disabled=$("ivsReplace").disabled=true;
    if(shotUrl)URL.revokeObjectURL(shotUrl);const url=shotUrl=URL.createObjectURL(file),img=new Image();
    try{
      await new Promise((ok,no)=>{img.onload=ok;img.onerror=()=>no(new Error("The image could not be opened."));img.src=url});
      const r=await analyze(img);
      if(!r.slots.length){shotMsg(r.s?"The slots look empty. Try a screenshot with items in it.":"No inventory slots were found. Use a screenshot of the inventory screen in the default look, not zoomed or cropped, or paste a list instead.",true);return}
      shotSlots=r.slots;shotDim={W:r.W,H:r.H,s:r.s,box:r.box,full:false};$("ivsImg").src=url;showCols(true);shotMsg(`GUI scale ×${+r.s.toFixed(2)}. ${r.slots.length} filled slot${r.slots.length==1?"":"s"} of ${r.total}.`);drawShot();
    }catch(e){shotMsg(e.message||"Something went wrong reading the screenshot.",true)}
    finally{if(!shotSlots.length&&shotUrl===url){URL.revokeObjectURL(url);shotUrl=null}}
  }
  $("ivsFile").onchange=e=>{handleImage(e.target.files[0]);e.target.value=""};
  $("ivShot").addEventListener("dragover",e=>{e.preventDefault();$("ivShot").classList.add("drop")});
  ["dragleave","drop"].forEach(ev=>$("ivShot").addEventListener(ev,e=>{e.preventDefault();$("ivShot").classList.remove("drop")}));
  $("ivShot").addEventListener("drop",e=>handleImage(e.dataTransfer.files&&e.dataTransfer.files[0]));
  document.addEventListener("paste",e=>{if(!$("ivShot").open)return;const it=[...(e.clipboardData&&e.clipboardData.items||[])].find(x=>x.type.startsWith("image/"));if(it){e.preventDefault();handleImage(it.getAsFile())}});
  $("ivsClose").onclick=$("ivsCancel").onclick=()=>$("ivShot").close();
  const cardList=t=>{const c=t.closest&&t.closest(".shc");return c?c.dataset.s.split(",").map(Number):null};
  $("ivShot").addEventListener("click",e=>{
    const t=e.target;if(t==$("ivShot"))return $("ivShot").close();
    const alt=t.closest("[data-alt]");if(alt){cardList(alt).forEach(i=>{shotSlots[i].id=alt.dataset.alt});drawShot();return}
    const del=t.closest("[data-del]");if(del){cardList(del).forEach(i=>{shotSlots[i].del=true});drawShot();return}
  });
  $("ivsGrid").addEventListener("change",e=>{
    const t=e.target,g=cardList(t);if(!g)return;
    if(t.dataset.n!=null){const v=Math.max(0,Math.floor(+t.value)||0);g.forEach((i,k)=>{shotSlots[i].n=k?0:v;shotSlots[i].cok=true});drawShot()} // a group's total sits on its first slot
    else if(t.dataset.other!=null){const id=BBParse.find(t.value);if(id&&!isMob(id)){const x=shotSlots[g[0]];if(!x.cands.some(c=>c.id==id))x.cands.unshift({id,d:0});g.forEach(i=>{shotSlots[i].id=id;shotSlots[i].cands=x.cands});drawShot()}else t.value=""}
  });
  $("ivsGroup").onchange=e=>{shotGroup=e.target.checked;drawShot()};
  function shotList(){const m={};shotSlots.forEach(x=>{if(x.del||!x.id||!(x.n>0))return;m[x.id]=(m[x.id]||0)+x.n});return Object.keys(m).map(id=>({id,n:m[id]}))}
  function shotReset(){shotSlots=[];shotDim=null;$("ivsGrid").innerHTML="";$("ivsBoxes").innerHTML="";showCols(false);$("ivsImg").removeAttribute("src");if(shotUrl){URL.revokeObjectURL(shotUrl);shotUrl=null}}
  $("ivsAdd").onclick=()=>{BBShot.apply(shotList(),false);shotReset();$("ivShot").close()};
  $("ivsReplace").onclick=()=>{BBShot.apply(shotList(),true);shotReset();$("ivShot").close()};
  $("ivsZoom").onclick=()=>{if(shotDim){shotDim.full=!shotDim.full;fitShot()}};
  // hover or focus a slot card to see where it is in the screenshot; click a box in the screenshot to jump to its card
  const cardOf=cardList;
  $("ivsGrid").addEventListener("mouseover",e=>{const i=cardOf(e.target);if(i!=null)hlBox(i,true)});
  $("ivsGrid").addEventListener("mouseout",e=>{const i=cardOf(e.target);if(i!=null)hlBox(i,false)});
  $("ivsGrid").addEventListener("focusin",e=>{const i=cardOf(e.target);if(i!=null)hlBox(i,true)});
  $("ivsGrid").addEventListener("focusout",e=>{const i=cardOf(e.target);if(i!=null)hlBox(i,false)});
  $("ivsBoxes").addEventListener("click",e=>{const b=e.target.closest("[data-box]");if(!b)return;const c=[...document.querySelectorAll("#ivsGrid .shc")].find(c=>c.dataset.s.split(",").includes(b.dataset.box));
    if(c){c.scrollIntoView({block:"nearest"});c.classList.add("flash");setTimeout(()=>c.classList.remove("flash"),900)}});
  window.BBShot={analyze,findSlots,readCount,open:openShot,apply:null}; // each page sets apply(list, replace)

  // Item board: the found items go into the Build list
  const btn=document.getElementById("shotOpen");
  if(btn){btn.onclick=openShot;
    BBShot.apply=(list,replace)=>{if(replace){S.list={};S.done={}}
      list.forEach(f=>{if(I[f.id]&&f.n>0)S.list[f.id]=(S.list[f.id]||0)+f.n});refresh()}}
})();
