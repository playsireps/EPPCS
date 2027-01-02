/* EPPCS 5.17 – Mon suivi : pour chaque question du programme, 5 étapes à valider.
   1 cours lu ; 2 documents lus ; 3 recherches personnelles (3 au moins, complètes, différentes du cours) ; 4 fiche complétée ; 5 fiche envoyée.
   La question est validée quand les 5 étapes le sont ; l'AQ, quand toutes ses questions le sont.
   Dans S.fiches[id] : lu = date ; docs = {adresse:{o:ouvert le, l:lu le}} ; env = {le, h}.
   Emilie BIDAULT et Quentin DELISLE */
ELEVE_VIEWS.push("e-suivi");
const SU_MIN=3, SU_MOTS=30, SU_PC=3, SU_ET=["Cours lu","Documents lus","Recherches","Fiche complétée","Fiche envoyée"];
const SU_FAIRE=["lire le cours","lire les documents","trouver 3 recherches","compléter la fiche","envoyer la fiche"];
const suV=f=>(S.fiches||{})[f.id]||{};
const SU_VIDE=new Set("les des une dans pour avec sur par aux ses son est que qui the and article page site internet www http https fichier pdf video".split(" "));
const suMots=x=>[...new Set(norm(String(x||"").replace(/<[^>]*>/g," ")).replace(/[^a-z0-9]+/g," ").split(" ").filter(w=>w.length>2&&!SU_VIDE.has(w)&&!/^(19|20)\d\d$/.test(w)))];
const suUrl=x=>String(x||"").toLowerCase().replace(/^https?:\/\//,"").replace(/^www\./,"").replace(/[?#].*$/,"").replace(/\/$/,"");
/* une source est « du cours » si presque tous ses mots sont dans une source ou un document de la fiche */
function suDuCours(f,s){ const M=suMots(s), u=(String(s).match(/https?:\/\/\S+/)||[])[0]; if(u&&f.plus.some(p=>suUrl(p[1])===suUrl(u))) return true; if(M.length<2) return false;
  return [...f.src,...f.plus.map(p=>p[0])].some(x=>{ const R=new Set(suMots(x)); return M.filter(w=>R.has(w)).length/M.length>=.75; }); }
/* état de chaque recherche : "" = vide, ok = complète, sinon ce qu'il faut corriger */
function suRech(f,v){ const vus=[]; return (v.rech||[]).map(r=>{ const a=fiNet(r.a), s=fiNet(r.s), y=fiNet(r.y); if(!a&&!s&&!y) return {e:""}; const m=[];
    if(a.split(/\s+/).filter(Boolean).length<4) m.push("la citation ou l’idée"); if(suMots(s).length<2) m.push("l’auteur et le titre"); if(!/(19|20)\d\d/.test(y)) m.push("l’année");
    if(m.length) return {e:"non",t:"Il manque : "+m.join(", ")+"."}; if(suDuCours(f,s)) return {e:"non",t:"Cette source est déjà dans le cours : cherches-en une autre."};
    const k=suMots(s).sort().join(" "); if(vus.includes(k)) return {e:"non",t:"Tu as déjà cité cette source."}; vus.push(k); return {e:"ok",t:"Recherche complète"}; }); }
const suEmp=v=>{ let h=5381; const s=JSON.stringify([v.syn,(v.rech||[]).filter(r=>r.a||r.s||r.y).map(r=>[r.a,r.s,r.y]),v.xc,v.xv,v.xr,v.xs,v.xl,v.xp,(v.cles||[]).filter(Boolean),...[Object.values(v.docs||{}).flatMap(d=>(d.c||[]).filter(Boolean))].filter(x=>x.length)].map(x=>x||"")); for(let i=0;i<s.length;i++) h=(h*33^s.charCodeAt(i))>>>0; return h; };
function suEtat(f){ const v=suV(f), D=v.docs||{}, nd=f.plus.filter(p=>(D[p[1]]||{}).l).length, nr=suRech(f,v).filter(r=>r.e==="ok").length, m=[], mots=String(v.syn||"").trim().split(/\s+/).filter(Boolean).length, pc=(v.cles||[]).filter(x=>fiNet(x)).length, x=fiManque(v);
  if(mots<SU_MOTS) m.push(mots?`synthèse (${mots} mots sur ${SU_MOTS})`:"synthèse"); if(x.length) m.push("expérience personnelle"); if(pc<SU_PC) m.push(`points clés (${pc} sur ${SU_PC})`);
  const E=[{ok:!!v.lu,t:v.lu?"le "+fiJour(v.lu):"à lire"},{ok:nd===f.plus.length,t:`${nd} sur ${f.plus.length}`},{ok:nr>=SU_MIN,t:`${nr} sur ${SU_MIN}`},{ok:!m.length,t:m.length?"manque : "+m.join(", "):"complète"},{ok:!!v.env,t:v.env?(v.env.h!==suEmp(v)?"modifiée depuis l’envoi":"le "+fiJour(v.env.le)):"à envoyer",mod:!!v.env&&v.env.h!==suEmp(v)}];
  return {E,n:E.filter(e=>e.ok).length,ok:E.every(e=>e.ok)}; }
const suAq=k=>{ const L=FICHES.filter(f=>f.aq===k); return {n:L.filter(f=>suEtat(f).ok).length,t:L.length}; };
const suCoche=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.500 4.500L19 7.500"/></svg>`;
const suPts=e=>`<span class="su-pts" role="img" aria-label="${e.n} étapes sur 5">${e.E.map(x=>`<i class="${x.ok?x.mod?"mod":"ok":""}"></i>`).join("")}</span>`;
const suReste=e=>e.ok?"Validée":"Reste : "+SU_ET.filter((_,i)=>!e.E[i].ok).map(x=>x.toLowerCase()).join(", ");

/* ---------- Sur la fiche ---------- */
function suBande(f){ const e=suEtat(f); return `<nav class="su-b ${e.ok?"fini":""}" aria-label="Mon suivi de cette question"><b>${e.ok?"Question validée !":`${e.n} étape${e.n>1?"s":""} sur 5. <span>Prochaine étape : ${SU_FAIRE[e.E.findIndex(x=>!x.ok)]}.</span>`}</b><ol>${e.E.map((x,i)=>`<li><button type="button" data-su="et" data-i="${i}" class="${x.ok?x.mod?"mod":"ok":""}"><i>${x.ok?suCoche:i+1}</i><span>${SU_ET[i]}<small>${x.t}</small></span></button></li>`).join("")}</ol></nav>`; }
function suDocs(f){ const D=suV(f).docs||{}; return `<section class="fi-b su-d" id="su-docs"><h2>${fiSvg("livre")}Les documents à lire<small>${f.plus.filter(p=>(D[p[1]]||{}).l).length} sur ${f.plus.length}</small></h2><ul>${f.plus.map(([t,u],n)=>{ const d=D[u]||{}; return `<li><a href="${esc(u)}" target="_blank" rel="noopener" data-su="ouvre" data-i="${n}">${t}</a><button type="button" class="btn su-l ${d.l?"ok":""}" data-su="lu" data-i="${n}" aria-pressed="${!!d.l}" ${d.o||d.l?"":"disabled"}>${d.l?suCoche+"Lu":"Je l’ai lu"}</button></li>`; }).join("")}</ul><p class="hint">Ouvre un document, lis-le, puis touche « Je l’ai lu ».</p></section>`; }
const suCours=f=>{ const v=suV(f); return `<section class="su-c ${v.lu?"ok":""}"><div><h2>${v.lu?"Tu as lu ce cours":"As-tu lu tout le cours ?"}</h2><p>${v.lu?`Le ${fiJour(v.lu)}. Relis-le avant une évaluation, puis teste-toi.`:"Relis les 3 idées, les colonnes, le schéma et les encadrés."}</p></div><button type="button" class="btn ${v.lu?"":"green"}" data-su="cours">${v.lu?"Annuler":"J’ai lu le cours"}</button></section>`; };
const suFiche0=EXTRA_VIEWS["e-fiche"];
EXTRA_VIEWS["e-fiche"]=function(){ suFiche0(); if(!fiEl()||ui.view!=="e-fiche") return; const F=ui.fi||{}, f=fiPar(F.id), h=$("#main .fi-h"); if(!f||!h) return; h.insertAdjacentHTML("afterend",`<div id="su-bande">${suBande(f)}</div>`);
  if(F.on==="recto"){ const o=$("#fi-hote"); if(o) o.insertAdjacentHTML("afterend",suCours(f)+suDocs(f)); }
  if(F.on==="verso"){ const p=$("#main .fi-b"); if(p) p.outerHTML=suDocs(f); suVerso(f); }
  if(F.on==="envoi"&&F.nom){ const v=fiV(f.id), k=suEmp(v); if(!v.env||v.env.h!==k){ v.env={le:todayKey(),h:k}; persist(); } $("#su-bande").innerHTML=suBande(f); } };
/* pendant la saisie : l'état de chaque recherche et la bande se mettent à jour sans perdre le curseur */
function suVerso(f){ const v=suV(f), R=suRech(f,v), L=$$("#main .fi-r"); L.forEach((x,n)=>{ let p=x.nextElementSibling; if(!p||!p.classList.contains("su-r")){ p=document.createElement("p"); x.after(p); } const r=R[n]||{e:""}; p.className="su-r "+r.e; p.innerHTML=r.e==="ok"?suCoche+r.t:r.t||""; });
  const h=$("#su-nr"); if(h) h.textContent=`${R.filter(r=>r.e==="ok").length} sur ${SU_MIN} complètes`; const b=$("#su-bande"); if(b) b.innerHTML=suBande(f); }
document.addEventListener("input",e=>{ if(e.target.dataset&&e.target.dataset.fi&&ui.fi&&ui.view==="e-fiche"){ const f=fiPar(ui.fi.id); if(f) suVerso(f); } });

/* ---------- Mon suivi : toutes les questions ---------- */
function suRender(){ const A=[...new Set(FICHES.map(f=>f.aq))], T=FICHES.filter(f=>suEtat(f).ok).length;
  $("#main").innerHTML=v5Barre("","Mon suivi")+`<div class="su-t"><p><b>${T}</b> question${T>1?"s":""} validée${T>1?"s":""} sur ${FICHES.length}</p><span class="su-j"><i style="width:${T/FICHES.length*100}%"></i></span></div>
    <p class="hint">Une question est validée quand les 5 étapes sont faites. Touche une case pour y aller.</p><p class="su-leg">${SU_ET.map((x,i)=>`<span><b>${i+1}</b> ${x}</span>`).join("")}</p>
    ${A.map(k=>{ const a=suAq(k), L=FICHES.filter(f=>f.aq===k); return `<section class="su-aq"><h2>${fiNomAq(k)}<small class="${a.n===a.t?"ok":""}">${a.n===a.t?"AQ validé":`${a.n} sur ${a.t}`}</small></h2><div class="su-tab" role="table" aria-label="${fiNomAq(k)}"><div role="row" class="su-th"><span role="columnheader">Question</span>${SU_ET.map(x=>`<span role="columnheader">${x}</span>`).join("")}</div>
      ${L.map(f=>{ const e=suEtat(f); return `<div role="row" class="${e.ok?"fini":""}"><span role="cell"><b>${f.q}. ${f.titre}</b></span>${e.E.map((x,i)=>`<span role="cell"><button type="button" data-su="va" data-f="${f.id}" data-i="${i}" class="${x.ok?x.mod?"mod":"ok":""}" aria-label="${SU_ET[i]} : ${x.ok?"fait":x.t}">${x.ok?suCoche:""}<em>${i+1}</em><small>${x.ok&&!x.mod?"fait":i===3&&!x.ok?"à compléter":x.t}</small></button></span>`).join("")}</div>`; }).join("")}</div></section>`; }).join("")}`; }
EXTRA_VIEWS["e-suivi"]=suRender;
const suSec0=v5Section; v5Section=function(){ return ui.view==="e-suivi"?"ressources":suSec0(); };
FI_RET["e-suivi"]="Retour à mon suivi";

function suAller(f,i){ const on=i===0?"recto":i===4?"envoi":i===1?(ui.fi||{}).id===f.id&&ui.view==="e-fiche"&&ui.fi.on==="verso"?"verso":"recto":"verso"; if(on==="envoi"&&fiVide((S.fiches||{})[f.id])){ toast("Complète d’abord ton verso."); return fiOuvrir(f.id,"verso"); } fiOuvrir(f.id,on);
  const c=i===1?"#su-docs":i===2?"#su-rech":i===3?".fi-car":""; if(c) setTimeout(()=>{ const x=$(c); if(x) x.scrollIntoView({block:"center",behavior:"smooth"}); },60); }
document.addEventListener("click",e=>{ const b=e.target.closest("[data-su]"); if(!b) return; const a=b.dataset.su, i=+b.dataset.i;
  if(a==="suivi"){ go("e-suivi"); return window.scrollTo(0,0); } if(a==="va") return suAller(fiPar(b.dataset.f),i);
  const f=fiPar((ui.fi||{}).id); if(!f) return; const v=fiV(f.id), D=v.docs||(v.docs={}), u=(f.plus[i]||[])[1];
  if(a==="et") return suAller(f,i);
  if(a==="cours"){ if(v.lu) delete v.lu; else { v.lu=todayKey(); toast("Cours lu. Passe aux documents."); } }
  else if(a==="ouvre"){ (D[u]||(D[u]={})).o=todayKey(); persist(); return setTimeout(()=>keepScroll(render),50); }
  else if(a==="lu"){ const d=D[u]||(D[u]={}); if(d.l) delete d.l; else if(ciBonnes(f,D,u).length) d.l=todayKey(); else return toast("Recopie d’abord une citation du document."); }
  persist(); keepScroll(render); });

/* ---------- Le suivi part avec la fiche ---------- */
const suResume=f=>{ const e=suEtat(f), v=suV(f); return [v.lu?1:0,f.plus.filter(p=>((v.docs||{})[p[1]]||{}).l).length,suRech(f,v).filter(r=>r.e==="ok").length,e.E[3].ok?1:0]; };
const suLu=(r,court)=>{ const f=fiPar(r.f), s=r.d&&r.d.su; if(!f||!Array.isArray(s)) return court?"–":""; const L=[[s[0],s[0]?"cours lu":"cours non lu"],[s[1]>=f.plus.length,`documents ${s[1]}/${f.plus.length}`],[s[2]>=SU_MIN,`recherches ${s[2]}/${SU_MIN}`],[s[3],s[3]?"fiche complète":"fiche incomplète"]];
  return `<span class="su-e">${L.map(([ok,t])=>`<i class="${ok?"ok":""}">${t}</i>`).join("")}</span>`; };
