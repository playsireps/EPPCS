/* EPPCS 5.21 – Sauvegarde automatique : chaque semaine (réglable), un fichier de sauvegarde.
   Sur ordinateur (Chrome, Edge), l'application l'écrit seule dans le dossier choisi. Ailleurs (iPad), le navigateur l'interdit : elle le propose sur l'accueil.
   S.sv = {f: tous les combien de jours (0 = jamais), le: date, h: empreinte des données sauvegardées}
   Emilie BIDAULT et Quentin DELISLE */
const SV_F=[[7,"Chaque semaine"],[14,"Toutes les 2 semaines"],[30,"Chaque mois"],[0,"Jamais"]], svE=()=>S.sv||(S.sv={f:7});
const svEmp=()=>{ const t=JSON.stringify(["classes","devoirs","lib","settings","accroches","questions","res","experiences","entr","ficRecues"].map(k=>S[k])); let h=5381; for(let i=0;i<t.length;i++) h=(h*33^t.charCodeAt(i))>>>0; return h; };
const svJours=()=>{ const l=svE().le; return l?Math.round((new Date(todayKey())-new Date(l))/864e5):null; };
/* à faire ? jamais pour la classe de démonstration seule, ni si rien n'a changé */
function svDue(){ const v=svE(), j=svJours(); if(!v.f||!isProf()) return false; if(j===null) return S.classes.some(k=>!/\(démo\)/.test(k.name)); return j>=v.f&&svEmp()!==v.h; }
const svNom=()=>`sauvegarde-eppcs-${todayKey()}.json`, svBlob=()=>jsonBlob({app:"eppcs-correction",type:"backup",v:1,date:new Date().toISOString(),data:Object.assign({},S,{pin:undefined})});
const svFait=h=>{ Object.assign(svE(),{le:todayKey(),h}); persist(true); }, svTactile=()=>navigator.maxTouchPoints>1;
/* tablette et téléphone : fenêtre de partage (« Enregistrer dans Fichiers ») ; ordinateur : téléchargement */
async function svFaire(){ const h=svEmp(), b=svBlob(), n=svNom();
  if(svTactile()&&navigator.canShare){ const f=new File([b],n,{type:"application/json"}); if(navigator.canShare({files:[f]})){ try{ await navigator.share({files:[f]}); }catch(e){ if(e&&e.name==="AbortError"){ toast("Sauvegarde annulée."); return false; } dl(b,n); } } else dl(b,n); } else dl(b,n);
  svFait(h); toast("Sauvegarde créée : vérifiez qu’elle est bien rangée."); render(); return true; }
backup=svFaire;
/* ---------- Dossier choisi (Chrome et Edge sur ordinateur) ---------- */
const svPeut=()=>!!window.showDirectoryPicker, svBase=()=>new Promise((ok,non)=>{ const r=indexedDB.open("eppcs-dossier",1); r.onupgradeneeded=()=>r.result.createObjectStore("d"); r.onsuccess=()=>ok(r.result); r.onerror=()=>non(r.error); });
async function svDb(mode,f){ const b=await svBase(); try{ return await new Promise((ok,non)=>{ const t=b.transaction("d",mode), q=f(t.objectStore("d")); t.oncomplete=()=>ok(q&&q.result); t.onerror=t.onabort=()=>non(t.error); }); } finally{ b.close(); } }
const svDossier=async()=>{ try{ return await svDb("readonly",o=>o.get("dossier"))||null; }catch(e){ return null; } };
async function svEcrire(d){ try{ const o={mode:"readwrite"}; if(d.queryPermission&&await d.queryPermission(o)!=="granted"&&await d.requestPermission(o)!=="granted") return false;
    const h=svEmp(), b=svBlob(), f=await d.getFileHandle(svNom(),{create:true}), w=await f.createWritable(); await w.write(b); await w.close(); if((await f.getFile()).size!==b.size) return false; svFait(h); return true; }catch(e){ return false; } }
async function svAuto(){ if(!svDue()) return; const d=await svDossier(); if(!d) return; if(await svEcrire(d)){ toast(`Sauvegarde enregistrée dans « ${d.name||"votre dossier"} ».`); if(ui.view==="menu") render(); } else toast("Le dossier de sauvegarde n’est pas accessible : enregistrez depuis l’accueil."); }
const svProf0=v5CoteProf; v5CoteProf=function(){ svProf0(); svAuto(); };
/* ---------- Accueil et réglages ---------- */
const svFaire0=acAFaire; acAFaire=function(){ const T=svFaire0(), j=svJours(); if(svDue()) T.unshift(["","Sauvegarde à faire",j===null?"Aucune pour le moment":`Dernière il y a ${v5Plur(j,"jour","jours")}`,"Enregistrer",`data-sv="faire"`]); return T; };
const svQuand=()=>{ const v=svE(), j=svJours(); return j===null?"Aucune sauvegarde pour le moment.":`Dernière sauvegarde : ${j===0?"aujourd’hui":j===1?"hier":dateFr(v.le)}.`; };
const svPar0=renderParams; renderParams=function(){ svPar0(); if(ui.sub!=="code") return; const v=svE(), s=document.createElement("section"); s.className="card sv-c";
  s.innerHTML=`<h3>${v5Pic("📂",1)}Sauvegarde automatique</h3><p><b>${svQuand()}</b></p><div class="seg" role="group" aria-label="Fréquence">${SV_F.map(([n,l])=>`<button type="button" data-sv="f" data-v="${n}" aria-pressed="${v.f===n}">${l}</button>`).join("")}</div><div id="svD"></div>
    <p class="hint">Le fichier contient les noms et les notes des élèves : rangez-le dans un espace autorisé par votre établissement, jamais en accès public.</p><div class="btn-row"><button type="button" class="btn green" data-sv="faire">Sauvegarder maintenant</button></div>`;
  ($("#main .sc-c")||$("#main").lastElementChild).before(s);
  svDossier().then(d=>{ const z=$("#svD"); if(!z) return; z.innerHTML=!v.f?"":svPeut()||d?d?`<p>L’application enregistre seule dans le dossier <b>${esc(d.name||"choisi")}</b>, à l’ouverture du mode enseignant.</p><button type="button" class="btn" data-sv="stop">Ne plus utiliser ce dossier</button>`:`<p>Choisissez un dossier : l’application y enregistrera seule, à l’ouverture du mode enseignant.</p><button type="button" class="btn" data-sv="dossier">Choisir un dossier</button>`:`<p>Sur cet appareil, le navigateur interdit d’enregistrer un fichier sans vous. Quand c’est le moment, l’accueil affiche « Sauvegarde à faire » : touchez « Enregistrer », puis « Enregistrer dans Fichiers ».</p>`; }); };
document.addEventListener("click",async e=>{ const b=e.target.closest("[data-sv]"); if(!b||!isProf()||!ui.unlocked) return; const a=b.dataset.sv;
  if(a==="f"){ svE().f=+b.dataset.v; persist(true); keepScroll(render); }
  if(a==="faire"){ const d=svTactile()?null:await svDossier(); if(d&&await svEcrire(d)){ toast(`Sauvegarde enregistrée dans « ${d.name||"votre dossier"} ».`); return render(); } svFaire(); }
  if(a==="dossier"){ let d; try{ d=await showDirectoryPicker({id:"eppcs",mode:"readwrite"}); }catch(x){ return; } if(await svEcrire(d)){ await svDb("readwrite",o=>o.put(d,"dossier")); toast("Dossier choisi, et première sauvegarde enregistrée."); } else toast("⚠️ Impossible d’écrire dans ce dossier."); render(); }
  if(a==="stop"){ await svDb("readwrite",o=>o.delete("dossier")); toast("Le dossier n’est plus utilisé. Vos fichiers y restent."); render(); } });
