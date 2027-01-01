/* EPPCS 5.19 – Deux fenêtres ouvertes ne s'écrasent plus, et l'appareil enseignant garde des copies de secours.
   Les copies restent sur l'appareil (8 au plus, 30 jours). Elles ne contiennent pas le travail personnel qu'un élève fait sur une tablette prêtée.
   Emilie BIDAULT et Quentin DELISLE */
const SC_MAX=8, SC_JOURS=30, SC_ELEVE=["fiches","trainings","vtFree","expPerso","enMoi","trSauve","fiDer","evEnv"];
const scBase=()=>new Promise((ok,non)=>{ const r=indexedDB.open("eppcs-secours",1); r.onupgradeneeded=()=>r.result.createObjectStore("copies",{keyPath:"id",autoIncrement:true}); r.onsuccess=()=>ok(r.result); r.onerror=()=>non(r.error); });
async function scFaire(mode,f){ const b=await scBase(); try{ return await new Promise((ok,non)=>{ const t=b.transaction("copies",mode), q=f(t.objectStore("copies")); t.oncomplete=()=>ok(q&&q.result); t.onerror=t.onabort=()=>non(t.error); }); } finally{ b.close(); } }
const scListe=async()=>{ try{ return (await scFaire("readonly",o=>o.getAll())).reverse(); }catch(e){ return []; } };
async function scVider(){ try{ await scFaire("readwrite",o=>o.clear()); }catch(e){} }
/* true si une copie identique ou nouvelle existe ; rien n'est gardé sur une tablette d'élève */
async function scGarder(txt,pourquoi){ try{ const o=JSON.parse(txt); if(!o||o.role!=="prof"||!(o.devoirs||[]).length) return false;
    SC_ELEVE.forEach(k=>delete o[k]); o.entr=(o.entr||[]).filter(d=>d.recu); o.experiences=(o.experiences||[]).filter(x=>x.by!=="eleve"); const d=JSON.stringify(o), L=await scListe(); if(L[0]&&L[0].d===d) return true;
    const n=o.devoirs.length, c=o.devoirs.reduce((a,x)=>a+Object.values(x.corr||{}).filter(y=>y.done).length,0), k=(o.classes||[]).length;
    await scFaire("readwrite",s=>{ s.add({le:new Date().toISOString(),v:APP_VERSION,p:pourquoi,n,c,k,d}); L.forEach((x,i)=>{ if(i>=SC_MAX-1||i>0&&Date.now()-new Date(x.le)>SC_JOURS*864e5) s.delete(x.id); }); }); return true; }catch(e){ return false; } }
/* à l'ouverture : les données telles qu'elles étaient avant que cette version y touche */
(async()=>{ if(!lsDepart) return; const L=await scListe(), z=L[0]; if(!z||z.v!==APP_VERSION) await scGarder(lsDepart,z?"avant la mise à jour":"première copie"); else if(new Date(z.le).toDateString()!==new Date().toDateString()) await scGarder(lsDepart,"copie du jour"); })();

/* ---------- Deux fenêtres ---------- */
const scAutre=()=>{ try{ const x=localStorage.getItem(LS_KEY); return x!==null&&x!==lsVu; }catch(e){ return false; } };
function scConflit(ecrit){ let b=$("#scBande"); if(b&&(!ecrit||b.dataset.e)) return; if(b) b.remove(); b=document.createElement("div"); b.id="scBande"; b.className="v5-maj sc-b"; b.setAttribute("role","alert"); if(ecrit) b.dataset.e="1"; setSaved(false);
  b.innerHTML=`<span>EPPCS est ouverte dans une autre fenêtre. ${ecrit?"Ici, rien n’est plus enregistré.":"Des changements y ont été faits."}</span><button type="button" class="btn green" data-sc="actu">${ecrit?"Garder l’autre fenêtre":"Actualiser"}</button>${ecrit?`<button type="button" class="btn" data-sc="ici">Garder celle-ci</button>`:""}`; document.body.append(b); }
function scRevenir(){ if(document.hidden||!scAutre()||$("#scBande")) return; try{ sessionStorage.setItem("eppcs-actu","1"); }catch(e){} location.reload(); }
window.addEventListener("storage",e=>{ if(e.key===LS_KEY&&!document.hidden&&scAutre()) scConflit(false); });
document.addEventListener("visibilitychange",()=>{ if(document.hidden) persist(true); else scRevenir(); }); window.addEventListener("pageshow",e=>{ if(e.persisted) scRevenir(); });
try{ if(sessionStorage.getItem("eppcs-actu")){ sessionStorage.removeItem("eppcs-actu"); setTimeout(()=>toast("Données mises à jour depuis l’autre fenêtre."),400); } }catch(e){}

/* ---------- Réglages, « Code et sauvegarde » ---------- */
const scQuand=x=>new Date(x).toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"})+" à "+new Date(x).toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"}).replace(":"," h ");
const scPar0=renderParams; renderParams=function(){ scPar0(); if(ui.sub!=="code") return; const s=document.createElement("section"); s.className="card sc-c"; s.innerHTML=`<h3>${v5Pic("📂",1)}Copies de secours</h3><p class="hint">L’application en fait une avant chaque mise à jour et une par jour d’utilisation. Elles restent sur cet appareil, ${SC_JOURS} jours environ. Elles ne remplacent pas une sauvegarde exportée.</p><div id="scL"></div>`; ($("#main .cols")||$("#main").lastElementChild).after(s);
  scListe().then(L=>{ const z=$("#scL"); if(z) z.innerHTML=L.length?`<ul>${L.map(x=>`<li><span><b>${ucFirst(scQuand(x.le))}</b><small>${v5Plur(x.n,"devoir","devoirs")}, ${v5Plur(x.c,"copie évaluée","copies évaluées")}, ${v5Plur(x.k,"classe","classes")} (${esc(x.p)})</small></span><button type="button" class="btn" data-sc="rep" data-id="${x.id}">Reprendre cette copie</button></li>`).join("")}</ul>`:`<p>Aucune copie pour le moment.</p>`; }); };
document.addEventListener("click",async e=>{ const b=e.target.closest("[data-sc]"); if(!b) return; const a=b.dataset.sc;
  if(a==="actu"){ if($("#scBande").dataset.e) await scGarder(JSON.stringify(S),"fenêtre mise de côté"); location.reload(); }
  if(a==="ici") confirmBox("Garder cette fenêtre ?","Ce qui a été enregistré dans l’autre fenêtre sera remplacé par ce que vous voyez ici.","Garder celle-ci",async()=>{ const la=localStorage.getItem(LS_KEY); await scGarder(la,"autre fenêtre"); lsVu=la; persist(true); const z=$("#scBande"); if(z) z.remove(); toast("Cette fenêtre enregistre à nouveau."); });
  if(a==="rep"){ const x=(await scListe()).find(y=>y.id===+b.dataset.id); if(!x) return; confirmBox("Reprendre cette copie ?",`Classes, devoirs et évaluations reviendront à leur état du ${scQuand(x.le)}. L’état actuel sera gardé dans les copies de secours.`,"Reprendre",async()=>{
      if(S.devoirs.length&&!await scGarder(JSON.stringify(S),"avant une reprise")) return toast("⚠️ Impossible de garder l’état actuel : rien n’a été changé."); const o=JSON.parse(x.d); SC_ELEVE.forEach(k=>{ if(S[k]!==undefined) o[k]=S[k]; }); o.entr=[...(S.entr||[]).filter(d=>!d.recu),...o.entr]; o.experiences=[...o.experiences,...(S.experiences||[]).filter(y=>y.by==="eleve")]; o.pin=S.pin; o.role="prof"; ui.devId=null; S=o; load2(); persist(true); toast("Copie reprise."); go("menu"); }); } });
