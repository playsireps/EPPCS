/* EPPCS 5.3 – Rédaction sur tablette : l'élève tape son texte, le relit avec le crayon 4 couleurs, s'auto-évalue,
   l'améliore ; l'enseignant récupère les deux versions et les évalue avec la méthode et la grille habituelles.
   d.tx = réglages du devoir ; c.tx = textes d'un élève (t première version, t2 version améliorée) ; c.v2 = évaluation de la version améliorée.
   Emilie BIDAULT et Quentin DELISLE */
const TX_PARTS=[["intro","Introduction","introduction"],["dev","Développement","développement"],["concl","Conclusion","conclusion"]];
const TX_COUL={b:["Bleu","Idées et notions-clés"],r:["Rouge","Cours et connaissances"],v:["Vert","Documents du sujet"],n:["Noir","Exemples et expériences"]};
const TX_DEF={on:false,parts:["intro"],eval:"choix",ch:true,quand:"auto",note:"max",lim:"",aide:true,ouv:false};
const TX_NOTE={max:"la meilleure",v2:"la version améliorée",v1:"la première"};
const txOn=d=>!!(d&&d.tx&&d.tx.on&&!isOral(d));
const txReg=d=>Object.assign({},TX_DEF,d.tx||{});
const txNom=d=>{ const P=txReg(d).parts; return P.length===1?{intro:"mon introduction",dev:"mon développement",concl:"ma conclusion"}[P[0]]:"mon texte"; };
const txMots=t=>(String(t||"").match(/[\p{L}\p{N}][\p{L}\p{N}’'-]*/gu)||[]).length;
const txNb=(d,t)=>txReg(d).parts.reduce((n,p)=>n+txMots((t||{})[p]),0);

/* ---------- Méthode et grille limitées aux parties demandées ---------- */
function txPartie(s){ const n=norm(s.id+" "+s.name); return /intro/.test(n)?"intro":/concl/.test(n)?"concl":/forme|redaction|langue/.test(n)?"forme":"dev"; }
function txPlein(d){ const t=d.tx||{};
  if(t.mf){ const F=t.mf; F.nLevels=d.methodo.nLevels; d.methodo.sections.forEach(s=>{ const i=F.sections.findIndex(x=>x.id===s.id); if(i>=0) F.sections[i]=s; else F.sections.push(s); }); d.methodo=F; delete t.mf; }
  if(t.gf){ const F=t.gf; F.step=d.grid.step; d.grid.criteria.forEach(c=>{ const i=F.criteria.findIndex(x=>x.id===c.id); if(i>=0) F.criteria[i]=c; else F.criteria.push(c); }); d.grid=F; delete t.gf; } }
function txFiltre(d){ if(!txOn(d)) return; const P=txReg(d).parts; if(P.length===3) return;
  if(d.methodo.sections.some(s=>!P.includes(txPartie(s)))&&d.methodo.sections.some(s=>P.includes(txPartie(s)))){ d.tx.mf=clone(d.methodo); d.methodo.sections=d.methodo.sections.filter(s=>P.includes(txPartie(s))); invalidate(d.methodo); }
  const ids=new Set(allItems(d.methodo).map(i=>i.id)), part=c=>{ const L=(c.links||[]).filter(l=>l[1]>0), t=L.reduce((a,l)=>a+l[1],0); return t?L.filter(l=>ids.has(l[0])).reduce((a,l)=>a+l[1],0)/t:0; };
  const G=d.grid.criteria.filter(c=>part(c)>.5); if(G.length&&G.length<d.grid.criteria.length){ d.tx.gf=clone(d.grid); d.grid.criteria=G; d.grid.groups=d.grid.groups.filter(g=>G.some(c=>c.group===g.id)); } }

/* ---------- Phrases et couleurs ---------- */
function txPhrases(t){ /* un tableau de phrases par paragraphe */
  return String(t||"").split(/\n+/).map(p=>p.trim()).filter(Boolean).map(p=>{ const R=[]; let a=0;
    for(let i=0;i<p.length;i++){ if(!".!?…".includes(p[i])) continue; let j=i+1; while(j<p.length&&".!?…»\")”".includes(p[j])) j++; let k=j; while(k<p.length&&/\s/.test(p[k])) k++; if(k<p.length&&p[k]==="»") k=j=k+1;
      while(k<p.length&&/\s/.test(p[k])) k++;
      const avant=(p.slice(a,i).match(/([\p{L}]+)$/u)||["",""])[1];
      if(k<p.length&&(k===j||!/[\p{Lu}«"“\d–-]/u.test(p[k])||(p[i]==="."&&(/^(ex|cf|etc|doc|art|vol|fig|dr|pr|st|m|mme|p|n)$/i.test(avant)||(avant.length===1&&/\p{Lu}/u.test(avant)))))){ i=j-1; continue; }
      R.push(p.slice(a,j).trim()); a=k; i=k-1; }
    if(a<p.length) R.push(p.slice(a).trim()); return R.filter(Boolean); }); }
const TX_RE={doc:/\bdoc(?:ument)?s?\.?\s*(?:n[°o]\s*)?\d|\b(?:premier|deuxi[eè]me|second|troisi[eè]me|quatri[eè]me|dernier) document|\bdocuments? (?:du sujet|propos[eé]s?)/i,
  src:/\b(?:OMS|HAS|INSERM|ANSES|INJEP|CNOSF|INSEP|ONAPS|CIO|AFLD)\b|sant[eé] publique france|\bminist[eè]re\b|\bselon\b|\bd[’']apr[eè]s\b/i, date:/\([^)]*\b(?:1[89]|20)\d\d\b[^)]*\)|\b(?:en|de) (?:1[89]|20)\d\d\b/,
  ex:/\bpar exemple\b|\bj[’']ai\b|\bmon exp[eé]rience\b|\bpersonnellement\b|\ben (?:cours|classe) d[’']EPS\b|\bnous avons (?:fait|pratiqu[eé]|test[eé])/i,
  plan:/\b(?:dans un premier temps|dans un second temps|tout d[’']abord|d[’']abord|premi[eè]rement|deuxi[eè]mement|nous (?:verrons|proposerons|allons|montrerons|aborderons)|premi[eè]re partie|seconde partie)\b/i};
function txAuto(p){ return /\?\s*[»"”)]*$/.test(p)?"b":TX_RE.doc.test(p)?"v":TX_RE.src.test(p)||TX_RE.date.test(p)?"r":TX_RE.ex.test(p)?"n":TX_RE.plan.test(p)?"b":"-"; }
/* couleurs d'une partie : une lettre par phrase ; les choix de l'élève (tx._c) passent avant les propositions */
function txCouleurs(d,tx,t,p){ const c=((tx._c||{})[p])||{}, aide=txReg(d).aide; return txPhrases((t||{})[p]).flat().map(x=>c[x]||(aide?txAuto(x):"-")).join(""); }
const txMarque=(x,c,plus)=>TX_COUL[c]?`<mark class="tx-m ${c}" ${plus||""}>${esc(x)}</mark>`:`<span class="tx-m" ${plus||""}>${esc(x)}</span>`;
function txTexteHtml(d,t,m,avant){ const P=txReg(d).parts;
  return P.map(p=>{ const G=txPhrases((t||{})[p]), n=G.flat().length, k=(m||{})[p]&&m[p].length===n?m[p]:G.flat().map(txAuto).join(""), V=avant?new Set(txPhrases(avant[p]).flat()):null; let i=0;
    return `${P.length>1?`<h3>${TX_PARTS.find(x=>x[0]===p)[1]}</h3>`:""}${G.map(L=>{ /* phrases voisines ajoutées : un seul bloc */
      const B=[]; L.forEach(x=>{ const neuf=!!V&&!V.has(x), h=txMarque(x,k[i++]); if(B.length&&B[B.length-1][0]===neuf) B[B.length-1][1].push(h); else B.push([neuf,[h]]); });
      return B.map(([neuf,h])=>neuf?`<p class="tx-plus"><b>Ajouté ou modifié</b>${h.join(" ")}</p>`:`<p>${h.join(" ")}</p>`).join(""); }).join("")||`<p class="hint">Rien n’est écrit pour cette partie.</p>`}`; }).join(""); }
const txLegende=()=>`<ul class="tx-leg" aria-label="Code couleur">${Object.entries(TX_COUL).map(([k,[,l]])=>`<li><i class="tx-m ${k}" aria-hidden="true"></i>${l}</li>`).join("")}</ul>`;
/* ce qui est repéré, ce qui est à vérifier : aucune note */
function txReperes(d,t){ const P=txReg(d).parts, ok=[], non=[];
  P.forEach(p=>{ const S1=txPhrases((t||{})[p]).flat(), tout=S1.join(" "), nom=P.length>1?TX_PARTS.find(x=>x[0]===p)[2]+" : ":""; const add=(l,titre,s)=>l.push([nom?ucFirst(nom+titre.charAt(0).toLowerCase()+titre.slice(1)):titre,s]);
    if(p!=="concl"&&d.docs.length){ const vus=new Set(); (tout.match(/\bdoc(?:ument)?s?\.?\s*(?:n[°o]\s*)?\d(?:\s*(?:,|et|\/|-)\s*\d)*/gi)||[]).forEach(x=>(x.match(/\d/g)||[]).forEach(n=>vus.add(+n)));
      ["premier","deuxi[eè]me|second","troisi[eè]me","quatri[eè]me"].forEach((r,i)=>{ if(new RegExp("\\b(?:"+r+") document","i").test(tout)) vus.add(i+1); });
      const N=d.docs.map((_,i)=>i+1), V=N.filter(n=>vus.has(n)), M=N.filter(n=>!vus.has(n));
      if(V.length) add(ok,V.length>1?"Documents "+V.join(" et ").replace(/ et (?=.* et )/g,", "):"Document "+V[0],V.length>1?"Cités dans ton texte":"Cité dans ton texte"); if(M.length) add(non,M.length>1?"Documents "+M.join(" et ").replace(/ et (?=.* et )/g,", "):"Document "+M[0],M.length>1?"Pas repérés dans ton texte":"Pas repéré dans ton texte"); }
    if(p!=="concl"){ const s=S1.find(x=>TX_RE.date.test(x)&&!TX_RE.doc.test(x))||S1.find(x=>TX_RE.src.test(x)&&!TX_RE.doc.test(x)), da=s&&TX_RE.date.test(s);
      if(s) add(ok,da?"Une source datée":"Une source",(s.match(/\(([^)]*\d{4}[^)]*)\)/)||["",s.slice(0,60)+(s.length>60?"…":"")])[1]); if(!da) add(non,"Une source avec sa date",p==="intro"?"Pour définir les mots-clés, par exemple OMS, 1946":"Pour appuyer tes connaissances"); }
    if(p==="intro"){ const q=S1.some(x=>/\?\s*[»"”)]*$/.test(x)), pl=S1.some(x=>TX_RE.plan.test(x)); add(q?ok:non,"Une question","La problématique"); add(pl?ok:non,"Annonce du plan",pl?"Tes propositions sont annoncées":"Quelles sont tes deux propositions ?"); }
    if(p==="dev"){ const x=S1.some(y=>TX_RE.ex.test(y)); add(x?ok:non,"Un exemple ou une expérience",x?"Repéré dans ton texte":"Pas repéré : illustre tes propositions"); }
    if(p==="concl"){ const x=/\b(?:ainsi|donc|en conclusion|pour conclure|finalement|en somme)\b/i.test(tout); add(x?ok:non,"Une réponse à la problématique",x?"Un mot de conclusion est repéré":"Commence par répondre à ta question"); } });
  return {ok,non}; }

/* ---------- Données d'un élève ---------- */
const txDe=(d,sid)=>{ const c=corrOf(d,sid); c.tx=c.tx||{t:{}}; return c.tx; };
const txLu=c=>c&&c.tx&&c.tx.s?c.tx:null;                /* première version envoyée */
const txLu2=c=>{ const t=txLu(c); return t&&t.s2?t:null; }; /* version améliorée envoyée */
function txOuvert(d,sid){ const t=txReg(d); if(!t.ch) return false; if(t.quand==="prof") return !!t.ouv||(isProf()&&["done"].includes(status(d,sid))); if(t.quand==="tout") return !t.lim||todayKey()<=t.lim; return true; }
function txPropre(d,tx){ const o={t:tx.t,s:tx.s,m:{}}; txReg(d).parts.forEach(p=>o.m[p]=txCouleurs(d,tx,tx.t,p)); if(tx.s2){ o.t2=tx.t2; o.s2=tx.s2; o.m2={}; txReg(d).parts.forEach(p=>o.m2[p]=txCouleurs(d,tx,tx.t2,p)); } return o; }

/* ---------- Deux évaluations : la note retenue suit le réglage ---------- */
const txCorr0=corrOf;
function txV2(c){ const v=c.v2||(c.v2={}); ["it","pts","man","com","comEdit"].forEach(k=>v[k]=v[k]||{});
  ["done","abs","self","peers","note","tx"].forEach(k=>{ if(!Object.getOwnPropertyDescriptor(v,k)||!Object.getOwnPropertyDescriptor(v,k).get) Object.defineProperty(v,k,{enumerable:false,configurable:true,get:()=>c[k],set:x=>{ c[k]=x; }}); }); return v; }
corrOf=function(d,sid){ const c=txCorr0(d,sid); return ui.view==="copie"&&ui.txV===2&&sid===ui.sid&&txOn(d)&&txLu2(c)?txV2(c):c; };
const txPts0=ptsOf;
const txTotal=(d,o)=>{ let t=0,n=0; d.grid.criteria.forEach(cr=>{ const p=txPts0(d,o,cr); if(p!=null){ t+=p; n++; } }); return n?Math.round(t*100)/100:null; };
function txChoix(d,c){ /* 1 ou 2 : version dont la note est retenue */
  if(!txOn(d)||!c||!c.v2||!txLu2(c)) return 1; const a=txTotal(d,c), b=txTotal(d,txV2(c)), r=txReg(d).note; if(b==null) return 1; if(a==null) return 2; return r==="v1"?1:r==="v2"?2:(b>a?2:1); }
function txRet(d,c){ return ui.view==="copie"||txChoix(d,c)===1?c:txV2(c); }
ptsOf=function(d,c,cr){ return txPts0(d,txRet(d,c),cr); };
/* note retenue : la première. Les progrès de la version améliorée sont signalés dans l'appréciation */
function txProgres(d,c){ if(!txOn(d)||txReg(d).note!=="v1"||!c||!c.v2||!txLu2(c)) return ""; const a=txTotal(d,c), b=txTotal(d,txV2(c)); return a!=null&&b!=null&&b>a?` La version améliorée montre de vrais progrès (${nf(b)}/${nf(gridMax(d.grid))} au lieu de ${nf(a)}).`:""; }
const txAny0=hasAny; hasAny=function(c){ return txAny0(c)||!!(c&&c.v2&&txAny0(c.v2)); };

/* ---------- Envois ---------- */
const txPaquet0=devPacket; devPacket=function(d){ const p=txPaquet0(d); if(txOn(d)){ const t=txReg(d); delete t.mf; delete t.gf; p.d.tx=t; } return p; };
const txEv0=evalPacket; evalPacket=function(d){ const p=txEv0(d); if(txOn(d)) Object.entries(d.corr||{}).forEach(([s,c])=>{ if(txLu(c)) p.ev.push({s,t:"tx",e:txPropre(d,c.tx)}); }); return p; };
function txPaquetEleve(d,sid){ const p=evalPacket(d); p.ev=p.ev.filter(e=>e.s===sid&&["tx","s"].includes(e.t)); return p; }
const txApp0=applyEvals; applyEvals=function(p){ if(!p||p.k!=="E"||!Array.isArray(p.ev)) return txApp0(p);
  const T=p.ev.filter(e=>e.t==="tx"); if(!T.length) return txApp0(p); const d=devById(p.d); if(!d) throw new Error("Devoir inconnu sur cet appareil");
  const autres=p.ev.filter(e=>e.t!=="tx"); if(autres.length) txApp0(Object.assign({},p,{ev:autres}));
  T.forEach(({s,e})=>{ const c=txCorr0(d,s), a=c.tx; /* une copie déjà évaluée garde sa première version */
    if(a&&a.s&&txAny0(c)&&e.s2) c.tx=Object.assign({},a,{t2:e.t2,s2:e.s2,m2:e.m2}); else c.tx=e; });
  persist(true); const s=T.length===1?stById(d,T[0].s):null; return s?`${stName(s)}, ${T[0].e.s2?"version améliorée reçue":"texte reçu"}`:`${T.length} textes reçus, ${d.title}`; };

/* ---------- Enseignant : réglages du devoir ---------- */
SECT.devoir.tabs.push(["redac","Rédaction"]);
const txTabs0=tabsHtml; tabsHtml=function(){ const h=txTabs0(); return ui.view==="devoir"&&isOral(curDev())?h.replace(/<button[^>]*data-sub="redac"[^>]*>[^<]*<\/button>/,""):h; };
const txDev0=renderDevoir;
renderDevoir=function(){ const d=curDev(); if(d&&isOral(d)&&ui.sub==="redac") ui.sub="sujet"; if(d) txFiltre(d); txDev0(); if(!d||ui.sub!=="redac") return;
  const t=txReg(d), n=Object.values(d.corr||{}).filter(txLu).length, ev=Object.values(d.corr||{}).filter(c=>hasAny(c)).length, rad=(k,v,l,s)=>`<label class="tx-r"><input type="radio" name="tx-${k}" data-txr="${k}" value="${v}" ${String(t[k])===v?"checked":""}><span><b>${l}</b><small>${s}</small></span></label>`;
  const coche=(k,l,on)=>`<label class="row tx-c"><input type="checkbox" data-txr="${k}" ${on?"checked":""}> ${l}</label>`, tete=$("#main").querySelector(".v5-onglets"); let x=$("#main").querySelector("h1.v5-titre")||tete; while(x&&x.nextSibling) x.nextSibling.remove();
  $("#main").insertAdjacentHTML("beforeend",`<div class="tx-reg"><section><h2>${v5Pic("📝",1)}Où l’élève répond</h2>${rad("on","false","Sur papier","Comme aujourd’hui")}${rad("on","true","Sur la tablette","L’élève tape son texte dans EPPCS")}
      ${t.on?`<h2>${v5Pic("🧭",1)}Parties à rédiger</h2>${TX_PARTS.map(([k,l])=>coche("p-"+k,l,t.parts.includes(k))).join("")}<p class="hint">La note porte seulement sur les parties demandées : sur ${nf(gridMax(d.grid))} avec ce choix.${ev?" Des copies sont déjà évaluées : changer les parties recalcule leur note.":""}</p>
      <h2>${v5Pic("💡",1)}Aide avant l’envoi</h2>${coche("aide","Montrer à l’élève ce qui est repéré",t.aide)}<p class="hint">Sources, dates, documents cités, question, annonce du plan, et premières couleurs du crayon. Aucune note.</p>`:""}</section>
    ${t.on?`<section><h2>${v5Pic("🎯",1)}Qui évalue ?</h2>${rad("eval","non","J’évalue moi-même","L’élève envoie son texte, sans auto-évaluation")}${rad("eval","choix","L’élève peut s’auto-évaluer avant l’envoi","C’est lui qui choisit. J’évalue ensuite")}${rad("eval","oui","L’élève s’auto-évalue avant l’envoi","L’auto-évaluation est demandée. J’évalue ensuite")}
      <h2>${v5Pic("🔁",1)}Seconde chance</h2>${coche("ch","L’élève peut envoyer une version améliorée",t.ch)}${t.ch?`<div class="tx-ch"><label class="f">Quand<select data-txr="quand">${[["auto","Après le premier envoi"],["prof","Après mon évaluation"],["tout","Jusqu’à la date limite"]].map(([v,l])=>`<option value="${v}" ${t.quand===v?"selected":""}>${l}</option>`).join("")}</select></label>
        ${t.quand==="tout"?`<label class="f">Date limite<input type="date" data-txr="lim" value="${esc(t.lim||"")}"></label>`:""}${t.quand==="prof"?`<p class="hint">Quand vous avez évalué, ouvrez la seconde chance dans « Récupérer », puis renvoyez le devoir aux élèves.</p>`:""}
        <label class="f">Note retenue<select data-txr="note">${[["max","La meilleure des deux"],["v2","La version améliorée"],["v1","La première, avec un commentaire sur les progrès"]].map(([v,l])=>`<option value="${v}" ${t.note===v?"selected":""}>${l}</option>`).join("")}</select></label><p class="hint">Toujours facultatif : sans version améliorée, la première compte.</p></div>`:""}
      <div class="btn-row"><button class="btn lane" data-action="go" data-view="coeval" data-sub="qr">Envoyer le devoir</button><button class="btn" data-action="go" data-view="coeval" data-sub="recv">Récupérer les textes${n?" ("+n+")":""}</button></div></section>`:""}</div>`); };
function txRegle(el){ const d=curDev(); if(!d) return; const k=el.dataset.txr, v=el.type==="checkbox"?el.checked:el.value; d.tx=txReg(d);
  if(k==="on"||k.startsWith("p-")){ txPlein(d); invalidate(d.methodo);
    if(k==="on") d.tx.on=v==="true"; else { const p=k.slice(2), P=TX_PARTS.map(x=>x[0]).filter(x=>x===p?v:d.tx.parts.includes(x)); if(!P.length) toast("Gardez au moins une partie."); else d.tx.parts=P; }
    txFiltre(d); }
  else d.tx[k]=v; persist(); keepScroll(render); }

/* ---------- Enseignant : récupérer les textes ---------- */
function txTableau(d){ const L=studentsOf(d), oui=x=>`<span class="tx-ok">${x}</span>`, non=x=>`<span class="hint">${x}</span>`;
  return L.length?`<table class="v5-copies tx-tab"><thead><tr><th>Élève</th><th>Première version</th><th>Auto-évaluation</th><th>Version améliorée</th><th class="r">Texte</th></tr></thead><tbody>${L.map(s=>{ const c=peekCorr(d,s.id), a=txLu(c), b=txLu2(c);
    return `<tr><td><b>${esc(stName(s))}</b></td><td data-l="Texte">${a?oui(v5Plur(txNb(d,a.t),"mot","mots")):non("Pas reçu")}</td><td data-l="Auto-évaluation">${a?(c.self?oui("Oui"):non("Non")):non("–")}</td><td data-l="Version améliorée">${b?oui(v5Plur(txNb(d,b.t2),"mot","mots")):non(a?"Pas envoyée":"–")}</td><td class="r">${a?`<button class="btn" data-action="openCopie" data-sid="${s.id}">Évaluer</button>`:""}</td></tr>`; }).join("")}</tbody></table>`:`<p class="card empty">La classe de ce devoir est vide.</p>`; }
function txTitre(d){ const L=studentsOf(d).map(s=>peekCorr(d,s.id)), a=L.filter(txLu).length; return `<h1>${v5Plur(a,"texte reçu","textes reçus")} sur ${L.length}</h1><p class="hint">${v5Plur(L.filter(c=>txLu(c)&&c.self).length,"auto-évaluation","auto-évaluations")}, ${v5Plur(L.filter(txLu2).length,"version améliorée","versions améliorées")}</p>`; }
function txMaj(){ const d=curDev(), a=$("#tx-titre"), b=$("#tx-table"); if(a&&d) a.innerHTML=txTitre(d); if(b&&d) b.innerHTML=txTableau(d); }
const txCoe0=renderCoeval;
renderCoeval=function(){ txCoe0(); const d=curDev(); if(!txOn(d)||ui.sub!=="recv"||!$("#scan-area")){ const f=$("#pktFile"); if(f) f.multiple=true; return; }
  stopScan(); const t=txReg(d), et=$("#main .v5-etapes"); while(et&&et.nextSibling) et.nextSibling.remove();
  $("#main").insertAdjacentHTML("beforeend",`<div class="tx-recv"><div id="tx-titre">${txTitre(d)}</div><div class="btn-row"><button class="btn ${ui.txScan?"":"green"}" data-txa="scan">${ui.txScan?"Fermer la caméra":"Lire les QR codes"}</button><label class="btn">Ouvrir des fichiers<input type="file" id="pktFile" accept=".json,application/json" multiple hidden></label></div></div>
    ${ui.txScan?`<div id="scan-area"></div>`:""}${t.ch&&t.quand==="prof"?`<p class="card compact row between"><span>${t.ouv?"La seconde chance est ouverte. Renvoyez le devoir aux élèves pour qu’ils la voient.":"La seconde chance est fermée. Ouvrez-la quand vous avez évalué les textes."}</span><button class="btn" data-txa="ouv">${t.ouv?"Fermer la seconde chance":"Ouvrir la seconde chance"}</button></p>`:""}<div id="tx-table">${txTableau(d)}</div><p class="hint">Une version améliorée ne remplace jamais la première : vous gardez les deux.</p>`);
  if(ui.txScan) setTimeout(()=>{ const a=$("#scan-area"); if(a) startScan(a,["E","T","F"],async p=>{ toast(applyEvals(p)); txMaj(); return "continue"; }); },20); };
async function txFichiers(F){ let n=0, ko=0; for(const f of F){ try{ const o=JSON.parse(await f.text()), p=o&&o.pkt?o.pkt:o; if(!p||!["E","T","F"].includes(p.k)) throw 0; applyEvals(p); n++; } catch(e){ ko++; } }
  toast(v5Plur(n,"fichier lu","fichiers lus")+(ko?`, ${v5Plur(ko,"fichier non reconnu","fichiers non reconnus")}`:"")+"."); render(); }

/* ---------- Enseignant : évaluer avec le texte à côté ---------- */
const txCop0=renderCopie;
renderCopie=function(){ const d=curDev();
  if(txOn(d)){ txFiltre(d); const L=studentsOf(d), s=L.find(x=>x.id===ui.sid)||L[0]; if(s){ const b2=txLu2(peekCorr(d,s.id)), cle=d.id+s.id+(b2?b2.s2:""); if(ui.txSid!==cle){ ui.txSid=cle; ui.txV=b2?2:1; } else if(!txLu2(peekCorr(d,s.id))) ui.txV=1; } }
  txCop0(); if(!txOn(d)) return; const c=peekCorr(d,ui.sid), a=txLu(c), cols=$("#main .corr-cols"); if(!cols) return;
  const G=cols.querySelector(".corr-left"), D=cols.querySelector(".corr-right"); if(!a){ $("#main").querySelector(".copy-top").insertAdjacentHTML("afterend",`<p class="advice">Aucun texte reçu pour cet élève. Vous pouvez quand même évaluer sa copie.</p>`); return; }
  const b=txLu2(c), v=b&&ui.txV===2?2:1, mx=nf(gridMax(d.grid)), n=x=>x==null?"–":nf(x), T1=txTotal(d,c), T2=b?txTotal(d,txV2(c)):null, r=txChoix(d,c);
  G.append(...D.childNodes); D.remove(); cols.classList.add("tx-cols"); cols.dataset.col=ui.txCol||"t";
  cols.insertAdjacentHTML("afterbegin",`<section class="tx-pan" aria-label="Texte de l’élève">${b?`<div class="tx-vers" role="group" aria-label="Version du texte">${[[1,"Première",T1],[2,"Améliorée",T2]].map(([k,l,x])=>`<button type="button" class="btn" data-txa="ver" data-v="${k}" aria-pressed="${v===k}"><b>${l}</b><span>${n(x)} / ${mx}</span></button>`).join("")}</div>`:""}
    <div class="tx-lu">${v===2?txTexteHtml(d,a.t2,a.m2,a.t):txTexteHtml(d,a.t,a.m)}</div><p class="hint">${v5Plur(txNb(d,v===2?a.t2:a.t),"mot","mots")}. Couleurs proposées par l’application et choisies par l’élève à la relecture.</p>${txLegende()}
    ${v===2&&!txAny0(c.v2)&&txAny0(c)?`<button class="btn" data-txa="reprendre">Repartir de ma première évaluation</button>`:""}</section>`);
  cols.insertAdjacentHTML("beforebegin",`<div class="tx-bascule" role="group" aria-label="Affichage"><button type="button" class="btn" data-txa="col" data-v="t" aria-pressed="${(ui.txCol||"t")==="t"}">Son texte</button><button type="button" class="btn" data-txa="col" data-v="m" aria-pressed="${ui.txCol==="m"}">Méthode et note</button></div>`);
  if(b){ const N=$("#noteBig"); if(N) N.insertAdjacentHTML("beforebegin",`<div class="tx-ret">Note retenue, ${TX_NOTE[txReg(d).note]}<b>${n(r===2?T2:T1)} / ${mx}</b></div>`); if(N) N.hidden=true; }
  const ct=$("#main .copy-top"), pan=cols.querySelector(".tx-pan"); if(ct&&pan){ const h=ct.offsetHeight+(+getComputedStyle(document.documentElement).getPropertyValue("--hh").replace("px","")||60)+12; pan.style.setProperty("--tp",h+"px"); }
  if(c.self){ const I=allItems(d.methodo), on=ui.txAuto!==false; const h=G.querySelector("h2"); if(h) h.insertAdjacentHTML("afterend",`<button class="btn v5-lien" data-txa="auto">${on?"Masquer son auto-évaluation":"Voir son auto-évaluation"}</button>`);
    if(on) G.querySelectorAll(".it-row").forEach((x,i)=>{ const it=I[i], st=it&&(c.self.it||{})[it.id], l=st==null?null:levelsOf(it).find(y=>y.v===st); if(l) x.querySelector(".it-txt").insertAdjacentHTML("beforeend",`<small class="tx-el">Élève : ${l.ic} ${esc(l.short)}</small>`); }); } };

/* ---------- Élève ---------- */
ELEVE_VIEWS.push("e-tx");
const txSec0=v5Section; v5Section=function(){ return ui.view==="e-tx"?"ecrits":txSec0(); };
function txEtapes(n){ return `<ol class="tx-et" aria-label="Étapes">${["Rédiger","Relire","Envoyer"].map((l,i)=>`<li class="${i<=n?"fait":""}" ${i===n?'aria-current="step"':""}>${l}</li>`).join("")}</ol>`; }
const txTete=(d,s,titre,n)=>`<div class="tx-tete"><div><h1>${titre}</h1><p class="hint">${esc(d.title)}, ${esc(s.prenom)} ${esc(s.nom)} <button class="btn v5-lien" data-txa="qui">Ce n’est pas moi</button></p></div>${txEtapes(n)}</div>`;
function txZones(d,t,k){ const P=txReg(d).parts; return P.map(p=>{ const N=TX_PARTS.find(x=>x[0]===p)[1]; return `<label class="tx-z"><span><b>${k==="t2"?"Version améliorée"+(P.length>1?", "+N.toLowerCase():""):N}</b><small data-txn="${p}">${v5Plur(txMots(t[p]),"mot","mots")}</small></span><textarea class="tx-ta ${P.length>1?"court":""}" data-tx="${k}" data-p="${p}" spellcheck="false" autocomplete="off" autocorrect="off" placeholder="Écris ici">${esc(t[p]||"")}</textarea></label>`; }).join(""); }
const txSujet=d=>`<details class="card tx-suj"><summary><b>Voir le sujet et les documents</b></summary>${d.consigne?`<p>${esc(d.consigne).replace(/\n/g,"<br>")}</p>`:""}${d.docs.length?`<ul class="docs">${d.docs.map((x,i)=>`<li>Document ${i+1} : ${esc(x.txt.replace(/^document\s*\d+\s*[.:]?\s*/i,""))}</li>`).join("")}</ul>`:""}${d.lienSujet?`<a class="btn" href="${esc(d.lienSujet)}" target="_blank" rel="noopener">Ouvrir le sujet</a>`:""}</details>`;
function txOuvrir(id){ const d=devById(id); if(!d) return; ui.txE={dev:id,sid:null,step:null}; go("e-tx"); }
function txEntrer(sid){ const E=ui.txE, d=devById(E.dev), x=txDe(d,sid); E.sid=sid; E.k=null; E.step=!x.s?"ecrire":txOuvert(d,sid)?"mieux":"envoi"; }
function renderETx(){
  const E=ui.txE||{}, d=devById(E.dev); if(!txOn(d)) return go("e-sujets"); const L=studentsOf(d), s=L.find(x=>x.id===E.sid), t=txReg(d), nom=txNom(d), M=$("#main");
  if(!s){ M.innerHTML=v5Barre("")+`<h1>Qui es-tu ?</h1><p class="hint">${esc(d.title)}</p>${L.length?`<div class="name-grid">${L.map(x=>`<button class="name-btn" data-txa="moi" data-v="${x.id}">${esc(x.prenom)}<small>${esc(x.nom)}</small></button>`).join("")}</div>`:`<p class="card empty">La classe de ce devoir est vide.</p>`}`; return; }
  const x=txDe(d,s.id), c=corrOf(d,s.id), tr=!!d.tr, tete=(titre,n)=>tr?enTete(d,titre,n):txTete(d,s,titre,n);
  if(tr&&E.step==="bilan") return enBilan(d); if(tr&&E.step==="envoi") return enEnvoi(d);
  if(E.step==="relire"){ const R=txReperes(d,x.t), k=E.crayon==null?"b":E.crayon, li=(A,cl,ic)=>A.map(([a,b])=>`<li><span class="tx-i ${cl}" aria-hidden="true">${ic}</span><span><b>${esc(a)}</b><small>${esc(b)}</small></span></li>`).join("");
    const go2=tr?`<section class="tx-choix"><div><h2>${v5Pic("🎯",1)}Veux-tu t’auto-évaluer ?</h2><p>C’est facultatif, mais tes conseils seront plus précis.</p></div><div class="btn-row"><button class="btn lane" data-txa="step" data-v="auto">Je m’auto-évalue</button><button class="btn green" data-txa="envoyer">Voir mes conseils</button></div></section>`
      :t.eval==="non"?`<section class="tx-choix"><div><h2>Ton texte est prêt ?</h2><p>Relis-le une dernière fois avant de l’envoyer.</p></div><button class="btn green" data-txa="envoyer">Envoyer mon texte</button></section>`
      :`<section class="tx-choix"><div><h2>${v5Pic("🎯",1)}${t.eval==="oui"?"Évalue ton texte":"Veux-tu t’auto-évaluer ?"}</h2><p>${t.eval==="oui"?"Ton enseignant te demande de t’auto-évaluer avant d’envoyer.":"C’est facultatif. Tu peux aussi envoyer ton texte tout de suite."}</p></div><div class="btn-row"><button class="btn lane" data-txa="step" data-v="auto">Je m’auto-évalue</button>${t.eval==="oui"?"":`<button class="btn green" data-txa="envoyer">Envoyer sans auto-évaluation</button>`}</div></section>`;
    M.innerHTML=v5Barre(`<button class="btn" data-txa="step" data-v="ecrire">Modifier mon texte</button>`)+tete("Relire "+nom,1)+`<div class="tx-duo ${t.aide?"":"seul"}"><div><section class="card"><h2>${v5Pic("🖋",1)}Mon crayon 4 couleurs</h2><p class="hint">Choisis une couleur, puis touche une phrase.</p>
      <div class="tx-cray" role="group" aria-label="Crayon">${Object.entries(TX_COUL).map(([z,[n,l]])=>`<button type="button" class="tx-cr ${z}" data-txa="crayon" data-v="${z}" aria-pressed="${k===z}"><b>${n}</b>${l}</button>`).join("")}<button type="button" class="tx-cr g" data-txa="crayon" data-v="-" aria-pressed="${k==="-"}"><b>Gomme</b></button></div>
      <div class="tx-lu">${t.parts.map(p=>{ const m=txCouleurs(d,x,x.t,p); let i=0; return (t.parts.length>1?`<h3>${TX_PARTS.find(y=>y[0]===p)[1]}</h3>`:"")+(txPhrases(x.t[p]).map(G=>`<p>${G.map(f=>txMarque(f,m[i],`role="button" tabindex="0" data-txf="${p}" data-i="${i++}"`)).join(" ")}</p>`).join("")||`<p class="hint">Rien n’est écrit pour cette partie.</p>`); }).join("")}</div></section>${go2}</div>
      ${t.aide?`<section><h2>${v5Pic("💡",1)}${tr?"Ce que l’application repère":"Avant d’envoyer"}</h2>${R.non.length?`<h3>À vérifier</h3><ul class="tx-rep">${li(R.non,"q","?")}</ul>`:""}${R.ok.length?`<h3>Repéré dans ton texte</h3><ul class="tx-rep">${li(R.ok,"o","✓")}</ul>`:""}<p class="hint">L’application repère des mots et des dates, elle ne sait pas si ton idée est juste. Elle propose les premières couleurs : change-les si elle se trompe.</p></section>`:""}</div>`; return; }
  if(E.step==="auto"){ ui.ev={devId:d.id,kind:"self",by:s.id,sid:s.id}; const e=curEval(), I=allItems(d.methodo), n=I.filter(i=>e.it[i.id]!=null).length;
    M.innerHTML=v5Barre(tr&&x.s?"":`<button class="btn" data-txa="step" data-v="ecrire">Modifier mon texte</button>`)+tete("Je m’auto-évalue",1)+`<div class="tx-duo auto"><details class="card tx-mien" ${matchMedia("(min-width:901px)").matches?"open":""}><summary><b>Mon texte</b></summary><div class="tx-lu">${txTexteHtml(d,x.t,Object.fromEntries(t.parts.map(p=>[p,txCouleurs(d,x,x.t,p)])))}</div>${txLegende()}</details>
      <section><div class="row between"><h2>${v5Pic("🎯",1)}J’évalue mon texte</h2><b>${n} sur ${I.length}</b></div>${checklistHtml(d,e.it,"eleve",{eleve:true,bulk:false})}<div class="btn-row"><button class="btn green" data-txa="envoyer" data-v="auto">${tr?"Voir mes conseils":"Envoyer avec mon auto-évaluation"}</button>${tr||t.eval==="oui"?"":`<button class="btn v5-lien" data-txa="sans">Finalement, envoyer sans</button>`}</div></section></div>`; return; }
  if(E.step==="mieux"){ const I=allItems(d.methodo), bas=c.self?I.filter(i=>c.self.it[i.id]!=null&&c.self.it[i.id]<=1&&!(i.opt&&c.self.it[i.id]===0)).sort((a,b)=>c.self.it[a.id]-c.self.it[b.id]):[], R=bas.length?[]:txReperes(d,x.t).non;
    M.innerHTML=v5Barre("")+tete("Améliorer "+nom,2)+(tr?`<p class="tx-info"><b>Ta première version est gardée.</b> Modifie ton texte ici, puis compare. <button class="btn v5-lien" data-txa="step" data-v="bilan">Revoir mes conseils</button></p>`:`<p class="tx-info"><b>${x.s2?"Ta version améliorée est envoyée.":"Ta première version est envoyée."}</b> ${x.s2?"Tu peux encore la modifier et la renvoyer.":"Tu peux l’améliorer si tu le souhaites : c’est facultatif."} <button class="btn v5-lien" data-txa="step" data-v="envoi">Revoir l’envoi</button></p>`)+`${txSujet(d)}<div class="tx-duo mieux"><section><h2>${v5Pic("🎯",1)}Ce que je peux améliorer</h2><p class="hint">${bas.length?"D’après mon auto-évaluation.":R.length?"D’après la relecture de l’application.":"Relis ton texte avec la méthode : que peux-tu préciser ?"}</p>
      <ul class="tx-rep">${bas.map(i=>{ const st=c.self.it[i.id], l=levelsOf(i).find(y=>y.v===st); return `<li><span class="tx-i n${st}" aria-hidden="true">${l?l.ic:""}</span><span><b>${esc(i.label)}</b><small>Je l’ai évalué : ${l?esc(l.short):""}</small></span></li>`; }).join("")||R.map(([a,b])=>`<li><span class="tx-i q" aria-hidden="true">?</span><span><b>${esc(a)}</b><small>${esc(b)}</small></span></li>`).join("")}</ul>
      <details class="tx-mien"><summary><b>Revoir ma première version</b></summary><div class="tx-lu">${txTexteHtml(d,x.t,Object.fromEntries(t.parts.map(p=>[p,txCouleurs(d,x,x.t,p)])))}</div></details></section>
      <section>${txZones(d,Object.assign({},x.t,x.t2||{}),"t2")}<div class="btn-row"><button class="btn green" data-txa="envoyer2">${tr?"Terminer ma version améliorée":"Envoyer ma version améliorée"}</button>${x.s2?"":`<button class="btn" data-txa="garder">Garder ma première version</button>`}</div></section></div>`; return; }
  if(E.step==="envoi"){ const ouv=txOuvert(d,s.id);
    M.innerHTML=v5Barre("")+txTete(d,s,x.s2?"Ma version améliorée est prête":"Mon texte est prêt",2)+(isEleve()?`<p class="tx-info"><b>Montre cet écran à ton enseignant.</b> Il lit le QR code avec sa tablette. S’il y en a plusieurs, ils défilent tout seuls.</p><div id="qr-area" class="center">Préparation du QR code…</div>`:`<p class="tx-info"><b>C’est enregistré.</b> Rends la tablette à ton enseignant ou passe-la à un camarade.</p>`)+
      `<div class="btn-row tx-fin">${ouv?`<button class="btn lane" data-txa="step" data-v="mieux">${x.s2?"Modifier ma version améliorée":"Améliorer mon texte"}</button>`:t.ch?"":`<button class="btn" data-txa="step" data-v="ecrire">Modifier mon texte</button>`}${isEleve()?`<button class="btn" data-txa="fichier">Envoyer un fichier à la place</button>`:""}<button class="btn" data-action="go" data-view="home">Terminer</button></div>${t.ch&&!ouv&&t.quand==="prof"?`<p class="hint">Tu pourras améliorer ton texte quand ton enseignant aura ouvert la seconde chance.</p>`:""}`;
    if(isEleve()) setTimeout(async()=>{ const a=$("#qr-area"); if(!a) return; const p=await encodePacket(txPaquetEleve(d,s.id)); if(document.body.contains(a)){ clearInterval(qrTimer); showQRSeries(chunkQR(p,"E",QR_CHUNK_R),a,""); } },20); return; }
  const secs=d.methodo.sections;
  M.innerHTML=v5Barre(`<button class="btn green" data-txa="step" data-v="relire">Relire</button>`)+tete("Rédiger "+nom,0)+(tr&&ui.enDic!==d.id?enMinuteur():"")+txSujet(d)+(tr?enDictee(ui.enDic===d.id):"")+`<div class="tx-duo ecrire"><section>${txZones(d,x.t,"t")}<p class="hint">Ton texte s’enregistre tout seul sur cette tablette.</p></section><details class="card v5-doux tx-meth" ${matchMedia("(min-width:901px)").matches?"open":""}><summary><h2>${v5Pic("🧭",1)}Rappel de la méthode</h2></summary>${secs.map(z=>`${secs.length>1?`<h3>${esc(z.name)}</h3>`:""}<ul>${z.items.map(i=>`<li><b>${esc(i.label)}</b>${i.opt?" (facultatif)":""}<small>${esc(i.hint||"")}</small></li>`).join("")}</ul>`).join("")}</details></div>`; }
EXTRA_VIEWS["e-tx"]=renderETx;
/* accès depuis l'accueil et « Mes devoirs » */
const txRender0=render;
render=function(){ txRender0(); const m=$("#main"); if(!m) return;
  if(ui.view==="e-tx"){ const b=m.querySelector('.v5-verbe[data-v="e-sujets"]'); if(b) b.setAttribute("aria-current","page"); }
  m.querySelectorAll('[data-action="v5eval"][data-k="self"],[data-action="eDev"]').forEach(b=>{ const d=devById(b.dataset.id); if(!txOn(d)) return; const x=ui.view==="home"&&b.dataset.action==="v5eval"; const n=x?b:b.cloneNode(false); n.removeAttribute("data-action"); n.removeAttribute("data-k"); n.dataset.txa="ouvrir"; n.dataset.v=d.id; n.textContent="Rédiger "+txNom(d); if(!x){ b.before(n); if(ui.view==="home") b.remove(); } });
  if(ui.view==="e-mode"){ const d=eDev(), b=m.querySelector('[data-action="eKind"][data-k="self"]'); if(txOn(d)&&b){ b.removeAttribute("data-action"); b.dataset.txa="ouvrir"; b.dataset.v=d.id; } }
  if(ui.view==="home"){ const h=m.querySelector('.v5-hero [data-txa="ouvrir"]'), p=h&&h.closest(".v5-hero").querySelector("p"); if(p) p.textContent="Tape ton texte, relis-le avec le crayon 4 couleurs, puis envoie-le."; } };
function txEnvoyer(auto){ const E=ui.txE, d=devById(E.dev), x=txDe(d,E.sid), t=txReg(d), c=corrOf(d,E.sid);
  if(!txNb(d,x.t)) return toast("Écris ton texte avant de l’envoyer.");
  if(auto){ const n=allItems(d.methodo).filter(i=>!i.opt&&(((c.self||{}).it)||{})[i.id]==null).length; if(t.eval==="oui"&&n) return toast(`Il reste ${v5Plur(n,"élément","éléments")} à évaluer.`); if(!Object.keys(((c.self||{}).it)||{}).length) return toast("Coche au moins un élément, ou envoie sans auto-évaluation."); }
  else if(!d.tr&&t.eval==="non"||c.self) { if(c.self&&(!Object.keys(c.self.it||{}).length)) delete c.self; }
  const fin=()=>{ if(!d.tr||!x.s) x.s=todayKey(); if(d.tr){ E.step="bilan"; S.trainings[d.bacId]={date:todayKey(),it:((c.self||{}).it)||{}}; if(ui.train&&ui.train.t0!=null){ ui.train.acc+=performance.now()-ui.train.t0; ui.train.t0=null; } } else E.step="envoi"; persist(true); render(); window.scrollTo(0,0); };
  if(d.tr) return x.s?fin():confirmBox("Terminer ta première version ?","Elle sera gardée telle quelle. Tu verras tes conseils, puis tu pourras écrire une version améliorée.","Terminer",fin);
  t.ch?confirmBox("Envoyer ton texte ?",t.quand==="prof"?"Après l’envoi, cette première version ne pourra plus être modifiée. Tu pourras l’améliorer quand ton enseignant l’aura évaluée.":"Après l’envoi, cette première version ne pourra plus être modifiée. Tu pourras ensuite envoyer une version améliorée.","Envoyer",fin):fin(); }
document.addEventListener("click",e=>{
  const f=e.target.closest("[data-txf]"); if(f){ const E=ui.txE, d=devById(E.dev), x=txDe(d,E.sid), p=f.dataset.txf, z=txPhrases(x.t[p]).flat()[+f.dataset.i]; x._c=x._c||{}; (x._c[p]=x._c[p]||{})[z]=E.crayon==null?"b":E.crayon; persist(); keepScroll(render); return; }
  const b=e.target.closest("[data-txa]"); if(!b) return; const a=b.dataset.txa, v=b.dataset.v, E=ui.txE||{}, d=curDev();
  if(a==="ouvrir") return txOuvrir(v);
  if(a==="moi"){ txEntrer(v); render(); window.scrollTo(0,0); return; }
  if(a==="qui"){ E.sid=null; E.step=null; render(); return; }
  if(a==="step"){ const x=devById(E.dev); if(v==="relire"&&!txNb(x,txDe(x,E.sid).t)) return toast("Écris ton texte avant de le relire."); E.step=v; E.nom=false; persist(); render(); window.scrollTo(0,0); return; }
  if(a==="crayon"){ E.crayon=v; keepScroll(render); return; }
  if(a==="envoyer") return txEnvoyer(v==="auto");
  if(a==="sans"){ const x=devById(E.dev); delete corrOf(x,E.sid).self; return txEnvoyer(false); }
  if(a==="envoyer2"){ const x=devById(E.dev), y=txDe(x,E.sid), P=txReg(x).parts; if(!P.some(p=>String(nz(nz((y.t2||{})[p],y.t[p]),"")).trim()!==String(y.t[p]||"").trim())) return toast("Ton texte n’a pas changé : améliore-le avant de l’envoyer."); y.t2=Object.assign({},y.t,y.t2||{}); y.s2=todayKey(); persist(true); E.step=x.tr?"bilan":"envoi"; render(); window.scrollTo(0,0); return; }
  if(a==="garder"){ E.step=devById(E.dev).tr?"bilan":"envoi"; render(); window.scrollTo(0,0); return; }
  if(a==="fichier"){ const x=devById(E.dev), s=stById(x,E.sid); shareOrDl(jsonBlob({app:"eppcs-correction",pkt:txPaquetEleve(x,E.sid)}),`texte-${safeName(stName(s))}-${safeName(x.title)}.json`,x.title); return; }
  if(a==="scan"){ ui.txScan=!ui.txScan; render(); return; }
  if(a==="ouv"){ d.tx.ouv=!d.tx.ouv; persist(); render(); return; }
  if(a==="ver"){ ui.txV=+v; keepScroll(render); return; }
  if(a==="col"){ ui.txCol=v; keepScroll(render); return; }
  if(a==="auto"){ ui.txAuto=ui.txAuto===false; keepScroll(render); return; }
  if(a==="reprendre"){ const c=txCorr0(d,ui.sid), w=txV2(c); w.it=clone(c.it); w.pts=clone(c.pts); w.man=clone(c.man); persist(); keepScroll(render); return; } });
document.addEventListener("keydown",e=>{ if((e.key==="Enter"||e.key===" ")&&e.target.dataset&&e.target.dataset.txf){ e.preventDefault(); e.target.click(); } });
document.addEventListener("input",e=>{ const t=e.target; if(!t.dataset||!t.dataset.tx) return; const E=ui.txE, d=devById(E.dev), x=txDe(d,E.sid), k=t.dataset.tx, p=t.dataset.p;
  if(k==="t"){ if(x.s&&txReg(d).ch) return; x.t[p]=t.value; } else (x.t2=x.t2||{})[p]=t.value; const n=$(`[data-txn="${p}"]`); if(n) n.textContent=v5Plur(txMots(t.value),"mot","mots"); persist(); });
document.addEventListener("change",e=>{ const t=e.target; if(t.dataset&&t.dataset.txr){ txRegle(t); return; }
  if(t.id==="pktFile"&&t.files&&(t.files.length>1||(ui.view==="coeval"&&txOn(curDev())))){ e.stopImmediatePropagation(); const F=[...t.files]; t.value=""; txFichiers(F); } },true);
