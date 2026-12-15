/* Two-row plan toolbar: moves existing controls (their handlers stay attached). Load after plan-plus.js. */
(function(){
const el=id=>document.getElementById(id),menu=el("ppMenu"),ph=document.querySelector("#plan .ph"),wrap=el("planQ")&&el("planQ").closest(".sgwrap");
if(!menu||!ph||!wrap)return;
ph.querySelector(".seg").after(wrap);
ph.append(el("ppFull"),menu.parentElement);
["ppPlans","copyP","ppCompact","ppInfo"].reverse().forEach(id=>{const x=el(id);if(!x)return;if(id!=="ppPlans")x.classList.add("mi");menu.prepend(x)});
el("ppInfo").textContent="Show help";
el("sl1").insertBefore(document.querySelector("#plan .fuelsel"),el("invStat"));
if(el("dhSel"))el("sl1").insertBefore(el("dhSel"),document.querySelector("#plan .fuelsel"));
/* the inventory status is a switch: it flips the same setting as the one in the top bar */
el("invStat").addEventListener("click",e=>{const s=el("ivUse");if(s){e.preventDefault();s.click()}});
el("invStat").title="Turn your inventory on or off";
})();
