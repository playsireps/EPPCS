/* EPPCS 5.19 – Accueil élève illustré : tout tient sans défilement, une carte par AQ, une couleur par thème du programme.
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
/* La bande : le devoir reçu, sinon la fiche à continuer, sinon l'accueil */
function acBande(){ const L=eDevs().slice().sort((a,b)=>(b.date||"").localeCompare(a.date||"")), d=L[0], b=(t,s,x)=>`<section class="ac-he"><span class="ac-im" style="background-image:${acImg("bande")}"></span><div><h1>${t}</h1><p>${s}</p>${x}</div></section>`;
  if(d) return b(esc(d.title),L.length>1?`${isOral(d)?"Oral":"Écrit"} à évaluer, et ${v5Plur(L.length-1,"autre devoir","autres devoirs")}`:`${isOral(d)?"Oral":"Écrit"} à évaluer`,`<button type="button" class="ac-b" data-action="eDev" data-id="${d.id}">Ouvrir le devoir</button>`);
  const E=FICHES.map(f=>[f,suEtat(f)]), x=E.find(([,e])=>e.n&&!e.ok)||(E.some(([,e])=>e.ok)&&E.find(([,e])=>!e.ok));
  if(x) return b("Je continue",`AQ${aqByKey(x[0].aq).num}, question ${x[0].q} : ${SU_FAIRE[x[1].E.findIndex(y=>!y.ok)]}`,`<button type="button" class="ac-b" data-fia="ouvrir" data-v="${x[0].id}">Continuer</button>`);
  return b("Bienvenue","Choisis une carte pour commencer.",isEleve()?`<button type="button" class="ac-b" data-action="go" data-view="e-receive">Recevoir un devoir</button>`:""); }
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
document.addEventListener("click",e=>{ const b=e.target.closest("[data-ac]"); if(!b) return; if(b.dataset.ac==="niv"){ S.accNiv=b.dataset.v; persist(); render(); const x=document.getElementById(b.id); if(x) x.focus({preventScroll:true}); } else { ui.fiAq=b.dataset.v; go("e-aq"); scrollTo(0,0); } });
/* hauteur du menu du bas, pour ne rien cacher dessous */
const acRender0=render; render=function(){ acRender0(); const acc=!!$("#main .ac"); document.body.classList.toggle("ac-on",acc); if(acc) acMes(); };
function acMes(){ const n=$("#v5nav"), bas=n&&getComputedStyle(n).position==="fixed"&&n.getBoundingClientRect().top>innerHeight/2; document.documentElement.style.setProperty("--acb",(bas?n.offsetHeight:0)+"px"); }
addEventListener("resize",()=>{ if($("#main .ac")) acMes(); });
