/* EPPCS 5.1 – Oral « Mes expériences personnelles » : méthode, grille, préparation, évaluation et pré-analyse du diaporama.
   Emilie BIDAULT et Quentin DELISLE. Le diaporama est lu sur l'appareil : il n'est ni envoyé, ni enregistré. */
"use strict";

/* ---------- Méthode et grille d'origine ---------- */
const expIt=(id,label,hint,mots,eleve,ok,part,miss,o)=>Object.assign({id,type:"simple",label,eleve,hint,ok,part,miss,mots},o||{});
const METHODO_EXP={id:"m-exp",exp:true,name:"Oral – mes expériences personnelles (diaporama commenté)",niveau:"1ère",kind:"oral",nLevels:4,sections:[
  {id:"xal",ico:"🍎",name:"Alimentation",mots:"alimentation, aliment, repas, nutri, calor, yazio, foodvisor, glucide, protéine",items:[
    expIt("al_outil","Outil utilisé","Nom de l'application, fonctions utilisées","yazio, foodvisor, myfitnesspal, fatsecret, application, journal alimentaire, macronutriment, glucide","J'ai présenté l'application et les fonctions utilisées","un outil de suivi alimentaire bien présenté","un outil de suivi alimentaire peu détaillé","présentez l'application utilisée et ses fonctions"),
    expIt("al_methode","Méthode","Semaine 1 libre, semaine 2 selon les recommandations, 14 jours","semaine 1, semaine 2, première semaine, deuxième semaine, 14 jours, deux semaines, 2 semaines, libre, recommandation","J'ai expliqué ma méthode sur deux semaines","une méthode de suivi alimentaire claire","une méthode de suivi alimentaire incomplète","expliquez la méthode : une semaine libre, une semaine selon les recommandations"),
    expIt("al_res","Résultats observés","Comparaison des deux semaines, graphique ou tableau","moyenne, augment, diminu, plus de, moins de, équilibr, comparaison, calorie, kcal","J'ai comparé mes deux semaines avec un graphique ou un tableau","une comparaison illustrée des deux semaines d'alimentation","des résultats sur l'alimentation peu comparés","comparez vos deux semaines d'alimentation à l'aide d'un graphique ou d'un tableau",{visuel:true}),
    expIt("al_analyse","Analyse personnelle","Différences, facilités et difficultés, effets ressentis","difficile, facile, difficult, énergie, fatigue, concentration, performance, ressenti, je me sens, je me suis senti","J'ai analysé les différences et mes ressentis","une analyse personnelle de votre alimentation et de ses effets","une analyse de votre alimentation à approfondir","analysez les différences entre les deux semaines et les effets ressentis"),
    expIt("al_concl","Conclusion","Équilibrée ou non, changements à garder","conclusion, équilibrée, conserver, garder, continuer, à long terme, changer, je vais","J'ai dit si mon alimentation est équilibrée et ce que je garde","une conclusion claire sur votre alimentation","une conclusion sur l'alimentation peu personnelle","concluez : votre alimentation est-elle équilibrée, quels changements garder ?")]},
  {id:"xso",ico:"😴",name:"Sommeil",mots:"sommeil, dorm, coucher, lever, nuit, endorm",items:[
    expIt("so_outil","Outil utilisé","Carnet du sommeil","carnet, agenda du sommeil, application, montre, tableau de suivi","J'ai présenté mon carnet du sommeil","un carnet du sommeil bien présenté","un outil de suivi du sommeil peu détaillé","présentez votre carnet du sommeil"),
    expIt("so_methode","Méthode","Cours et vacances : coucher, lever, durée, qualité ressentie","semaine de cours, vacances, coucher, lever, durée, qualité","J'ai expliqué les données relevées en cours et en vacances","une méthode de suivi du sommeil claire","une méthode de suivi du sommeil incomplète","précisez les données relevées : coucher, lever, durée, qualité ressentie"),
    expIt("so_res","Résultats observés","Moyenne par nuit, régularité, comparaison, graphique","moyenne, régulier, régularité, irrégulier, par nuit, heures, comparaison","J'ai comparé mon sommeil en cours et en vacances","une comparaison chiffrée et illustrée de votre sommeil","des résultats sur le sommeil peu comparés","donnez votre moyenne par nuit et comparez cours et vacances avec un graphique",{visuel:true}),
    expIt("so_analyse","Analyse personnelle","Recommandation 8 à 10 h, différences, causes possibles","8 à 10, 8h à 10h, recommandation, recommandé, écran, téléphone, stress, rythme scolaire, à cause, parce que","J'ai comparé aux recommandations et cherché les causes","une analyse de votre sommeil appuyée sur les recommandations","une analyse du sommeil à approfondir","comparez votre sommeil aux 8 à 10 heures recommandées et cherchez les causes"),
    expIt("so_concl","Conclusion","Effets sur la fatigue, l'attention, le sport ; pistes","conclusion, fatigue, attention, concentration, amélior, je pourrais, éviter, me coucher plus tôt","J'ai conclu et proposé des pistes d'amélioration","une conclusion sur le sommeil avec des pistes d'amélioration","une conclusion sur le sommeil sans piste précise","terminez la partie sommeil par des pistes d'amélioration")]},
  {id:"xac",ico:"🏃",name:"Activité physique",mots:"activité physique, sédentar, actif, active, écran, assis, pas par jour, podomètre, sport",items:[
    expIt("ac_ref","Références","Recommandations pour son âge, limiter les écrans","60 minutes, 60 min, 1 heure par jour, 1h par jour, oms, anses, recommandation, modérée à intense","J'ai rappelé les recommandations pour mon âge","des recommandations officielles bien rappelées","des recommandations peu précises","rappelez les recommandations : 60 minutes par jour, temps d'écran limité (OMS, 2020)"),
    expIt("ac_methode","Méthode","Cours et vacances sur 14 jours : EPS, sport, déplacements, temps assis","eps, club, entraînement, déplacement, marche, vélo, temps assis, écran, 14 jours, semaine de cours, vacances","J'ai expliqué ce que j'ai relevé pendant 14 jours","une méthode de suivi de l'activité claire","une méthode de suivi de l'activité incomplète","précisez ce que vous avez relevé : EPS, sport, déplacements, temps assis"),
    expIt("ac_res","Résultats observés","Temps d'activité, temps sédentaire, tableau ou diagramme","minutes, heures, moyenne, par jour, pas par jour, temps d'activité, sédentaire, comparaison","J'ai comparé mon temps actif et mon temps sédentaire","des résultats chiffrés et illustrés sur votre activité","des résultats sur l'activité peu comparés","présentez votre temps d'activité et votre temps sédentaire dans un tableau ou un diagramme",{visuel:true}),
    expIt("ac_analyse","Analyse personnelle","Conforme à l'OMS ? Points forts, points faibles, causes","conforme, atteint, objectif, point fort, points forts, point faible, points faibles, à cause, parce que, rythme scolaire","J'ai situé mon activité par rapport à l'OMS","une analyse personnelle de votre niveau d'activité","une analyse de l'activité à approfondir","situez-vous par rapport à l'OMS : points forts, points faibles, causes"),
    expIt("ac_concl","Conclusion","Actif, moyennement actif ou sédentaire ; actions","conclusion, moyennement actif, je suis actif, je suis active, sédentaire, progresser, je pourrais, action, objectif","J'ai dit si je suis actif et proposé des actions","une conclusion claire avec des actions pour progresser","une conclusion sur l'activité sans action précise","concluez : êtes-vous actif ou sédentaire, et que pouvez-vous changer ?")]},
  {id:"xen",ico:"📄",name:"Ensemble",items:[
    expIt("en_sources","Sources citées","Auteur, date : OMS, Programme national nutrition santé","oms, organisation mondiale de la santé, pnns, mangerbouger, anses, santé publique france, insv, haute autorité, ministère, inserm, http, www","J'ai cité mes sources avec leur date","des sources fiables citées","des sources peu nombreuses ou sans date","citez vos sources avec leur date",{type:"ref",auto:"sources",okRef:"des sources fiables, datées et bien utilisées",noref:"ajoutez la date et l'auteur de chaque source"}),
    expIt("en_conn","Connaissances du cours","Notions précises, chiffres repères","macronutriment, glucide, lipide, protéine, métabolisme, cycle, récupération, sommeil paradoxal, sommeil profond, intensité, endurance, sédentarité, santé physique, santé mentale, santé sociale","J'ai utilisé des connaissances du cours","des connaissances précises du cours","quelques connaissances du cours","appuyez-vous davantage sur les connaissances du cours"),
    expIt("en_visuels","Visuels","Graphiques, tableaux, captures d'écran","","J'ai ajouté des graphiques, des tableaux ou des captures","des graphiques et des tableaux lisibles et utiles","des visuels peu nombreux ou peu exploités","ajoutez des graphiques et des tableaux pour montrer vos résultats",{auto:"visuels"}),
    expIt("en_page","Mise en page","Phrases courtes, mots-clés, même style partout","","Mes diapos sont lisibles, avec peu de texte","un diaporama clair, qui sert de support à l'oral","des diapos encore trop écrites","réduisez le texte : phrases courtes et mots-clés",{auto:"page"}),
    expIt("en_sante","Liens avec la santé","Santé et activité physique dans l'analyse","santé, bien-être, maladie, fatigue, énergie, concentration, récupération, performance, surpoids, stress","J'ai fait le lien avec la santé et l'activité physique","des liens pertinents avec la santé et l'activité physique","des liens avec la santé à développer","reliez vos résultats à la santé et à l'activité physique")]},
  {id:"xor",ico:"🎙",name:"À l'oral",items:[
    expIt("or_debit","Débit et intonation","Ni trop vite, ni trop lent","","Mon débit et mon intonation sont adaptés","un débit et une intonation adaptés","un débit parfois mal adapté","adaptez votre débit et variez l'intonation",{auto:"ecoute"}),
    expIt("or_fluide","Fluidité","Peu d'arrêts, élocution claire","","Mon discours est fluide","un discours fluide et une élocution claire","un discours avec des arrêts répétés","entraînez-vous à voix haute pour gagner en fluidité",{auto:"ecoute"}),
    expIt("or_vocab","Vocabulaire","Mots précis de la spécialité","","J'utilise le vocabulaire de la spécialité","un vocabulaire précis et spécifique","un vocabulaire encore peu élaboré","employez davantage le vocabulaire de la spécialité",{auto:"ecoute"})]}]};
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
  if(!S||!S.lib||S.expv===1) return;
  if(!S.lib.methodos.some(m=>m.id==="m-exp")) S.lib.methodos.push(clone(METHODO_EXP));
  if(!S.lib.grids.some(g=>g.id==="g-exp")) S.lib.grids.push(clone(GRID_EXP));
  const p=(S.projets||[]).find(x=>x.id==="pj4"); if(p&&p.grille==="g-projet") p.grille="g-exp";
  S.expv=1; }
expInstalle(); persist();
const expRender0=render; render=function(){ expInstalle(); expRender0(); }; /* une sauvegarde restaurée peut venir d'une version plus ancienne */
/* mots de la pré-analyse : inutiles sur les tablettes des élèves */
const expSlim0=slimMethodo; slimMethodo=function(m){ const x=expSlim0(m); x.sections.forEach(s=>{ delete s.mots; s.items.forEach(i=>delete i.mots); }); return x; };
const expPacket0=devPacket; devPacket=function(d){ const p=expPacket0(d); if(d.exp) p.d.exp={pres:d.exp.pres,crit:d.exp.crit!==false}; return p; };
const estExp=d=>!!(d&&d.methodo&&d.methodo.exp);

/* ---------- Préparer l'oral ---------- */
function expPrepHtml(){
  const P=ui.xp, m=S.lib.methodos.find(x=>x.id===P.m), g=S.lib.grids.find(x=>x.id===P.g), par=m.sections.filter(s=>s.mots), M=S.lib.methodos.filter(x=>x.exp), G=S.lib.grids.filter(x=>x.kind==="oral");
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
function expConsigne(P,m){ const n=m.sections.filter(s=>s.mots&&!P.sans.includes(s.id)).map(s=>s.name.toLowerCase());
  return `Présentez vos expériences personnelles (${n.join(", ")}) menées sur 14 jours, avec une diapositive par thème : méthode, résultats, analyse personnelle et conclusion.\n${P.pres==="son"?"Enregistrez votre commentaire audio sur chaque diapositive.":"Vous présenterez votre diaporama à l'oral devant la classe."}\nLe diaporama sert de support : phrases courtes, graphiques, tableaux ou captures d'écran, sources citées.${P.sansCal&&!P.sans.includes("xal")?"\nPour l'alimentation, vous pouvez décrire la qualité et la régularité de vos repas, sans calories ni poids.":""}`; }
function expCreer(){
  const P=ui.xp, m=clone(S.lib.methodos.find(x=>x.id===P.m)), g=clone(S.lib.grids.find(x=>x.id===P.g)), k=clsById(P.k), p=S.projets.find(x=>x.id===P.p)||{}, q=aqByKey(refKey((p.aq||[])[0]||""));
  if(!m.sections.some(s=>s.mots&&!P.sans.includes(s.id))&&m.sections.some(s=>s.mots)) return toast("Choisissez au moins une partie.");
  const consigne=expConsigne(P,m); m.sections=m.sections.filter(s=>!P.sans.includes(s.id));
  if(P.sansCal) m.sections.forEach(s=>s.items.forEach(i=>{ if(i.id==="al_res"){ i.hint="Qualité et régularité des repas sur deux semaines (calories non demandées)"; i.mots="moyenne, augment, diminu, plus de, moins de, équilibr, comparaison, fruits, légumes, petit-déjeuner, régulier"; } }));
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

/* ---------- Lire un diaporama ---------- */
async function expZip(file){ /* lit seulement ce qui est utile : le fichier peut être lourd à cause des sons */
  const lire=async(a,b)=>new Uint8Array(await file.slice(a,b).arrayBuffer()), deb=Math.max(0,file.size-66000), fin=await lire(deb,file.size), fv=new DataView(fin.buffer); let e=-1;
  for(let i=fin.length-22;i>=0;i--) if(fv.getUint32(i,true)===0x06054b50){ e=i; break; } if(e<0) throw new Error("format");
  const taille=fv.getUint32(e+12,true), pos=fv.getUint32(e+16,true), n=fv.getUint16(e+10,true), cd=await lire(pos,pos+taille), v=new DataView(cd.buffer), dec=new TextDecoder(), F={}; let p=0;
  for(let k=0;k<n&&p+46<=cd.length;k++){ const nl=v.getUint16(p+28,true); F[dec.decode(cd.subarray(p+46,p+46+nl))]={m:v.getUint16(p+10,true),c:v.getUint32(p+20,true),o:v.getUint32(p+42,true)}; p+=46+nl+v.getUint16(p+30,true)+v.getUint16(p+32,true); }
  const octets=async nom=>{ const f=F[nom]; if(!f) return null; const h=new DataView((await lire(f.o,f.o+30)).buffer), a=f.o+30+h.getUint16(26,true)+h.getUint16(28,true), d=await lire(a,a+f.c); if(f.m===0) return d;
    if(!window.DecompressionStream) throw new Error("ancien"); return new Uint8Array(await new Response(new Blob([d]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer()); };
  return {noms:Object.keys(F),octets,xml:async nom=>{ const d=await octets(nom); return d?new DOMParser().parseFromString(dec.decode(d),"application/xml"):null; }}; }
const expTous=(x,nom)=>x?[...x.getElementsByTagNameNS("*",nom)]:[];
const expChemin=(base,cible)=>{ if(cible.startsWith("/")) return cible.slice(1); const P=base.split("/").slice(0,-1); cible.split("/").forEach(s=>{ if(s==="..") P.pop(); else if(s!==".") P.push(s); }); return P.join("/"); };
async function expLiens(z,nom){ const i=nom.lastIndexOf("/"), x=await z.xml(nom.slice(0,i)+"/_rels"+nom.slice(i)+".rels"), R={}; expTous(x,"Relationship").forEach(r=>{ if(r.getAttribute("TargetMode")!=="External") R[r.getAttribute("Id")]={t:(r.getAttribute("Type")||"").split("/").pop(),f:expChemin(nom,r.getAttribute("Target")||"")}; }); return R; }
function expDureeSon(u){ if(!u) return 0; const v=new DataView(u.buffer,u.byteOffset,u.byteLength); /* sons m4a et mp4 : durée inscrite dans le bloc mvhd */
  for(let i=4;i<u.length-32;i++) if(u[i]===0x6d&&u[i+1]===0x76&&u[i+2]===0x68&&u[i+3]===0x64){ const v1=u[i+4]===1, e=v.getUint32(i+(v1?24:16),false), d=v1?v.getUint32(i+32,false):v.getUint32(i+20,false); return e?d/e:0; } return 0; }
async function expPptx(file){
  const z=await expZip(file), pr=await z.xml("ppt/presentation.xml"); if(!pr) throw new Error("format"); const R=await expLiens(z,"ppt/presentation.xml"), D=[], sons=new Set(); let duree=0;
  for(const id of expTous(pr,"sldId")){ const r=R[id.getAttribute("r:id")||id.getAttributeNS("http://schemas.openxmlformats.org/officeDocument/2006/relationships","id")]; if(!r) continue; const x=await z.xml(r.f); if(!x) continue; if(x.documentElement.getAttribute("show")==="0") continue;
    const L=await expLiens(z,r.f), par=expTous(x,"p").filter(p=>/drawingml/.test(p.namespaceURI||"")).map(p=>expTous(p,"t").map(t=>t.textContent).join("").trim()).filter(Boolean);
    let graph=expTous(x,"chart").length; for(const l of Object.values(L)) if(l.t==="diagramData"){ const y=await z.xml(l.f); par.push(...expTous(y,"p").map(p=>expTous(p,"t").map(t=>t.textContent).join("").trim()).filter(Boolean)); }
    const medias=Object.values(L).filter(l=>["media","audio","video"].includes(l.t)).map(l=>l.f); medias.forEach(f=>sons.add(f));
    const img=expTous(x,"pic").filter(p=>!["audioFile","videoFile","media"].some(n=>expTous(p,n).length)).length;
    D.push({par,tab:expTous(x,"tbl").length,graph,img}); }
  for(const f of sons) if(/\.(m4a|mp4|mov|m4v)$/i.test(f)) duree+=expDureeSon(await z.octets(f));
  if(!D.length) throw new Error("vide"); return {type:"pptx",diapos:D,sons:sons.size,duree}; }
let expPdfLib=null;
function expChargePdf(){ return expPdfLib||(expPdfLib=new Promise((ok,ko)=>{ const s=document.createElement("script"); s.src="lib/pdf.min.js"; s.onload=()=>{ const L=window.pdfjsLib; if(!L) return ko(new Error("lecteur")); L.GlobalWorkerOptions.workerSrc="lib/pdf.worker.min.js"; ok(L); }; s.onerror=()=>{ expPdfLib=null; ko(new Error("lecteur")); }; document.head.append(s); })); }
async function expPdf(file){
  const L=await expChargePdf(), doc=await L.getDocument({data:new Uint8Array(await file.arrayBuffer()),isEvalSupported:false,disableFontFace:true}).promise, D=[];
  for(let i=1;i<=Math.min(doc.numPages,40);i++){ const p=await doc.getPage(i), t=await p.getTextContent(), par=[]; let l="", y=null;
    t.items.forEach(o=>{ if(o.str==null) return; const Y=Math.round(o.transform[5]); if(y!==null&&Math.abs(Y-y)>3&&l.trim()){ par.push(l.trim()); l=""; } y=Y; l+=o.str+(o.hasEOL?" ":""); }); if(l.trim()) par.push(l.trim());
    const op=await p.getOperatorList(), img=op.fnArray.filter(f=>f===L.OPS.paintImageXObject||f===L.OPS.paintInlineImageXObject).length; D.push({par,tab:0,graph:0,img}); }
  await doc.destroy(); if(!D.length) throw new Error("vide"); return {type:"pdf",diapos:D,sons:0,duree:0}; }

/* ---------- Pré-analyse : repère des mots et des visuels, ne juge pas la qualité ---------- */
/* phrases du modèle distribué aux élèves : elles ne comptent pas comme un travail de l'élève */
const EXP_MODELE=new Set(("expériences personnelles|ce que contient le diaporama|3 diapositives déjà titrées pour vous aider dans votre création|une structure claire pour :|décrire la méthode imposée|présenter vos résultats personnels|analyser vos données|conclure en proposant des pistes d'amélioration|outil utilisé|références|méthode|résultats observés|analyse personnelle|conclusion|nom de l'application|yazio / foodvisor / autre|fonctionnalités utilisées|suivi des repas|calories|répartition des macronutriments (glucides / lipides / protéines)|semaine 1 : alimentation libre|semaine 1 :|semaine 2 :|alimentation libre|semaine 2 : alimentation conforme aux recommandations de l'application|alimentation conforme aux recommandations de l'application|durée : 14 jours|comparaison entre les deux semaines :|apports caloriques|qualité des repas|équilibre nutritionnel|visuel attendu :|graphique et/ou tableau conseillé|différences entre les deux semaines|facilité ou difficulté à respecter les recommandations|effets ressentis :|énergie|fatigue|concentration|performances sportives|mon alimentation est-elle équilibrée ?|changements que je pourrais conserver à long terme|carnet du sommeil|semaine 1 : semaine de cours|semaine de cours|semaine 2 : semaine de vacances|semaine de vacances|données relevées :|heure de coucher / lever|durée de sommeil|qualité ressentie|moyenne d'heures de sommeil par nuit|régularité des horaires|comparaison cours / vacances|graphique conseillé|suis-je dans les recommandations (8 à 10h à mon âge) ?|causes possibles (écrans, stress, rythme scolaire…)|impact du sommeil sur :|attention en cours|pratique sportive|pistes d'amélioration|recommandations (âge) :|temps conseillé d'activité physique modérée à intense par jour|limiter la sédentarité (écrans)|suivi sur 14 jours :|eps|activités sportives|déplacements actifs|temps assis / écrans|temps d'activité physique quotidien|temps sédentaire|tableau ou diagramme|visuel attendu : tableau ou diagramme|suis-je conforme aux recommandations oms ?|points forts|points faibles|causes possibles (écrans, rythme scolaire…)|suis-je plutôt :|actif|moyennement actif|sédentaire|actions possibles pour progresser").split("|").map(expCle));
function expCle(s){ return norm(s).replace(/[’']/g,"'").replace(/\s+/g," ").trim(); }
const expMots=s=>String(s||"").split(/[,;\n]/).map(x=>x.trim()).filter(Boolean);
const expPlat=t=>String(t||"").normalize("NFC").replace(/[’]/g,"'").replace(/\s+/g," "), expNu=t=>[...t].map(c=>{ const n=norm(c); return n.length===c.length?n:c.toLowerCase().charAt(0)||c; }).join("");
/* mots de la liste présents dans le texte, écrits comme l'élève les a écrits ; « deja » : texte du modèle à déduire */
function expTrouve(texte,mots,deja){ const T=" "+expPlat(texte)+" ", N=expNu(T), V=deja?" "+expNu(expPlat(deja))+" ":"", pris=[], out=[];
  mots.slice().sort((a,b)=>b.length-a.length).forEach(m=>{ const k=expCle(m); if(!k) return; const re=()=>new RegExp("(^|[^a-z0-9])("+k.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+(k.length<=4?"(?![a-z0-9]))":"(?!ment)[a-z0-9]*)"),"gi"), L=[...N.matchAll(re())]; let reste=L.length-(V?[...V.matchAll(re())].length:0); if(reste<=0) return;
    for(const x of L){ const a=x.index+x[1].length, b=a+x[2].length; if(pris.some(([c,d])=>a<d&&b>c)) continue; pris.push([a,b]); const v=T.slice(a,b).trim(); if(!out.some(o=>expCle(o)===expCle(v))) out.push(v); break; } });
  return out; }
/* texte du modèle, par partie : utile pour un PDF, où les phrases sont redécoupées par colonnes */
const EXP_MODELE_TXT={xal:"suivi de l'alimentation (applications) analyse de mon alimentation sur 2 semaines outil utilisé méthode résultats observés analyse personnelle conclusion nom de l'application yazio foodvisor autre fonctionnalités utilisées suivi des repas calories répartition des macronutriments glucides lipides protéines semaine 1 : alimentation libre semaine 2 : alimentation conforme aux recommandations de l'application durée : 14 jours comparaison entre les deux semaines apports caloriques qualité des repas équilibre nutritionnel visuel attendu graphique et/ou tableau conseillé différences entre les deux semaines facilité ou difficulté à respecter les recommandations effets ressentis énergie fatigue concentration performances sportives mon alimentation est-elle équilibrée changements que je pourrais conserver à long terme",
  xso:"suivi du sommeil (carnet du sommeil) mon sommeil : semaine de cours vs semaine de vacances outil utilisé méthode résultats observés analyse personnelle conclusion carnet du sommeil semaine 1 : semaine de cours semaine 2 : semaine de vacances données relevées heure de coucher lever durée de sommeil qualité ressentie moyenne d'heures de sommeil par nuit régularité des horaires comparaison cours vacances visuel attendu graphique conseillé suis-je dans les recommandations 8 à 10h à mon âge différences entre les deux semaines causes possibles écrans stress rythme scolaire impact du sommeil sur fatigue attention en cours pratique sportive pistes d'amélioration",
  xac:"activité physique et sédentarité suis-je actif ou sédentaire références méthode résultats observés analyse personnelle conclusion recommandations âge temps conseillé d'activité physique modérée à intense par jour limiter la sédentarité écrans semaine 1 : semaine de cours semaine 2 : semaine de vacances suivi sur 14 jours eps activités sportives déplacements actifs temps assis écrans temps d'activité physique quotidien temps sédentaire comparaison cours vacances visuel attendu tableau ou diagramme suis-je conforme aux recommandations oms points forts points faibles différences entre les deux semaines causes possibles écrans rythme scolaire suis-je plutôt actif moyennement actif sédentaire actions possibles pour progresser",
  _:"expériences personnelles ce que contient le diaporama 3 diapositives déjà titrées pour vous aider dans votre création une structure claire pour décrire la méthode imposée présenter vos résultats personnels analyser vos données conclure en proposant des pistes d'amélioration conseils vous pouvez ajouter des graphiques tableaux captures d'écran des applications réduire le texte phrases courtes mots-clés illustrer avec des pictogrammes critères de réussite recueils visibles données personnelles analysées comparaisons claires accompagnées de visuels justifications écrites et orales avec différents champs de justification liens avec la santé et l'activité physique présentation claire et structurée le diaporama sert de support à l'oral pas de rédaction complète"};
const expJetons=t=>expNu(expPlat(t)).split(/[^a-z0-9]+/).filter(w=>w.length>3);
function expModeleDe(t){ const J=new Set(expJetons(t)); let best=null, m=.55; Object.values(EXP_MODELE_TXT).forEach(v=>{ const U=[...new Set(expJetons(v))], c=U.filter(w=>J.has(w)).length/U.length; if(c>=m){ m=c; best=v; } }); return best; }
function expAnalyse(m,R){
  const D=R.diapos.map(d=>{ const propre=d.par.filter(p=>!EXP_MODELE.has(expCle(p).replace(/^[•\-–]\s*/,""))); return {...d,propre,texte:propre.join(" \n "),titre:d.par.join(" \n "),modele:d.par.length-propre.length,mots:propre.join(" ").split(/\s+/).filter(Boolean).length}; });
  D.forEach(d=>{ d.dej=expModeleDe(d.texte)||""; if(d.dej){ const k=d.dej.split(/\s+/).length; d.modele+=k; d.mots=Math.max(0,d.mots-k); } });
  const muettes=D.filter(d=>d.mots<15&&d.img&&!d.dej), peu=D.reduce((a,d)=>a+d.mots,0)<15;
  const it={}, note={}, P=m.sections.filter(s=>s.mots), q=L=>L.slice(0,3).map(x=>`« ${x} »`).join(", ");
  const nb=(t,s)=>{ const N=expCle(t); return expMots(s.mots).reduce((a,k)=>a+(N.split(expCle(k)).length-1),0); };
  D.forEach(d=>{ const S0=P.map(s=>nb(d.texte,s)+2*nb(d.par.slice(0,2).join(" "),s)), M=Math.max(0,...S0); d.sec=M>=2?P[S0.indexOf(M)].id:null; });
  const tout=D.map(d=>d.texte).join(" \n "), vis=D.reduce((a,d)=>a+d.tab+d.graph,0), img=D.reduce((a,d)=>a+d.img,0);
  m.sections.forEach(s=>{ const L=s.mots?D.filter(d=>d.sec===s.id):D, txt=L.map(d=>d.texte).join(" \n "), dej=L.map(d=>d.dej).join(" "), n=L.reduce((a,d)=>a+d.mots,0), im=L.reduce((a,d)=>a+d.img,0);
    s.items.forEach(i=>{ const id=i.id;
      if(i.auto==="ecoute"){ note[id]=R.sons?`À écouter : ${R.sons} son${R.sons>1?"s":""}${R.duree?`, ${fmtMS(R.duree*1000)}`:""}`:"À écouter"; return; }
      if(i.auto==="visuels"){ if(R.type==="pdf"){ note[id]="À vérifier : les graphiques ne sont pas reconnus dans un PDF"; return; } it[id]=vis?2:img?1:0; note[id]=vis||img?[["tableau",D.reduce((a,d)=>a+d.tab,0)],["graphique",D.reduce((a,d)=>a+d.graph,0)],["image",img]].filter(x=>x[1]).map(([l,x])=>`${x} ${l}${x>1?(l==="tableau"?"x":"s"):""}`).join(", "):"Aucun visuel trouvé"; return; }
      if(i.auto==="page"){ if(peu){ note[id]="À vérifier"; return; } const x=Math.max(...D.map(d=>d.mots)), k=D.findIndex(d=>d.mots===x)+1; it[id]=x<=90?2:x<=180?1:0; note[id]=x<=90?`${x} mots au plus par diapo`:`Diapo ${k} : ${x} mots`; return; }
      if(!L.length&&muettes.length){ note[id]="Diapos en images : à vérifier"; return; } if(!s.mots&&peu){ if(muettes.length) note[id]="Diapos en images : à vérifier"; else { it[id]=0; note[id]="Non trouvé"; } return; }
      if(!L.length){ it[id]=0; note[id]="Diapo non trouvée"; return; }
      if(s.mots&&n<15&&dej.trim()){ it[id]=0; note[id]="Modèle non rempli"; return; }
      if(s.mots&&n<15){ note[id]=im?"Texte dans une image : à vérifier":"Très peu de texte : à vérifier"; if(!im) it[id]=0; return; }
      const T=expTrouve(txt,expMots(i.mots),dej); if(!expMots(i.mots).length){ note[id]="À vérifier"; return; }
      if(i.auto==="sources"){ const date=/\b(19|20)\d\d\b/.test(tout); it[id]=T.length?(date?2:1):0; note[id]=T.length?q(T)+(date?"":", sans date"):"Aucune source trouvée"; return; }
      let v=T.length>=2?2:T.length?1:0; if(i.visuel&&v===2&&!L.some(d=>d.tab||d.graph||d.img)&&R.type!=="pdf"){ v=1; note[id]=q(T)+", sans visuel"; } else note[id]=T.length?q(T):"Non trouvé";
      it[id]=v; }); });
  const mod=D.reduce((a,d)=>a+d.modele,0);
  return {it,note,resume:`${v5Plur(D.length,"diapo","diapos")}${R.type==="pdf"?"":`, ${v5Plur(vis+img,"visuel","visuels")}, ${v5Plur(R.sons,"son","sons")}`}${mod>8?". Des textes du modèle sont encore présents, ils n'ont pas été comptés":""}`}; }
async function expCharge(file){
  const d=curDev(), sid=ui.sid; if(!file||!estExp(d)) return; toast("Lecture du diaporama…");
  try{ const n=file.name.toLowerCase(); let R; if(/\.(pptx|ppsx|pptm)$/.test(n)) R=await expPptx(file); else if(/\.pdf$/.test(n)||file.type==="application/pdf") R=await expPdf(file); else throw new Error(/\.ppt$|\.pps$/.test(n)?"vieux":"format");
    const A=expAnalyse(d.methodo,R), c=corrOf(d,sid); Object.entries(A.it).forEach(([k,v])=>{ if(c.it[k]==null||c.pre&&c.pre.it[k]===c.it[k]) c.it[k]=v; });
    c.pre={it:A.it,note:A.note,resume:A.resume}; ui.xpOuvert=sid; persist(); render(); toast("Pré-analyse terminée. À vérifier."); }
  catch(e){ const M={vieux:"Ancien format PowerPoint : enregistrez le fichier en .pptx ou en PDF.",ancien:"Cet appareil est trop ancien pour lire un PowerPoint. Essayez avec un PDF, ou remplissez à la main.",vide:"Ce diaporama est vide.",lecteur:"Le lecteur de PDF n'a pas pu s'ouvrir. Réessayez avec internet."};
    toast(M[e&&e.message]||"Fichier non reconnu. Choisissez un PowerPoint (.pptx) ou un PDF."); } }

/* ---------- Évaluer : méthode à gauche, note officielle à droite ---------- */
const expBoutonFichier=(t,c)=>`<label class="btn ${c||""}">${t}<input type="file" class="xp-file" accept=".pptx,.ppsx,.pdf,application/pdf,application/vnd.openxmlformats-officedocument.presentationml.presentation" hidden></label>`;
const expCopie0=renderCopie;
renderCopie=function(){
  expCopie0(); const d=curDev(); if(!estExp(d)||ui.view!=="copie") return; const c=corrOf(d,ui.sid), m=$("#main"); if(c.abs) return;
  const pan=m.querySelector(".oral-panel"); if(pan){ const V=[...pan.children]; if((d.exp||{}).pres!=="classe") pan.remove(); else if(V[1]) V[1].remove(); }
  const cols=m.querySelector(".corr-cols"), app=cols.nextElementSibling;
  if(!hasAny(c)&&!c.pre&&ui.xpOuvert!==ui.sid){
    cols.outerHTML=`<div class="xp-duo"><section class="card"><h2>✍️ Remplir moi-même</h2><ul><li>Vérifiez la méthode en écoutant l'élève, diapo par diapo.</li><li>La note officielle se calcule à côté, au fur et à mesure.</li><li>Chaque critère peut être affiné par ${nf(d.grid.step)} point.</li></ul><div class="btn-row"><button class="btn primary" data-xpa="main">Commencer</button></div></section>
      <section class="card"><h2>📂 Charger le diaporama</h2><ul><li>PowerPoint (.pptx) ou PDF. Depuis Google Slides ou Canva, téléchargez d'abord le fichier.</li><li>L'application cherche les attendus, les tableaux, les images et les sources.</li><li>Elle pré-remplit la méthode. Vous vérifiez, puis vous décidez.</li></ul><div class="btn-row">${expBoutonFichier("Choisir le fichier","green")}</div></section></div>
      <section class="card v5-doux"><h2>🔒 Ce que la pré-analyse ne fait pas</h2><ul><li>Elle n'écoute pas les sons : l'exposé audio et le vocabulaire restent à évaluer.</li><li>Elle ne lit pas le texte contenu dans une image, comme une capture d'écran.</li><li>Elle repère des mots, elle ne juge pas la qualité : elle propose au plus « Présent ».</li><li>Le fichier reste sur votre appareil. Il n'est ni envoyé, ni enregistré.</li></ul></section>`;
    if(app) app.remove(); return; }
  const g=cols.querySelector(".corr-left .card"), dr=cols.querySelector(".corr-right .card"), C=[...g.querySelectorAll(".sec-card")], X=d.methodo.sections;
  g.querySelector("h2").textContent="✅ Vérification de la méthode"; dr.querySelector("h2").textContent="📋 Note officielle";
  const i=Math.min(ui.xpSec||0,X.length-1);
  C[0].insertAdjacentHTML("beforebegin",`<div class="xp-pre ${c.pre?"":"vide"}">${c.pre?`<span><b>Pré-analyse à vérifier.</b> ${esc(c.pre.resume)}.</span><span class="btn-row"><button class="btn v5-lien" data-xpa="zero">Repartir de zéro</button>${expBoutonFichier("Autre fichier","v5-lien")}</span>`:`<span><b>Remplissage à la main.</b></span>${expBoutonFichier("Charger le diaporama","v5-lien")}`}</div>
    <div class="xp-sec" role="group" aria-label="Parties de la méthode">${X.map((s,k)=>`<button type="button" class="tab ${k===i?"on":""}" aria-pressed="${k===i}" data-xps="${k}">${v5Pic(s.ico)}<span>${esc(s.name)}<small>${s.items.filter(x=>c.it[x.id]!=null).length} sur ${s.items.length}</small></span></button>`).join("")}</div>`);
  C.forEach((x,k)=>{ if(k!==i) return x.remove(); if(c.pre) [...x.querySelectorAll(".it-row")].forEach((r,n)=>{ const it=X[k].items[n], t=c.pre.note[it.id]; if(!t) return; const s=r.querySelector("small"); r.title=it.hint||""; if(s) s.textContent=t; else r.querySelector(".it-txt").insertAdjacentHTML("beforeend",`<small>${esc(t)}</small>`); }); });
  [...dr.querySelectorAll(".crit")].forEach((x,k)=>{ const id=x.querySelector(".lvb").dataset.cr, cr=d.grid.criteria.find(y=>y.id===id), p=scoreOf(d,c).by[id], st=d.grid.step||.25, r=x.querySelector(".pt-row"), B=(v,s,l)=>`<button type="button" class="btn xp-pas" data-action="setPts" data-scope="prof" data-cr="${id}" data-v="${Math.min(cr.max,Math.max(0,Math.round(((p||0)+v)*100)/100))}" aria-label="${l} ${nf(st)} point, ${esc(cr.name.split(" : ")[0])}">${s}</button>`;
    r.remove(); const n=x.querySelector(".crit-pts"); n.outerHTML=`<span class="xp-pts">${B(-st,"−","Enlever")}${n.outerHTML}${B(st,"+","Ajouter")}</span>`; const nm=x.querySelector(".crit-name"); nm.textContent=cr.name.split(" : ")[0]; nm.title=cr.name; });
  const sc=scoreOf(d,c), vus=d.grid.criteria.filter(x=>sc.by[x.id]!=null), reste=d.grid.criteria.length-vus.length, nb=$("#noteBig"); if(reste&&vus.length&&nb){ nb.querySelector("small").textContent="/"+nf(vus.reduce((a,x)=>a+(+x.max||0),0)); nb.insertAdjacentHTML("beforebegin",`<span class="hint">${reste>1?reste+" critères à remplir":"1 critère à remplir"}</span>`); }
  cols.insertAdjacentHTML("beforebegin",`<div class="seg xp-bascule" role="group" aria-label="Affichage"><button type="button" aria-pressed="${ui.xpCol!=="n"}" data-xpc="m">Méthode</button><button type="button" aria-pressed="${ui.xpCol==="n"}" data-xpc="n">Note officielle</button></div>`); cols.dataset.col=ui.xpCol==="n"?"n":"m"; cols.classList.add("xp-cols");
  if(app) app.insertAdjacentHTML("beforeend",`<div class="btn-row"><button class="btn" data-xpa="pdf">Fiche de cet élève (PDF)</button></div>`);
};
document.addEventListener("click",e=>{ const b=e.target.closest("[data-xpa],[data-xps],[data-xpc]"); if(!b) return; const D=b.dataset;
  if(D.xps!=null){ ui.xpSec=+D.xps; return keepScroll(render); } if(D.xpc){ ui.xpCol=D.xpc; return keepScroll(render); }
  const d=curDev(), c=d&&ui.sid?corrOf(d,ui.sid):null;
  if(D.xpa==="main"){ ui.xpOuvert=ui.sid; ui.xpSec=0; render(); }
  else if(D.xpa==="zero") confirmBox("Repartir de zéro ?","Les éléments cochés et les points de cet élève sont effacés. L'appréciation modifiée à la main est gardée.","Effacer",()=>{ c.it={}; c.man={}; c.pts={}; delete c.pre; ui.xpOuvert=ui.sid; persist(); render(); });
  else if(D.xpa==="pdf") buildFichesPdf(ui.sid);
  else if(D.xpa==="creer") expCreer();
  else if(D.xpa==="annuler"){ ui.xp=null; render(); }
  else if(D.xpa==="methode"){ const m=ui.xp.m; ui.xp=null; ui.edTarget="lib"; ui.edM=m; go("oral","methodo"); }
  else if(D.xpa==="grille"){ const x=ui.xp; ui.xp=null; ui.edTarget="lib"; ui.edG=x.g; ui.linkM=x.m; ui.gMode="edit"; go("oral","grille"); } });
document.addEventListener("change",e=>{ const t=e.target; if(t.classList&&t.classList.contains("xp-file")){ const f=t.files&&t.files[0]; expCharge(f); t.value=""; } });

/* ---------- Élève : préparer cet oral ---------- */
const expChamps=d=>[...d.methodo.sections.filter(s=>/^x(al|so|ac)$/.test(s.id)||s.mots).map(s=>["x_"+s.id,`${s.name} : mes résultats, mon analyse, ma conclusion`]),["x_src","Mes sources (organisme, date)"],["x_q","Questions possibles et mes réponses"]];
EXTRA_VIEWS["e-prep"]=()=>renderEPrep();
const expEPrep0=renderEPrep;
renderEPrep=function(){ expEPrep0(); const P=ui.prep||{}, d=devById(P.devId); if(!estExp(d)||!P.sid) return; const c=corrOf(d,P.sid), K=[...$("#main").querySelectorAll(".card")]; if(K.length<2) return;
  K[0].innerHTML=`<p>${esc(d.consigne).replace(/\n/g,"<br>")}</p>${(d.exp||{}).crit!==false?`<h2>🎯 Critères de réussite</h2><ul>${EXP_REUSSITE.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}<h2>💡 Conseils</h2><ul>${EXP_DIAPO.map(x=>`<li>${esc(x)}</li>`).join("")}</ul><div class="btn-row"><button class="btn" data-action="go" data-view="e-questions">Répéter avec le chrono</button></div>`;
  const b=K[1].querySelector(".btn-row"); K[1].innerHTML=`<p class="hint">Remplis cette fiche au fil de ta préparation. Elle est enregistrée sur la tablette et ton professeur peut la consulter.</p>`+expChamps(d).map(([k,l])=>`<label class="f">${esc(l)}<textarea class="prose sm" data-prep="${k}">${esc(c.prep[k]||"")}</textarea></label>`).join(""); const cp=b.querySelector('[data-action="prepCopy"]'); if(cp) cp.remove(); K[1].append(b); };
const v5FichePrep=d=>estExp(d)?expChamps(d):PREP_FIELDS;
