/* EPPCS 5.12 – Mon travail : l'élève sauvegarde son travail dans un fichier, le reprend sur un autre appareil,
   et l'efface d'une tablette partagée. Rien n'est envoyé sur internet : le fichier reste entre ses mains.
   Emilie BIDAULT et Quentin DELISLE */
ELEVE_VIEWS.push("e-travail");
const trEl=()=>isEleve()||!!ui.studentMode, trT=(x,n)=>String(x==null?"":x).slice(0,n||20000), trId=x=>/^[\w-]{1,60}$/.test(String(x||""))?String(x):uid(), trObj=x=>!!x&&typeof x==="object"&&!Array.isArray(x);
const trQui=()=>(isEleve()?S.enMoi:ui.trQui)||{};
const trNom=s=>norm(`${s.prenom||""} ${s.nom||""}`).replace(/[^a-z0-9]+/g," ").trim();
const trPlein=c=>c&&((c.tx&&txNb0(c.tx))||c.self&&Object.keys(c.self.it||{}).length||c.prep&&Object.values(c.prep).some(Boolean)||c.video&&((c.video.marks||[]).length||(c.video.counters||[]).length||(c.video.laps||[]).length));
const txNb0=x=>[x.t,x.t2].some(o=>o&&Object.values(o).some(v=>String(v||"").trim()));
/* les devoirs reçus sont communs à la classe : seul le travail au nom de l'élève part avec lui */
function trDevs(){ const n=trNom(trQui()); if(!isEleve()||!n) return []; return S.devoirs.flatMap(d=>studentsOf(d).filter(s=>trNom(s)===n&&trPlein((d.corr||{})[s.id])).map(s=>[d,s])); }
/* des devoirs sont commencés ici, mais pas au nom tapé : on le dit au lieu de les oublier en silence */
function trHors(){ const n=trNom(trQui()); return isEleve()&&!!n&&!S.devoirs.some(d=>studentsOf(d).some(s=>trNom(s)===n))&&S.devoirs.some(d=>Object.values(d.corr||{}).some(trPlein)); }
const TR_HORS="Ton nom n’est pas dans la liste de la classe : les devoirs commencés ici ne sont ni sauvegardés ni effacés avec ton travail.";
function trPrendre(){ const fic={}; Object.entries(S.fiches||{}).forEach(([k,v])=>{ if(fiPar(k)&&(!fiVide(v)||v.lu||Object.keys(v.docs||{}).length)) fic[k]=v; });
  return clone({fiches:fic, textes:enMiens().map(d=>({b:d.bacId,u:d.uid,p:txReg(d).parts,l:d.methodo.nLevels||4,el:d.el,tx:enC(d).tx||{t:{}},self:enC(d).self})), entr:S.trainings||{}, vt:S.vtFree, perso:S.expPerso||{}, exp:(S.experiences||[]).filter(x=>x.by==="eleve"), disp:S.disp,
    dev:trDevs().map(([d,s])=>{ const p=devPacket(d), c=d.corr[s.id]; ["rh","rc","rm"].forEach(k=>delete p[k]); if(p.c) p.c.st=p.c.st.filter(x=>x[0]===s.id); p.d.coGroups=null; return {p,s:s.id,c:{tx:c.tx,self:c.self,prep:c.prep,video:c.video}}; })}); }
function trListe(t){ const A=[], n=(k,a,b)=>{ if(k) A.push(v5Plur(k,a,b)); }, v=t.vt||{};
  n(Object.keys(t.fiches||{}).length,"fiche commencée","fiches commencées"); n((t.textes||[]).length,"texte d’entraînement","textes d’entraînement"); n(Object.keys(t.entr||{}).filter(k=>!(t.textes||[]).some(x=>x.b===k)).length,"sujet évalué","sujets évalués");
  n(new Set([...Object.entries(t.perso||{}).filter(([,p])=>Object.values(p||{}).some(Boolean)).map(([k])=>k),...(t.exp||[]).map(x=>x.id)]).size,"expérience","expériences"); if((v.marks||[]).length||(v.counters||[]).length||(v.laps||[]).length) A.push("1 analyse de vidéo"); n((t.dev||[]).length,"devoir","devoirs"); return A; }
const trEmpreinte=t=>{ let h=5381; const s=JSON.stringify(Object.assign({},t,{disp:0})); for(let i=0;i<s.length;i++) h=(h*33^s.charCodeAt(i))>>>0; return h+"-"+s.length; };
const trQuand=x=>{ const d=new Date(x); return isNaN(d)?"":d.toLocaleDateString("fr-FR",{day:"numeric",month:"long"})+" à "+d.toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"}).replace(":"," h "); };
function trEtat(){ const t=trPrendre(), L=trListe(t), s=S.trSauve; return {L, le:s&&s.le, ok:!!s&&s.h===trEmpreinte(t)}; }

function renderTravail(){ const E=trEtat(), q=trQui(), vide=!E.L.length;
  $("#main").innerHTML=v5Barre("","Mon travail").replace(/<span class="v5-pic[^]*?<\/span>/,v5Pic("🖋",1))+`
    <section class="tr-etat ${vide?"":E.ok?"ok":"non"}"><h2>${vide?"Rien n’est encore écrit sur cet appareil.":`Sur cet appareil : ${E.L.join(", ")}.`}</h2><p>${vide?"Ce que tu écris s’enregistre ici tout seul.":E.ok?`<b>Sauvegardé le ${trQuand(E.le)}.</b> Ton fichier est à jour.`:E.le?`<b>Modifié depuis ta sauvegarde du ${trQuand(E.le)}.</b> Sauvegarde à nouveau pour ne rien perdre.`:"<b>Pas encore sauvegardé dans un fichier.</b> Ton travail existe seulement ici."}</p>${trHors()?`<p><b>Attention.</b> ${TR_HORS}</p>`:""}</section>
    <div class="tr-g"><section class="card"><h2>Sauvegarder</h2><p>Crée un fichier avec tout ton travail, puis range-le dans ton espace personnel.</p><div class="en-parts"><label class="f">Prénom<input type="text" id="trPrenom" autocomplete="off" value="${esc(q.prenom||"")}"></label><label class="f">Nom<input type="text" id="trNom" autocomplete="off" value="${esc(q.nom||"")}"></label></div><button class="btn green" data-tr="sauver" ${vide?"disabled":""}>Sauvegarder mon travail</button><p class="hint">${isEleve()&&S.devoirs.length?"Écris ton nom comme dans la liste de la classe pour emporter aussi tes devoirs. ":""}Le fichier n’est pas protégé : garde-le pour toi.</p></section>
    <section class="card"><h2>Reprendre</h2><p>Sur un autre appareil, ouvre ton fichier pour continuer là où tu en étais.</p><label class="btn lane">Ouvrir mon fichier<input type="file" id="trFile" accept=".json,application/json" hidden></label><p class="hint">Le nom du fichier commence par « travail-eppcs ».</p></section>
    <section class="card"><h2>J’ai fini</h2><p>Sur une tablette partagée, efface ton travail avant de la rendre.</p><button class="btn" data-tr="fini" ${vide&&!q.nom&&!q.prenom?"disabled":""}>Effacer mon travail d’ici</button><p class="hint">Les fiches à apprendre et les ressources restent sur l’appareil.</p></section></div>`; }
EXTRA_VIEWS["e-travail"]=renderTravail;

/* renvoie true si le fichier est parti (partagé ou téléchargé), false si l'élève a annulé */
async function trPartager(blob,name){ try{ const f=new File([blob],name,{type:blob.type}); if(navigator.canShare&&navigator.canShare({files:[f]})){ await navigator.share({files:[f],title:"Mon travail EPPCS"}); return true; } }catch(e){ if(e&&e.name==="AbortError") return false; } dl(blob,name); return true; }
async function trSauver(){ const p=$("#trPrenom"), n=$("#trNom"), q=p?{prenom:p.value.trim(),nom:n.value.trim()}:trQui(); if(!q.prenom||!q.nom){ toast("Écris ton prénom et ton nom."); if(ui.view!=="e-travail") go("e-travail"); setTimeout(()=>{ const x=$("#trPrenom"); if(x) x.focus(); },50); return false; }
  q.classe=trQui().classe||""; if(isEleve()) S.enMoi=q; else ui.trQui=q; const t=trPrendre(), le=new Date().toISOString(), h=trEmpreinte(t);
  const ok=await trPartager(jsonBlob({app:"eppcs-correction",type:"travail",v:1,date:le,qui:q,travail:t}),`travail-eppcs-${safeName(q.prenom+" "+q.nom)}-${todayKey()}.json`);
  if(ok){ S.trSauve={le,h}; toast("Sauvegarde créée. Vérifie que ton fichier est bien rangé."); } persist(true); if(ui.view==="e-travail") render(); return ok; }

function trVider(){ trDevs().forEach(([d,s])=>{ delete d.corr[s.id]; }); S.fiches={}; S.entr=enRecus(); S.trainings={}; S.vtFree={marks:[],counters:[],laps:[]}; S.expPerso={}; S.experiences=(S.experiences||[]).filter(x=>x.by!=="eleve"); delete S.enMoi; delete S.trSauve; delete S.disp; ["fi","train","txE","prep","trQui","av","expPersoOpen","expEdit","v5pass","sid","fiAq"].forEach(k=>{ ui[k]=null; }); ui.expPersoOpen=null; }

/* remet le travail d'un fichier dans l'application, champ par champ */
function trPoser(o){ const t=o.travail, q=trObj(o.qui)?{prenom:trT(o.qui.prenom,60),nom:trT(o.qui.nom,60),classe:trT(o.qui.classe,40)}:{}; let rate=0;
  trVider(); if(isEleve()) S.enMoi=q; else ui.trQui=q;
  Object.entries(trObj(t.fiches)?t.fiches:{}).forEach(([k,v])=>{ if(!fiPar(k)||!trObj(v)){ rate++; return; } const c=Array.isArray(v.cles)?v.cles:[], r=(Array.isArray(v.rech)?v.rech:[]).filter(trObj).slice(0,6).map(x=>({a:trT(x.a),s:trT(x.s),y:trT(x.y,20)})); while(r.length<3) r.push({});
    S.fiches[k]={uid:trId(v.uid),syn:trT(v.syn),xc:trT(v.xc),xv:trT(v.xv),xl:trT(v.xl),xr:trT(v.xr),xs:trT(v.xs,300),xp:trT(v.xp),le:trT(v.le,10),rech:r,cles:[0,1,2,3].map(i=>trT(c[i]))}; const z=S.fiches[k], jr=x=>/^\d{4}-\d\d-\d\d$/.test(x||"")?x:""; if(jr(v.lu)) z.lu=v.lu; if(trObj(v.docs)){ z.docs={}; fiPar(k).plus.forEach(p=>{ const d=v.docs[p[1]]; if(trObj(d)){ const e=z.docs[p[1]]={}; if(jr(d.o)) e.o=d.o; if(jr(d.l)) e.l=d.l; } }); } if(trObj(v.env)&&jr(v.env.le)) z.env={le:v.env.le,h:+v.env.h||0}; });
  (Array.isArray(t.textes)?t.textes:[]).forEach(x=>{ if(!trObj(x)||!bacById(x.b)||!trObj(x.tx)||!trObj(x.tx.t)||enPour(x.b)){ rate++; return; } const P=TX_PARTS.map(y=>y[0]).filter(y=>(x.p||[]).includes(y)), d=enCreer(x.b,P.length?P:EN_TX.parts,{uid:trId(x.u)});
    if((d.methodo.nLevels||4)!==x.l&&(x.l===3||x.l===4)) convertScale(d,x.l); if(trObj(x.el)){ d.el.prenom=trT(x.el.prenom,60); d.el.nom=trT(x.el.nom,60); } const c=enC(d); c.tx=x.tx; if(trObj(x.self)&&trObj(x.self.it)) c.self=x.self; });
  Object.entries(trObj(t.entr)?t.entr:{}).forEach(([k,v])=>{ if(bacById(k)&&trObj(v)) S.trainings[k]={date:trT(v.date,20),it:trObj(v.it)?v.it:{}}; });
  if(trObj(t.vt)) ["marks","counters","laps"].forEach(k=>{ if(Array.isArray(t.vt[k])) S.vtFree[k]=t.vt[k]; });
  Object.entries(trObj(t.perso)?t.perso:{}).forEach(([k,v])=>{ if(/^[\w-]{1,60}$/.test(k)&&trObj(v)) S.expPerso[k]=Object.fromEntries(Object.entries(v).map(([a,b])=>[a,trT(b)])); });
  (Array.isArray(t.exp)?t.exp:[]).filter(trObj).forEach(x=>{ const y={id:trId(x.id),by:"eleve",aq:(Array.isArray(x.aq)?x.aq:[]).map(a=>trT(a,12)).filter(a=>/^[\w.-]+$/.test(a))}; ["ico","titre","question","outil","refs","methode","resultats","analyse","conclusion","indic"].forEach(k=>y[k]=trT(x[k])); if(!S.experiences.some(z=>z.id===y.id)) S.experiences.push(y); });
  if(trObj(t.disp)) S.disp={t:[0,1,2].includes(t.disp.t)?t.disp.t:0,facile:!!t.disp.facile,contraste:!!t.disp.contraste};
  if(isEleve()) (Array.isArray(t.dev)?t.dev:[]).forEach(x=>{ try{ let d=devById(x.p.d.id), sid=x.s; if(!d){ const k=x.p.c&&clsById(x.p.c.id), st=x.p.c&&x.p.c.st[0]; if(k){ if(st&&!k.students.some(s=>s.id===st[0])) k.students.push({id:st[0],nom:st[1],prenom:st[2],classe:st[3]||""}); delete x.p.c; } const rem=S.res.remis; d=applyDevoir(x.p); S.res.remis=rem; }
      if(!stById(d,sid)) throw 0; const c=corrOf(d,sid); ["tx","self","prep","video"].forEach(k=>{ if(trObj(x.c[k])) c[k]=x.c[k]; }); }catch(e){ rate++; } });
  S.trSauve={le:trT(o.date,40),h:trEmpreinte(trPrendre())}; return rate; }
function trLire(txt){ let o; try{ o=JSON.parse(txt); }catch(e){ return toast("⚠️ Ce fichier est illisible."); }
  if(!o||o.app!=="eppcs-correction"||o.type!=="travail"||!trObj(o.travail)) return toast("⚠️ Ce fichier n’est pas une sauvegarde de ton travail."); if(o.v>1) return toast("⚠️ Mets d’abord l’application à jour sur cet appareil.");
  const E=trEtat(), qui=`${trT((o.qui||{}).prenom,60)} ${trT((o.qui||{}).nom,60)}`.trim(), L=trListe(o.travail); ui.trLu=o;
  if(!E.L.length) return trReprendre();
  modal(`<h2>Remplacer le travail de cet appareil ?</h2><p>Ton fichier : <b>${esc(qui)}</b>, ${trQuand(o.date)}. Il contient ${L.join(", ")||"un travail vide"}.</p><p>Déjà sur cet appareil : <b>${esc(`${trQui().prenom||""} ${trQui().nom||""}`.trim()||"sans nom")}</b>, ${E.L.join(", ")}. ${E.ok?"Ce travail est sauvegardé.":"<b>Ce travail n’est pas sauvegardé et sera perdu.</b>"}</p><div class="btn-row tr-m"><button class="btn" data-action="modalClose">Annuler</button><button class="btn green" data-tr="poser">Remplacer par mon fichier</button></div>`); }
function trReprendre(){ const o=ui.trLu; ui.trLu=null; if(!o) return; const avant=clone(S); try{ const r=trPoser(o); persist(true); closeModal(); go("e-travail"); window.scrollTo(0,0); toast(r?`Travail repris, sauf ${v5Plur(r,"élément non reconnu","éléments non reconnus")}.`:"Ton travail est de retour."); }
  catch(e){ S=avant; persist(true); closeModal(); render(); toast("⚠️ Ce fichier est abîmé. Rien n’a été changé."); } }
function trFini(){ const E=trEtat(); modal(`<h2>Effacer ton travail de cet appareil ?</h2><p>${E.L.length?`Seront effacés : ${E.L.join(", ")}, et ton nom.`:"Ton nom sera effacé."}</p><p>${!E.L.length?"":E.ok?`<b>Ton travail est sauvegardé.</b> Vérifie que tu as bien ton fichier du ${trQuand(E.le)}.`:"<b>Attention, ton travail n’est pas sauvegardé.</b> Sans fichier, tu ne pourras pas le retrouver."}</p>${trHors()?`<p>${TR_HORS}</p>`:""}<div class="btn-row tr-m"><button class="btn" data-action="modalClose">Annuler</button>${E.L.length&&!E.ok?`<button class="btn danger" data-tr="effacer">Effacer sans sauvegarder</button><button class="btn green" data-tr="sauver-m">Sauvegarder d’abord</button>`:`<button class="btn danger" data-tr="effacer">Effacer</button>`}</div>`); }

document.addEventListener("click",async e=>{ const b=e.target.closest("[data-tr]"); if(!b) return; const a=b.dataset.tr;
  if(a==="ouvrir"){ go("e-travail"); window.scrollTo(0,0); }
  else if(a==="sauver") trSauver(); else if(a==="poser") trReprendre(); else if(a==="fini") trFini();
  else if(a==="sauver-m"){ closeModal(); if(await trSauver()) trFini(); }
  else if(a==="effacer"){ trVider(); persist(true); try{ sessionStorage.setItem("eppcs-fini","1"); }catch(x){} location.reload(); } });
document.addEventListener("change",e=>{ if(e.target.id==="trFile") readFile(e.target,trLire); });
try{ if(sessionStorage.getItem("eppcs-fini")){ sessionStorage.removeItem("eppcs-fini"); setTimeout(()=>toast("Ton travail est effacé. Tu peux passer la tablette."),400); } }catch(x){}

/* accès : accueil, réglages, bas du verso d'une fiche */
const trHome0=renderEHome; renderEHome=function(){ trHome0(); const s=$("#main .v5-doux"); if(!s) return; const E=trEtat(); s.insertAdjacentHTML("afterend",`<section class="card tr-home"><h2>${v5Pic("🖋",1)}Mon travail</h2><p>${E.L.length?`${ucFirst(E.L.join(", "))}. ${E.ok?"Sauvegardé.":"<b>Pas encore sauvegardé.</b>"}`:"Il s’enregistre tout seul sur cet appareil."}</p><button class="btn v5-gros" data-tr="ouvrir">Sauvegarder, reprendre, effacer</button></section>`); };
const trRegl0=EXTRA_VIEWS["e-regl"]; EXTRA_VIEWS["e-regl"]=function(){ trRegl0(); const c=$$("#main .card"); if(c[0]) c[0].insertAdjacentHTML("afterend",`<section class="card"><h2>${v5Pic("🖋",1)}Mon travail</h2><p class="hint">Pour changer d’appareil ou rendre une tablette partagée.</p><div class="btn-row"><button class="btn" data-tr="ouvrir">Sauvegarder, reprendre, effacer</button></div></section>`); };
