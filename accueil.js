/* EPPCS 5.20 – Accueils illustrés, élève et enseignant : tout tient sans défilement, une carte par AQ, une couleur par thème du programme.
   Les images sont dans le dossier « img » : P1.jpg à P8.jpg pour les cartes de Première, T1.jpg à T10.jpg pour la Terminale.
   Emilie BIDAULT et Quentin DELISLE */
ELEVE_VIEWS.push("e-aq","e-ech");
const AC_COUL={"Métiers du sport et du corps":"#FBA31C","Pratique physique et santé":"#6DCE23","Technologie des APSA":"#17B5F5","Le sport dans le monde contemporain":"#FBC91C"};
Object.assign(FI_NOMS,{P7:"Les principes de l’entraînement",P8:"Le niveau de performance",T1:"Les formes de pratique",T2:"Sport olympique et para\u00ADlympique",T3:"Le monde associatif sportif",T4:"Les enjeux du sport",T5:"Les dérives du sport",T6:"La place des femmes",T7:"Le sport adapté",T8:"L’évolution des APSA",T9:"Technique et tactique",T10:"Analyser une prestation"});
const AC_IMG=["P1","P2","P3","P4","P5","P6","P7","P8"], acImg=k=>`url(img/${k}.jpg?v=${APP_VERSION})`;
/* point à garder visible quand la carte est plus large que l’image */
const AC_POS={P1:"45% 13%",P2:"50% 30%",P3:"50% 6%",P4:"58% 8%",P5:"50% 16%",P6:"66% 20%",P7:"30% 8%",P8:"82% 6%"};
const acTheme=k=>FI_THEMES.find(t=>t[2].includes(k)), acCoul=k=>AC_COUL[acTheme(k)[1]], acNiv=()=>S.accNiv==="Terminale"?"Terminale":"Première", acCle=k=>FI_THEMES.filter(t=>t[0]===k).flatMap(t=>t[2]);
const acEt=ok=>`<svg viewBox="0 0 24 24" class="${ok?"ok":""}" aria-hidden="true"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.500-5.900-3.100-5.900 3.100 1.200-6.500L2.500 9.500l6.600-.900z"/></svg>`;
const acEtat=k=>{ const a=suAq(k); return !a.t?"Fiches bientôt":a.n===a.t?"AQ validé":`${a.n} question${a.n>1?"s":""} validée${a.n>1?"s":""} sur ${a.t}`; };
const acVi=(k,h="")=>AC_IMG.includes(k)?`<span class="ac-vi" style="background-image:${acImg(k)}${AC_POS[k]?`;background-position:${AC_POS[k]}`:""}">${h}</span>`:`<span class="ac-vi vide"><i>${aqByKey(k).num}</i>${h}</span>`;
/* ---------- La bande de l'élève : une seule chose, la première qui convient ---------- */
const acHe=(t,s,x)=>`<section class="ac-he"><span class="ac-im" style="background-image:${acImg("bande")}"></span><div><h1>${t}</h1><p>${s}</p>${x||""}</div></section>`, acB=(l,x)=>`<button type="button" class="ac-b" ${x}>${l}</button>`;
/* où en est un devoir reçu : rien, commencé (grille incomplète), prêt à envoyer, envoyé. S.evEnv retient ce qui a été envoyé. */
const acEmp=d=>{ let h=5381; const t=JSON.stringify(evalPacket(d).ev); for(let i=0;i<t.length;i++) h=(h*33^t.charCodeAt(i))>>>0; return h; };
function acDevoir(d){ const T=evalPacket(d).ev.filter(x=>x.t==="s"||x.t==="p"); if(!T.length) return "rien"; if(T.some(x=>d.grid.criteria.some(c=>evalPts(d,x.e,c)==null))) return "cours"; return (S.evEnv||{})[d.id]===acEmp(d)?"envoye":"pret"; }
const acEnvoye=d=>{ if(d&&isEleve()&&evalPacket(d).ev.length){ (S.evEnv=S.evEnv||{})[d.id]=acEmp(d); persist(); } };
const acSend0=renderESend; renderESend=function(){ acSend0(); if(ui.view==="e-send") acEnvoye(devById(ui.sendDev)); };
function acBande(){ const L=eDevs().slice().sort((a,b)=>(b.date||"").localeCompare(a.date||"")), G=L.map(d=>[d,isEleve()?acDevoir(d):"rien"]), A=G.filter(x=>x[1]==="rien"||x[1]==="cours"), nom=f=>`AQ${aqByKey(f.aq).num}, question ${f.q}`;
  if(A.length){ const [d,e]=A[0], n=A.length-1; return acHe(esc(d.title),(e==="cours"?"Évaluation commencée":`${isOral(d)?"Oral":"Écrit"} à évaluer`)+(n?`, et ${v5Plur(n,"autre devoir","autres devoirs")}`:""),acB(e==="cours"?"Continuer":"Ouvrir le devoir",`data-action="eDev" data-id="${d.id}"`)); }
  const P=G.find(x=>x[1]==="pret"); if(P) return acHe("Ton évaluation est prête",esc(P[0].title),acB("Envoyer",`data-ac="envoi" data-v="${P[0].id}"`));
  const E=FICHES.map(f=>[f,suEtat(f)]), M=E.find(([,e])=>e.E[4].mod); if(M) return acHe("Fiche modifiée",`${nom(M[0])} : à renvoyer`,acB("Renvoyer ma fiche",`data-su="va" data-f="${M[0].id}" data-i="4"`));
  const C=E.filter(([,e])=>e.n&&!e.ok), x=C.find(([f])=>f.id===S.fiDer)||C[0]; if(x) return acHe("Je continue",`${nom(x[0])} : ${SU_FAIRE[x[1].E.findIndex(y=>!y.ok)]}`,acB("Continuer",`data-fia="ouvrir" data-v="${x[0].id}"`));
  if(E.every(([,e])=>e.ok)) return acHe("Bravo !","Toutes tes questions sont validées.",acB("M’entraîner",`data-action="v5verbe" data-v="e-bac"`));
  const y=E.some(([,e])=>e.ok)&&E.find(([,e])=>!e.ok); if(y) return acHe("Question suivante",`${nom(y[0])} : ${y[0].titre}`,acB("Commencer",`data-fia="ouvrir" data-v="${y[0].id}"`));
  return acHe("Bienvenue","Choisis une carte pour commencer.",isEleve()?acB("Recevoir un devoir",`data-action="go" data-view="e-receive"`):""); }
renderEHome=function(){ const N=acNiv(), K=acCle(N), E=trEtat(), n=FICHES.filter(f=>suEtat(f).ok).length;
  $("#main").innerHTML=`<div class="ac">${acBande()}
    <div class="ac-ti"><h2>Mes cartes</h2><p class="ac-leg">${FI_THEMES.filter(t=>t[0]===N).map(t=>`<span><i style="background:${AC_COUL[t[1]]}"></i>${t[1]}</span>`).join("")}</p>
      <div class="ac-sg" role="group" aria-label="Niveau">${["Première","Terminale"].map(x=>`<button type="button" data-ac="niv" data-v="${x}" id="ac-${x[0]}" aria-pressed="${x===N}">${x}</button>`).join("")}</div>
      <button type="button" class="ac-su" data-su="suivi"><span class="lg">Mon suivi</span><span class="ct">Suivi</span> : ${n} sur ${FICHES.length}</button></div>
    <div class="ac-ca n${K.length}">${K.map(k=>{ const a=suAq(k); return `<button type="button" data-ac="aq" data-v="${k}" id="ac-${k}" style="--k:${acCoul(k)}" aria-label="AQ${aqByKey(k).num}, ${FI_NOMS[k]}. ${acTheme(k)[1]}. ${acEtat(k)}">${acVi(k,`<span class="ac-nu">AQ${aqByKey(k).num}</span>`)}<span class="ac-tx"><b>${FI_NOMS[k]}</b><span class="ac-et">${a.t?Array.from({length:a.t},(_,j)=>acEt(j<a.n)).join(""):"Bientôt"}</span></span></button>`; }).join("")}</div>
    <div class="ac-ra">${[["e-bac","M’entraîner"],["e-prep","Préparer mon oral"],["e-video","Analyser une vidéo"],["e-res","Chercher une ressource"]].map((x,i)=>`<button type="button" class="c${i}" data-action="v5verbe" data-v="${x[0]}"><span style="background-image:${acImg("r"+(i+1))}"></span>${x[1]}</button>`).join("")}</div>
    <div class="ac-pd"><button type="button" data-action="v5verbe" data-v="e-methode">La méthode</button>${isEleve()||eDevs().length?`<button type="button" data-action="go" data-view="e-ech">Mes devoirs</button>`:""}<button type="button" data-tr="ouvrir">Mon travail${E.L.length&&!E.ok?`<em> : à sauvegarder</em><i class="ac-pt" role="img" aria-label="à sauvegarder"></i>`:""}</button><button type="button" data-av="ouvrir">Suggestions</button><span>EPPCS, version ${APP_VERSION}</span></div></div>`; };

/* Une carte ouverte : ses questions */
function renderAq(){ const k=ui.fiAq&&aqByKey(ui.fiAq)?ui.fiAq:"P1", L=FICHES.filter(f=>f.aq===k), n=resAll().filter(r=>resForStudents(r)&&r.aq===k).length;
  $("#main").innerHTML=v5Barre("",`AQ${aqByKey(k).num}. ${FI_NOMS[k]}`)+`<div class="aq-p" style="--k:${acCoul(k)}"><section class="aq-c">${acVi(k)}<div><p>${acTheme(k)[0]}, ${acTheme(k)[1]}</p><h2>${aqByKey(k).a}</h2><p><b>${acEtat(k)}</b></p>
    <button type="button" class="btn v5-gros" data-fia="theme" data-v="${k}">${n?`Voir ${v5Plur(n,"la ressource","les "+n+" ressources").replace(/^\d+ /,"")}`:"Voir les ressources"}</button></div></section>
    <section class="aq-q">${L.map(f=>{ const e=suEtat(f); return `<button type="button" data-fia="ouvrir" data-v="${f.id}" class="${e.ok?"ok":""}"><i>${e.ok?acEt(1):f.q}</i><span><b>${f.titre}</b><small>${suReste(e)}</small></span>${suPts(e)}</button>`; }).join("")||`<p class="aq-v">Les fiches de cet AQ arrivent bientôt. Tu peux déjà consulter ses ressources.</p>`}</section></div>`; }
/* Mes devoirs : recevoir, envoyer, retrouver */
function renderEch(){ const L=eDevs().slice().sort((a,b)=>(b.date||"").localeCompare(a.date||"")); $("#main").innerHTML=v5Barre("","Mes devoirs")+`${isEleve()?`<section class="card"><h2>Avec ton enseignant</h2><div class="btn-row"><button class="btn green v5-gros" data-action="go" data-view="e-receive">${v5Ic("qr")}Recevoir un devoir</button><button class="btn v5-gros" data-action="go" data-view="e-send" ${L.length?"":"disabled"}>${v5Ic("envoi")}Envoyer mes évaluations</button></div></section>`:`<section class="card"><h2>Tablette de l’enseignant</h2><p>Tes évaluations sont enregistrées directement. Rends la tablette quand tu as terminé.</p></section>`}<section class="card"><h2>${L.length?"Devoirs reçus":"Aucun devoir reçu"}</h2>${L.length?`<ul class="v5-liste deux">${L.map(x=>`<li><span><b>${esc(x.title)}</b><small>${isOral(x)?"Oral":"Écrit"}, ${dateShort(x.date)}</small></span><button class="btn" data-action="eDev" data-id="${x.id}">Ouvrir</button></li>`).join("")}</ul>`:`<p>Scanne le code affiché par ton enseignant pour recevoir un devoir.</p>`}</section>`; }
Object.assign(EXTRA_VIEWS,{"e-aq":renderAq,"e-ech":renderEch});
const acSec0=v5Section; v5Section=function(){ return ["e-aq","e-ech"].includes(ui.view)?"accueil":acSec0(); };
document.addEventListener("click",e=>{ const b=e.target.closest("[data-ac]"); if(!b) return; const d=devById(b.dataset.v), a=b.dataset.ac;
  if(a==="envoi"){ ui.sendDev=b.dataset.v; return go("e-send"); }
  if(a==="bilan"){ if(d){ ui.devId=S.curDevoir=d.id; ui.v5kind=isOral(d)?"oral":"ecrit"; persist(); } go("bilans","notes"); return scrollTo(0,0); }
  if(a==="fiches"){ v5Genre("ecrit"); ui.fiEv=null; go("ecrits","fic"); return scrollTo(0,0); }
  if(a==="niv"){ S.accNiv=b.dataset.v; persist(); render(); const x=document.getElementById(b.id); if(x) x.focus({preventScroll:true}); } else { ui.fiAq=b.dataset.v; go("e-aq"); scrollTo(0,0); } });
/* ---------- Accueil enseignant ---------- */
/* le dernier devoir ouvert dans ce genre, sinon le plus récent ; jamais un devoir archivé */
const acCours=k=>{ const L=v5De(k).sort((a,b)=>(b.date||"").localeCompare(a.date||"")); return L.find(d=>d.id===(S.derDev||{})[k])||L[0]; };
const acFait=(d,s)=>["done","abs"].includes(status(d,s.id));
/* ce qui attend vraiment l'enseignant, dans l'ordre décidé avec lui */
function acAFaire(){ const T=[], D=["oral","ecrit"].map(acCours).filter(Boolean), F=fiRecues().filter(r=>r.vu===false).length, g=d=>isOral(d)?"Oral":"Écrit", dv=(d,v)=>`data-action="v5dev" data-id="${d.id}" data-v="${v}"`;
  if(F) T.push(["Écrit","Fiches reçues",v5Plur(F,"nouvelle","nouvelles"),"Ouvrir",`data-ac="fiches"`]);
  D.forEach(d=>{ const n=studentsOf(d).filter(s=>!acFait(d,s)).length; if(n) T.push(isOral(d)?["Oral","Passages",v5Plur(n,"élève à évaluer","élèves à évaluer"),"Évaluer",dv(d,"evaluer")]:["Écrit","Copies",v5Plur(n,"copie à évaluer","copies à évaluer"),"Évaluer",dv(d,"evaluer")]); });
  D.forEach(d=>{ const L=studentsOf(d).filter(s=>status(d,s.id)!=="abs"), n=L.filter(s=>(peekCorr(d,s.id)||{}).self).length; if(d.envoye&&n<L.length) T.push([g(d),"Auto-évaluations",`${v5Plur(n,"reçue","reçues")} sur ${L.length}`,"Récupérer",dv(d,"coeval-recv")]); });
  D.forEach(d=>{ const G=(d.coGroups||[]).flat(), n=G.length?studentsOf(d).filter(s=>!G.includes(s.id)).length:0; if(n) T.push([g(d),"Groupes de co-évaluation",v5Plur(n,"élève sans groupe","élèves sans groupe"),"Compléter",dv(d,"coeval-grp")]); });
  D.forEach(d=>{ if(!studentsOf(d).length) T.push([g(d),"Classe vide","Élèves à ajouter","Ajouter",dv(d,"cls-eleves")]); });
  return T; }
renderMenu=function(){ ui.edTarget="lib";
  const bl=(k,h)=>`<section class="${k}"><span class="im" style="background-image:${acImg(k==="oral"?"o":"e")}"></span>${h}</section>`, ki=x=>`<span class="ki">${x}</span>`;
  const bloc=k=>{ const or=k==="oral", d=acCours(k), ch=`<button type="button" class="ac-b w" data-action="v5verbe" data-v="${or?"oral-mes":"ecrits-mes"}">Changer</button>`;
    if(!d) return bl(k,`<div>${ki(or?"Oral":"Écrit")}<h2>${or?"Aucun oral":"Aucun devoir"}</h2><p>${or?"Partez d’une idée de projet.":"Créez-le ou choisissez un sujet du bac."}</p></div><div class="l"><button type="button" class="ac-b" data-action="v5verbe" data-v="${or?"oral-projets":"ecrits-mes"}">${or?"Préparer un oral":"Préparer un devoir"}</button></div>`);
    const L=studentsOf(d), n=L.filter(s=>acFait(d,s)).length, kl=clsById(d.classId), fini=L.length&&n===L.length, mot=or?v5Plur(n,"élève","élèves"):v5Plur(n,"copie","copies");
    return bl(k,`<div>${ki(or?"Oral en cours":"Écrit en cours")}<h2>${esc(kl?kl.name:"Sans classe")}</h2><p class="ti2">${esc(d.title)}</p></div>${L.length?`<div class="pg"><i><u style="width:${n/L.length*100}%"></u></i>${fini?"Terminé, ":""}${mot} sur ${L.length}</div>`:`<p>Aucun élève dans cette classe</p>`}
      <div class="l">${!L.length?`<button type="button" class="ac-b" data-action="v5dev" data-id="${d.id}" data-v="cls-eleves">Ajouter des élèves</button>`:fini?`<button type="button" class="ac-b" data-ac="bilan" data-v="${d.id}">Voir les bilans</button>`:`<button type="button" class="ac-b" data-action="v5dev" data-id="${d.id}" data-v="${or?"passer":"evaluer"}">${or?"Faire passer":"Évaluer"}</button>`}${ch}</div>`); };
  const T=acAFaire(), V=S.devoirs.filter(d=>!d.archived&&studentsOf(d).some(s=>status(d,s.id)==="done")).sort((a,b)=>(b.date||"").localeCompare(a.date||"")), kv=V[0]&&clsById(V[0].classId);
  const lg=([g,t,p,b,x])=>`<li>${g?`<em class="${g==="Oral"?"o":""}">${g}</em>`:""}<span><b>${t}</b><small>${p}</small></span><button type="button" class="ac-b w" ${x}>${b}</button></li>`;
  const vide=[["","Préparer","Un devoir ou un oral","Préparer",`data-action="v5verbe" data-v="ecrits-mes"`],...(V[0]?[["","Bilans",esc(kv?kv.name:V[0].title),"Voir",`data-ac="bilan" data-v="${V[0].id}"`]]:[]),["","Suivi des élèves","Fiches envoyées, par question","Voir",`data-ac="fiches"`]];
  $("#main").innerHTML=`<div class="ac acp"><h1 class="v5-invisible">Accueil enseignant</h1>${S.classes.length?`<div class="acp-d">${bloc("ecrit")}${bloc("oral")}</div>
    <section class="acp-p"><h2>${T.length?"À faire ensuite":"Tout est à jour"}</h2><ul>${(T.length?T.slice(0,4):vide).map(lg).join("")}</ul></section>`:`<div class="acp-d un">${bl("ecrit",`<div>${ki("Bienvenue")}<h2>Commencez par créer votre classe</h2><p>Importez une liste ou ajoutez vos élèves un par un.</p></div><div class="l"><button type="button" class="ac-b" data-action="v5verbe" data-v="cls-eleves">Créer ma classe</button></div>`)}</div>`}
    <div class="ac-ra">${[["r4","Ressources et accroches","ressources"],["r1","Sujets du bac","ecrits-bac"],["r2","Projets d’oral","oral-projets"],["r3","Analyse vidéo","oral-video"]].map(([i,t,v])=>`<button type="button" data-action="v5verbe" data-v="${v}"><span style="background-image:${acImg(i)}"></span>${t}</button>`).join("")}</div>
    <div class="ac-pd"><button type="button" data-action="studentMode">Prêter la tablette</button><button type="button" data-av="ouvrir">Suggestions</button><span>EPPCS, version ${APP_VERSION}</span></div></div>`; };
/* un devoir est « envoyé » dès que son QR code est affiché ou son fichier créé */
const acDevEnv=d=>{ if(d&&!d.envoye){ d.envoye=todayKey(); persist(); } };
const acCo0=renderCoeval; renderCoeval=function(){ acCo0(); if(ui.view==="coeval"&&ui.sub==="qr") acDevEnv(curDev()); };
document.addEventListener("click",e=>{ const b=e.target.closest("[data-action]"); if(!b) return; if(b.dataset.action==="devFile") acDevEnv(curDev()); if(b.dataset.action==="evFile") acEnvoye(devById(ui.sendDev)); });
/* hauteur du menu du bas, pour ne rien cacher dessous */
const acRender0=render; render=function(){ acRender0(); const acc=!!$("#main .ac"); document.body.classList.toggle("ac-on",acc); if(acc){ acMes(); acImages(); } };
function acMes(){ const n=$("#v5nav"), bas=n&&getComputedStyle(n).position==="fixed"&&n.getBoundingClientRect().top>innerHeight/2; document.documentElement.style.setProperty("--acb",(bas?n.offsetHeight:0)+"px"); }
addEventListener("resize",()=>{ if($("#main .ac")) acMes(); });
/* images absentes (réseau filtré, coupure) : on redemande une fois, sinon la carte montre le numéro de l'AQ */
const acVue={};
function acImages(){ document.querySelectorAll("#main .ac [style*='background-image']").forEach(el=>{ const m=el.style.backgroundImage.match(/url\("?([^")]+)"?\)/); if(!m) return; const u=m[1];
  acVue[u]=acVue[u]||new Promise(r=>{ const i=new Image(); i.onload=()=>r(u); i.onerror=()=>{ const v=u+"&r="+Date.now(), j=new Image(); j.onload=()=>r(v); j.onerror=()=>r(""); setTimeout(()=>{ j.src=v; },600); }; i.src=u; });
  acVue[u].then(v=>{ if(v&&v!==u) el.style.backgroundImage=`url("${v}")`; if(!v){ delete acVue[u]; if(el.classList.contains("ac-vi")&&!el.classList.contains("vide")){ const k=el.closest("[data-v]"); el.style.backgroundImage=""; el.classList.add("vide"); if(k) el.insertAdjacentHTML("afterbegin",`<i>${aqByKey(k.dataset.v).num}</i>`); } } }); }); }
addEventListener("online",()=>{ if($("#main .ac")) render(); });
