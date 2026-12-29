/* EPPCS 5.1 – Oral « Mes expériences personnelles » : méthode, grille, préparation et évaluation.
   Emilie BIDAULT et Quentin DELISLE. */
"use strict";

/* ---------- Méthode et grille d'origine ---------- */
const expIt=(id,label,hint,eleve,ok,part,miss,o)=>Object.assign({id,type:"simple",label,eleve,hint,ok,part,miss},o||{});
const METHODO_EXP={id:"m-exp",exp:true,name:"Oral – mes expériences personnelles (diaporama commenté)",niveau:"1ère",kind:"oral",nLevels:4,sections:[
  {id:"xal",ico:"🍎",name:"Alimentation",part:true,items:[
    expIt("al_outil","Outil utilisé","Nom de l'application, fonctions utilisées","J'ai présenté l'application et les fonctions utilisées","un outil de suivi alimentaire bien présenté","un outil de suivi alimentaire peu détaillé","présentez l'application utilisée et ses fonctions"),
    expIt("al_methode","Méthode","Semaine 1 libre, semaine 2 selon les recommandations, 14 jours","J'ai expliqué ma méthode sur deux semaines","une méthode de suivi alimentaire claire","une méthode de suivi alimentaire incomplète","expliquez la méthode : une semaine libre, une semaine selon les recommandations"),
    expIt("al_res","Résultats observés","Comparaison des deux semaines, graphique ou tableau","J'ai comparé mes deux semaines avec un graphique ou un tableau","une comparaison illustrée des deux semaines d'alimentation","des résultats sur l'alimentation peu comparés","comparez vos deux semaines d'alimentation à l'aide d'un graphique ou d'un tableau"),
    expIt("al_analyse","Analyse personnelle","Différences, facilités et difficultés, effets ressentis","J'ai analysé les différences et mes ressentis","une analyse personnelle de votre alimentation et de ses effets","une analyse de votre alimentation à approfondir","analysez les différences entre les deux semaines et les effets ressentis"),
    expIt("al_concl","Conclusion","Équilibrée ou non, changements à garder","J'ai dit si mon alimentation est équilibrée et ce que je garde","une conclusion claire sur votre alimentation","une conclusion sur l'alimentation peu personnelle","concluez : votre alimentation est-elle équilibrée, quels changements garder ?")]},
  {id:"xso",ico:"😴",name:"Sommeil",part:true,items:[
    expIt("so_outil","Outil utilisé","Carnet du sommeil","J'ai présenté mon carnet du sommeil","un carnet du sommeil bien présenté","un outil de suivi du sommeil peu détaillé","présentez votre carnet du sommeil"),
    expIt("so_methode","Méthode","Cours et vacances : coucher, lever, durée, qualité ressentie","J'ai expliqué les données relevées en cours et en vacances","une méthode de suivi du sommeil claire","une méthode de suivi du sommeil incomplète","précisez les données relevées : coucher, lever, durée, qualité ressentie"),
    expIt("so_res","Résultats observés","Moyenne par nuit, régularité, comparaison, graphique","J'ai comparé mon sommeil en cours et en vacances","une comparaison chiffrée et illustrée de votre sommeil","des résultats sur le sommeil peu comparés","donnez votre moyenne par nuit et comparez cours et vacances avec un graphique"),
    expIt("so_analyse","Analyse personnelle","Recommandation 8 à 10 h, différences, causes possibles","J'ai comparé aux recommandations et cherché les causes","une analyse de votre sommeil appuyée sur les recommandations","une analyse du sommeil à approfondir","comparez votre sommeil aux 8 à 10 heures recommandées et cherchez les causes"),
    expIt("so_concl","Conclusion","Effets sur la fatigue, l'attention, le sport ; pistes","J'ai conclu et proposé des pistes d'amélioration","une conclusion sur le sommeil avec des pistes d'amélioration","une conclusion sur le sommeil sans piste précise","terminez la partie sommeil par des pistes d'amélioration")]},
  {id:"xac",ico:"🏃",name:"Activité physique",part:true,items:[
    expIt("ac_ref","Références","Recommandations pour son âge, limiter les écrans","J'ai rappelé les recommandations pour mon âge","des recommandations officielles bien rappelées","des recommandations peu précises","rappelez les recommandations : 60 minutes par jour, temps d'écran limité (OMS, 2020)"),
    expIt("ac_methode","Méthode","Cours et vacances sur 14 jours : EPS, sport, déplacements, temps assis","J'ai expliqué ce que j'ai relevé pendant 14 jours","une méthode de suivi de l'activité claire","une méthode de suivi de l'activité incomplète","précisez ce que vous avez relevé : EPS, sport, déplacements, temps assis"),
    expIt("ac_res","Résultats observés","Temps d'activité, temps sédentaire, tableau ou diagramme","J'ai comparé mon temps actif et mon temps sédentaire","des résultats chiffrés et illustrés sur votre activité","des résultats sur l'activité peu comparés","présentez votre temps d'activité et votre temps sédentaire dans un tableau ou un diagramme"),
    expIt("ac_analyse","Analyse personnelle","Conforme à l'OMS ? Points forts, points faibles, causes","J'ai situé mon activité par rapport à l'OMS","une analyse personnelle de votre niveau d'activité","une analyse de l'activité à approfondir","situez-vous par rapport à l'OMS : points forts, points faibles, causes"),
    expIt("ac_concl","Conclusion","Actif, moyennement actif ou sédentaire ; actions","J'ai dit si je suis actif et proposé des actions","une conclusion claire avec des actions pour progresser","une conclusion sur l'activité sans action précise","concluez : êtes-vous actif ou sédentaire, et que pouvez-vous changer ?")]},
  {id:"xen",ico:"📄",name:"Ensemble",items:[
    expIt("en_sources","Sources citées","Auteur, date : OMS, Programme national nutrition santé","J'ai cité mes sources avec leur date","des sources fiables citées","des sources peu nombreuses ou sans date","citez vos sources avec leur date",{type:"ref",okRef:"des sources fiables, datées et bien utilisées",noref:"ajoutez la date et l'auteur de chaque source"}),
    expIt("en_conn","Connaissances du cours","Notions précises, chiffres repères","J'ai utilisé des connaissances du cours","des connaissances précises du cours","quelques connaissances du cours","appuyez-vous davantage sur les connaissances du cours"),
    expIt("en_visuels","Visuels","Graphiques, tableaux, captures d'écran","J'ai ajouté des graphiques, des tableaux ou des captures","des graphiques et des tableaux lisibles et utiles","des visuels peu nombreux ou peu exploités","ajoutez des graphiques et des tableaux pour montrer vos résultats"),
    expIt("en_page","Mise en page","Phrases courtes, mots-clés, même style partout","Mes diapos sont lisibles, avec peu de texte","un diaporama clair, qui sert de support à l'oral","des diapos encore trop écrites","réduisez le texte : phrases courtes et mots-clés"),
    expIt("en_sante","Liens avec la santé","Santé et activité physique dans l'analyse","J'ai fait le lien avec la santé et l'activité physique","des liens pertinents avec la santé et l'activité physique","des liens avec la santé à développer","reliez vos résultats à la santé et à l'activité physique")]},
  {id:"xor",ico:"🎙",name:"À l'oral",items:[
    expIt("or_debit","Débit et intonation","Ni trop vite, ni trop lent","Mon débit et mon intonation sont adaptés","un débit et une intonation adaptés","un débit parfois mal adapté","adaptez votre débit et variez l'intonation"),
    expIt("or_fluide","Fluidité","Peu d'arrêts, élocution claire","Mon discours est fluide","un discours fluide et une élocution claire","un discours avec des arrêts répétés","entraînez-vous à voix haute pour gagner en fluidité"),
    expIt("or_vocab","Vocabulaire","Mots précis de la spécialité","J'utilise le vocabulaire de la spécialité","un vocabulaire précis et spécifique","un vocabulaire encore peu élaboré","employez davantage le vocabulaire de la spécialité")]}]};
const GRID_EXP=(()=>{ const g=clone(GRID_PROJET); g.id="g-exp"; g.name="Mes expériences personnelles /20"; g.step=0.25;
  g.note="Grille de l'oral sur les expériences personnelles : contenu (/10) et qualité de la communication (/10).";
  g.groups[0].name="Contenu de la présentation"; g.groups[0].open=["Le contenu de la présentation est à construire.","Un contenu encore lacunaire.","Un contenu complet et bien relié au thème.","Un contenu riche, argumenté et bien relié au thème."];
  const c=g.criteria, L=(...a)=>a.map(x=>Array.isArray(x)?x:[x,1]);
  c[0].links=L("al_outil","al_methode","al_res","so_outil","so_methode","so_res","ac_ref","ac_methode","ac_res");
  c[1].name="Réponse au scénario et analyse personnelle : valorisation de la culture personnelle"; c[1].links=L("al_analyse","al_concl","so_analyse","so_concl","ac_analyse","ac_concl","en_sante");
  c[2].links=L("en_sources",["en_conn",1.5]); c[3].links=L("or_debit","or_fluide"); c[4].links=L("or_vocab"); c[5].links=L("en_visuels","en_page");
  g.bands=[[0,"La présentation reste à construire : reprenez chaque diapositive."],[8,"Une présentation fragile : rendez compte plus précisément de vos expériences."],[10,"Une présentation correcte de vos expériences personnelles."],[12,"Une présentation satisfaisante, bien reliée à la santé."],[14,"Une bonne présentation, argumentée et soignée."],[16,"Une très bonne présentation : riche, argumentée, très bien communiquée."]];
  return normGrid(g); })();

/* Ajout aux données déjà enregistrées, une seule fois */
const expLib0=defaultLib;
defaultLib=function(){ const L=expLib0(); L.methodos.push(clone(METHODO_EXP)); L.grids.push(clone(GRID_EXP)); return L; };
function expInstalle(){
  if(!S||!S.lib||S.expv===2) return;
  if(!S.lib.methodos.some(m=>m.id==="m-exp")) S.lib.methodos.push(clone(METHODO_EXP));
  if(!S.lib.grids.some(g=>g.id==="g-exp")) S.lib.grids.push(clone(GRID_EXP));
  const p=(S.projets||[]).find(x=>x.id==="pj4"); if(p&&p.grille==="g-projet") p.grille="g-exp";
  /* le chargement du diaporama a été retiré (5.1.1) : on enlève ce qui lui servait, les évaluations restent */
  const net=m=>{ if(m&&m.exp) m.sections.forEach(x=>{ if(x.mots) x.part=true; delete x.mots; x.items.forEach(i=>{ delete i.mots; delete i.auto; delete i.visuel; }); }); };
  S.lib.methodos.forEach(net); (S.devoirs||[]).forEach(d=>{ if(d.methodo&&d.methodo.exp){ net(d.methodo); invalidate(d.methodo); Object.values(d.corr||{}).forEach(c=>delete c.pre); } });
  S.expv=2; }
expInstalle(); persist();
const expRender0=render; render=function(){ expInstalle(); expRender0(); }; /* une sauvegarde restaurée peut venir d'une version plus ancienne */
const expPacket0=devPacket; devPacket=function(d){ const p=expPacket0(d); if(d.exp) p.d.exp={pres:d.exp.pres,crit:d.exp.crit!==false}; return p; };
const estExp=d=>!!(d&&d.methodo&&d.methodo.exp);

/* ---------- Préparer l'oral ---------- */
function expPrepHtml(){
  const P=ui.xp, m=S.lib.methodos.find(x=>x.id===P.m), g=S.lib.grids.find(x=>x.id===P.g), par=m.sections.filter(s=>s.part), M=S.lib.methodos.filter(x=>x.exp), G=S.lib.grids.filter(x=>x.kind==="oral");
  const sel=(k,l,o,v)=>`<label class="f">${l}<select data-xp="${k}">${o.map(([a,b])=>`<option value="${esc(a)}" ${a===v?"selected":""}>${esc(b)}</option>`).join("")}</select></label>`;
  return `<h1 class="v5-titre">${esc(P.titre)}</h1><div class="xp-duo"><section class="card"><h2>🎯 Parties demandées</h2>
      ${par.map(s=>`<label class="row xp-part"><input type="checkbox" data-xp="part" value="${s.id}" ${P.sans.includes(s.id)?"":"checked"}>${v5Pic(s.ico)||""}<span><b>${esc(s.name)}</b><small>${esc((s.items.find(i=>/méthode/i.test(i.label))||s.items[0]||{hint:""}).hint||"")}</small></span></label>${s.id==="xal"&&!P.sans.includes("xal")?`<label class="row xp-part xp-sous"><input type="checkbox" data-xp="sansCal" ${P.sansCal?"checked":""}><span><b>Permettre une version sans calories</b><small>L'élève décrit la qualité de ses repas, sans calories ni poids. Même barème.</small></span></label>`:""}`).join("")}
      ${sel("m","Méthode",M.map(x=>[x.id,x.name]),P.m)}${sel("g","Grille",G.map(x=>[x.id,x.name]),P.g)}
      <div class="btn-row"><button class="btn" data-xpa="methode">Personnaliser la méthode</button><button class="btn" data-xpa="grille">Personnaliser la grille</button></div></section>
    <section class="card"><h2>📝 Consignes pour l'élève</h2>${sel("k","Classe",S.classes.map(k=>[k.id,k.name]),P.k)}<label class="f">À rendre pour le<input type="date" data-xp="date" value="${esc(P.date)}"></label>
      ${sel("pres","Présentation",[["son","Diaporama commenté (sons enregistrés)"],["classe","Oral devant la classe, avec le diaporama"]],P.pres)}
      <label class="row"><input type="checkbox" data-xp="crit" ${P.crit?"checked":""}> Montrer les critères de réussite aux élèves</label>
      <h2>📋 Barème sur ${nf(gridMax(g))}</h2><table><tbody>${g.criteria.map(c=>`<tr><td>${esc(c.name.split(" : ")[0])}</td><td class="r"><b>${nf(c.max)}</b></td></tr>`).join("")}</tbody></table></section></div>
    <div class="btn-row"><button class="btn green v5-gros" data-xpa="creer">Créer l'oral</button><button class="btn" data-xpa="annuler">Annuler</button></div>`; }
function expConsigne(P,m){ const n=m.sections.filter(s=>s.part&&!P.sans.includes(s.id)).map(s=>s.name.toLowerCase());
  return `Présentez vos expériences personnelles (${n.join(", ")}) menées sur 14 jours, avec une diapositive par thème : méthode, résultats, analyse personnelle et conclusion.\n${P.pres==="son"?"Enregistrez votre commentaire audio sur chaque diapositive.":"Vous présenterez votre diaporama à l'oral devant la classe."}\nLe diaporama sert de support : phrases courtes, graphiques, tableaux ou captures d'écran, sources citées.${P.sansCal&&!P.sans.includes("xal")?"\nPour l'alimentation, vous pouvez décrire la qualité et la régularité de vos repas, sans calories ni poids.":""}`; }
function expCreer(){
  const P=ui.xp, m=clone(S.lib.methodos.find(x=>x.id===P.m)), g=clone(S.lib.grids.find(x=>x.id===P.g)), k=clsById(P.k), p=S.projets.find(x=>x.id===P.p)||{}, q=aqByKey(refKey((p.aq||[])[0]||""));
  if(!m.sections.some(s=>s.part&&!P.sans.includes(s.id))&&m.sections.some(s=>s.part)) return toast("Choisissez au moins une partie.");
  const consigne=expConsigne(P,m); m.sections=m.sections.filter(s=>!P.sans.includes(s.id));
  if(P.sansCal) m.sections.forEach(s=>s.items.forEach(i=>{ if(i.id==="al_res"){ i.hint="Qualité et régularité des repas sur deux semaines (calories non demandées)"; } }));
  const ids=new Set(m.sections.flatMap(s=>s.items.map(i=>i.id))); g.criteria.forEach(c=>c.links=(c.links||[]).filter(l=>ids.has(l[0])));
  const d=newDevoir({title:P.titre,niveau:k?k.niveau:"1ère",classId:k?k.id:null,theme:q?q.t:"",axe:q?aqLabel(q):"",consigne,corrige:p.conseils||"",motsCles:(p.aq||[]).map(r=>refText(r)).join(" · "),date:P.date||todayKey(),exp:{pres:P.pres,sansCal:P.sansCal,crit:P.crit}},m,g);
  S.devoirs.push(d); ui.devId=S.curDevoir=d.id; ui.v5kind="oral"; ui.xp=null; persist(); go("oral","mes"); toast("Oral créé."); }
const expOral0=EXTRA_VIEWS.oral;
EXTRA_VIEWS.oral=function(){ if(ui.xp&&ui.sub==="projets"){ $("#main").innerHTML=sectHead()+expPrepHtml(); return; } expOral0(); };
document.addEventListener("click",e=>{ /* « Créer l'oral » d'un projet noté avec cette méthode ouvre l'écran de préparation */
  const b=e.target.closest('[data-action="projUse"]'); if(!b) return; const p=S.projets.find(x=>x.id===b.dataset.id), m=p&&S.lib.methodos.find(x=>x.id===p.grille.replace(/^g-/,"m-")); if(!m||!m.exp) return;
  e.stopPropagation(); e.preventDefault(); const k=S.classes.find(x=>x.id===ui.clsId&&x.niveau==="1ère")||S.classes.find(x=>x.niveau==="1ère")||S.classes[0];
  ui.xp={p:p.id,titre:p.titre,m:m.id,g:p.grille,k:k?k.id:"",date:todayKey(),pres:"son",sansCal:true,crit:true,sans:[]}; render(); window.scrollTo(0,0); },true);
document.addEventListener("change",e=>{ const t=e.target, k=t.dataset&&t.dataset.xp; if(!k||!ui.xp) return; const P=ui.xp;
  if(k==="part"){ P.sans=t.checked?P.sans.filter(x=>x!==t.value):[...P.sans,t.value]; } else if(t.type==="checkbox") P[k]=t.checked; else P[k]=t.value;
  if(k==="m") P.sans=[]; if(k==="part"||k==="m"||k==="g") keepScroll(render); });

/* ---------- Évaluer : méthode à gauche, note officielle à droite ---------- */
const expCopie0=renderCopie;
renderCopie=function(){
  expCopie0(); const d=curDev(); if(!estExp(d)||ui.view!=="copie") return; const c=corrOf(d,ui.sid), m=$("#main"); if(c.abs) return;
  const pan=m.querySelector(".oral-panel"); if(pan){ const V=[...pan.children]; if((d.exp||{}).pres!=="classe") pan.remove(); else if(V[1]) V[1].remove(); }
  const cols=m.querySelector(".corr-cols"), app=cols.nextElementSibling;
  const g=cols.querySelector(".corr-left .card"), dr=cols.querySelector(".corr-right .card"), C=[...g.querySelectorAll(".sec-card")], X=d.methodo.sections;
  g.querySelector("h2").textContent="✅ Vérification de la méthode"; dr.querySelector("h2").textContent="📋 Note officielle";
  const i=Math.min(ui.xpSec||0,X.length-1);
  C[0].insertAdjacentHTML("beforebegin",`<div class="xp-sec" role="group" aria-label="Parties de la méthode">${X.map((s,k)=>`<button type="button" class="tab ${k===i?"on":""}" aria-pressed="${k===i}" data-xps="${k}">${v5Pic(s.ico)}<span>${esc(s.name)}<small>${s.items.filter(x=>c.it[x.id]!=null).length} sur ${s.items.length}</small></span></button>`).join("")}</div>`);
  C.forEach((x,k)=>{ if(k!==i) x.remove(); });
  [...dr.querySelectorAll(".crit")].forEach((x,k)=>{ const id=x.querySelector(".lvb").dataset.cr, cr=d.grid.criteria.find(y=>y.id===id), p=scoreOf(d,c).by[id], st=d.grid.step||.25, r=x.querySelector(".pt-row"), B=(v,s,l)=>`<button type="button" class="btn xp-pas" data-action="setPts" data-scope="prof" data-cr="${id}" data-v="${Math.min(cr.max,Math.max(0,Math.round(((p||0)+v)*100)/100))}" aria-label="${l} ${nf(st)} point, ${esc(cr.name.split(" : ")[0])}">${s}</button>`;
    r.remove(); const n=x.querySelector(".crit-pts"); n.outerHTML=`<span class="xp-pts">${B(-st,"−","Enlever")}${n.outerHTML}${B(st,"+","Ajouter")}</span>`; const nm=x.querySelector(".crit-name"); nm.textContent=cr.name.split(" : ")[0]; nm.title=cr.name; });
  const sc=scoreOf(d,c), vus=d.grid.criteria.filter(x=>sc.by[x.id]!=null), reste=d.grid.criteria.length-vus.length, nb=$("#noteBig"); if(reste&&vus.length&&nb){ nb.querySelector("small").textContent="/"+nf(vus.reduce((a,x)=>a+(+x.max||0),0)); nb.insertAdjacentHTML("beforebegin",`<span class="hint">${reste>1?reste+" critères à remplir":"1 critère à remplir"}</span>`); }
  cols.insertAdjacentHTML("beforebegin",`<div class="seg xp-bascule" role="group" aria-label="Affichage"><button type="button" aria-pressed="${ui.xpCol!=="n"}" data-xpc="m">Méthode</button><button type="button" aria-pressed="${ui.xpCol==="n"}" data-xpc="n">Note officielle</button></div>`); cols.dataset.col=ui.xpCol==="n"?"n":"m"; cols.classList.add("xp-cols");
  if(app) app.insertAdjacentHTML("beforeend",`<div class="btn-row"><button class="btn" data-xpa="pdf">Fiche de cet élève (PDF)</button></div>`);
};
document.addEventListener("click",e=>{ const b=e.target.closest("[data-xpa],[data-xps],[data-xpc]"); if(!b) return; const D=b.dataset;
  if(D.xps!=null){ ui.xpSec=+D.xps; return keepScroll(render); } if(D.xpc){ ui.xpCol=D.xpc; return keepScroll(render); }
    if(D.xpa==="pdf") buildFichesPdf(ui.sid);
  else if(D.xpa==="creer") expCreer();
  else if(D.xpa==="annuler"){ ui.xp=null; render(); }
  else if(D.xpa==="methode"){ const m=ui.xp.m; ui.xp=null; ui.edTarget="lib"; ui.edM=m; go("oral","methodo"); }
  else if(D.xpa==="grille"){ const x=ui.xp; ui.xp=null; ui.edTarget="lib"; ui.edG=x.g; ui.linkM=x.m; ui.gMode="edit"; go("oral","grille"); } });

/* ---------- Élève : préparer cet oral ---------- */
const expChamps=d=>[...d.methodo.sections.filter(s=>/^x(al|so|ac)$/.test(s.id)||s.part).map(s=>["x_"+s.id,`${s.name} : mes résultats, mon analyse, ma conclusion`]),["x_src","Mes sources (organisme, date)"],["x_q","Questions possibles et mes réponses"]];
EXTRA_VIEWS["e-prep"]=()=>renderEPrep();
const expEPrep0=renderEPrep;
renderEPrep=function(){ expEPrep0(); const P=ui.prep||{}, d=devById(P.devId); if(!estExp(d)||!P.sid) return; const c=corrOf(d,P.sid), K=[...$("#main").querySelectorAll(".card")]; if(K.length<2) return;
  K[0].innerHTML=`<p>${esc(d.consigne).replace(/\n/g,"<br>")}</p>${(d.exp||{}).crit!==false?`<h2>🎯 Critères de réussite</h2><ul>${EXP_REUSSITE.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}<h2>💡 Conseils</h2><ul>${EXP_DIAPO.map(x=>`<li>${esc(x)}</li>`).join("")}</ul><div class="btn-row"><button class="btn" data-action="go" data-view="e-questions">Répéter avec le chrono</button></div>`;
  const b=K[1].querySelector(".btn-row"); K[1].innerHTML=`<p class="hint">Remplis cette fiche au fil de ta préparation. Elle est enregistrée sur la tablette et ton professeur peut la consulter.</p>`+expChamps(d).map(([k,l])=>`<label class="f">${esc(l)}<textarea class="prose sm" data-prep="${k}">${esc(c.prep[k]||"")}</textarea></label>`).join(""); const cp=b.querySelector('[data-action="prepCopy"]'); if(cp) cp.remove(); K[1].append(b); };
const v5FichePrep=d=>estExp(d)?expChamps(d):PREP_FIELDS;
