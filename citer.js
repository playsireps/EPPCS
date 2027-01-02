/* EPPCS 5.24 – Citations des documents lus : pour valider un document, l'élève y relève 1 citation (3 au plus).
   La référence s'écrit toute seule et les citations rejoignent « Ma synthèse du cours » (écran, impression, envoi à l'enseignant).
   Dans S.fiches[id].docs[adresse] : c = [citations]. Un document validé avant la version 5.24 reste validé.
   Emilie BIDAULT et Quentin DELISLE */
const CI_MOTS=5, CI_MAX=3, CI_LONG=300;
const ciNet=x=>fiNet(String(x||"").replace(/^[\s«"“”]+|[\s»"“”]+$/g,"")), ciPlat=x=>norm(String(x||"").replace(/<sup>.*?<\/sup>/g,"").replace(/<[^>]*>/g," ")).replace(/[^a-z0-9]+/g," ").trim();
const ciTexte=f=>ciPlat([f.def,f.def2,...f.idees,...f.cols.flatMap(k=>[k.d,...k.l.map(x=>x[1]),k.s]),...f.blocs.flat()].join(" . "));
/* la référence : celle de la fiche si c'est le même document (avec son année), sinon le titre, le site et le jour de lecture */
function ciRef(f,u,le){ const p=f.plus.find(x=>x[1]===u); if(!p) return ""; const M=suMots(p[0]), site=suUrl(u).split("/")[0]; let b=0, s=""; f.src.forEach(x=>{ const t=x.replace(/<[^>]*>/g,""), m=t.match(/([a-z0-9-]+\.)+[a-z]{2,}\s*$/i), R=new Set(suMots(t)); const n=M.length?M.filter(w=>R.has(w)).length/M.length:0; if(n>b&&m&&site.endsWith(m[0].trim().toLowerCase())) b=n, s=t; });
  return b>=.8?fiNet(s):`${p[0].replace(/\s*\((PDF|vidéo|infographie)\)/gi,"")}, ${site}${le?`, consulté le ${fiJour(le)}`:""}`; }
/* ce qui ne va pas dans une citation, "" si elle est bonne */
function ciFaute(f,D,u,n){ const x=ciNet(((D[u]||{}).c||[])[n]), P=ciPlat(x); if(!x) return "vide"; if(x.split(/\s+/).length<CI_MOTS) return `Recopie au moins ${CI_MOTS} mots.`;
  if(ciTexte(f).includes(P)) return "Cette phrase est dans la fiche : choisis-en une dans le document."; const t=new Set(suMots((f.plus.find(p=>p[1]===u)||[""])[0])), M=suMots(x); if(M.length&&M.every(w=>t.has(w))) return "C’est le titre : choisis une phrase du texte.";
  for(const p of f.plus){ const L=(D[p[1]]||{}).c||[]; for(let i=0;i<L.length;i++){ if(p[1]===u&&i===n) return ""; if(ciPlat(ciNet(L[i]))===P) return "Tu as déjà choisi cette phrase."; } } return ""; }
const ciBonnes=(f,D,u)=>((D[u]||{}).c||[]).map((x,n)=>ciFaute(f,D,u,n)?"":ciNet(x)).filter(Boolean);
/* toutes les citations d'une fiche : [adresse, citation, référence] */
const ciTout=(f,v)=>{ const D=(v||{}).docs||{}; return f.plus.flatMap(p=>ciBonnes(f,D,p[1]).map(x=>[p[1],x,ciRef(f,p[1],D[p[1]].o||D[p[1]].l)])); };
const ciLi=([,x,r])=>`<li>« ${esc(x)} » <span>(${esc(r)})</span></li>`.replace(/« /g,"«\u00a0").replace(/ »/g,"\u00a0»");
const ciSyn=(f,v)=>{ const L=ciTout(f,v); return L.length?`<h3>Mes citations des documents</h3><ul>${L.map(ciLi).join("")}</ul><p class="hint">Elles s’ajoutent toutes seules, avec leur référence. Pour les modifier : « Les documents à lire ».</p>`:`<p class="hint">Les citations choisies dans « Les documents à lire » s’ajouteront ici, avec leur référence.</p>`; };
const ciPapier=(f,v)=>{ const L=v&&v.ct?v.ct:ciTout(f,v); return L.length?`<div class="ci"><b>Mes citations des documents</b><ul>${L.map(ciLi).join("")}</ul></div>`:""; };

const ciPage=(f,v,qui)=>`<div class="p">${fiTete(f,"Mes citations des documents")}<div class="id"><span>Nom, prénom : <em>${esc(qui?(qui.nom+" "+qui.prenom).trim():"")}</em></span><span>Classe : <em>${esc((qui||{}).classe||"")}</em></span><span>Date : <em>${fiJour(v.le)}</em></span></div><section class="v gr" style="flex:1"><h2>${fiSvg("livre")}Mes citations<small>Avec leur référence</small></h2>${ciPapier(f,v)}</section>${fiPied("Verso propre à chaque élève")}</div>`;
/* ---------- Élève : sous chaque document ---------- */
const ciEtat=(f,D,u,n)=>{ const t=ciFaute(f,D,u,n); return t==="vide"?["",""]:t?["non",t]:["ok",suCoche+"Ajoutée à ta synthèse"]; };
function ciZone(f,D,u,i){ const d=D[u]||{}; if(!d.o&&!d.l) return ""; const c=d.c&&d.c.length?d.c:[""];
  return `<div class="ci-z">${c.map((x,n)=>{ const [k,t]=ciEtat(f,D,u,n); return `<label>${n?`Citation ${n+1} (facultative)`:`Citation ${d.l&&!ciBonnes(f,D,u).length?"(conseillée)":"(obligatoire)"}`}<textarea rows="2" maxlength="${CI_LONG}" data-ci="${i}.${n}" placeholder="Recopie ou colle une phrase importante du document">${esc(x)}</textarea></label><p class="su-r ${k}">${t}</p>`; }).join("")}${c.length<CI_MAX?`<button type="button" class="btn v5-lien" data-cib="${i}" ${ciBonnes(f,D,u).length===c.length?"":"hidden"}>Ajouter une autre citation</button>`:""}</div>`; }
suDocs=function(f){ const D=suV(f).docs||{}; return `<section class="fi-b su-d" id="su-docs"><h2>${fiSvg("livre")}Les documents à lire<small>${f.plus.filter(p=>(D[p[1]]||{}).l).length} sur ${f.plus.length}</small></h2><p class="hint">Ouvre un document, lis-le, recopie 1 à 3 citations, puis touche « Je l’ai lu ».</p><ul>${f.plus.map(([t,u],n)=>{ const d=D[u]||{}; return `<li><a href="${esc(u)}" target="_blank" rel="noopener" data-su="ouvre" data-i="${n}">${t}</a><button type="button" class="btn su-l ${d.l?"ok":""}" data-su="lu" data-i="${n}" aria-pressed="${!!d.l}" ${d.l||ciBonnes(f,D,u).length?"":"disabled"}>${d.l?suCoche+"Lu":"Je l’ai lu"}</button>${ciZone(f,D,u,n)}</li>`; }).join("")}</ul></section>`; };
function ciMaj(f){ const s=$("#ci-syn"); if(s) s.innerHTML=ciSyn(f,suV(f)); const b=$("#su-bande"); if(b) b.innerHTML=suBande(f); }
document.addEventListener("input",e=>{ const t=e.target; if(!t.dataset||!t.dataset.ci||!ui.fi) return; const f=fiPar(ui.fi.id), v=fiV(f.id), D=v.docs||(v.docs={}), [i,n]=t.dataset.ci.split(".").map(Number), u=f.plus[i][1], d=D[u]||(D[u]={}), c=d.c||(d.c=[""]); c[n]=t.value; v.le=todayKey();
  const ok=ciBonnes(f,D,u).length; if(!ok&&d.l){ delete d.l; } persist();
  const z=t.closest("li"); z.querySelectorAll("textarea").forEach((x,k)=>{ const [a,b]=ciEtat(f,D,u,k), p=x.closest("label").nextElementSibling; p.className="su-r "+a; p.innerHTML=b; });
  const b=z.querySelector(".su-l"); b.disabled=!ok&&!d.l; if(!d.l){ b.classList.remove("ok"); b.setAttribute("aria-pressed","false"); b.textContent="Je l’ai lu"; } const p=z.querySelector("[data-cib]"); if(p) p.hidden=ok<c.length;
  const h=$("#su-docs h2 small"); if(h) h.textContent=`${f.plus.filter(x=>(D[x[1]]||{}).l).length} sur ${f.plus.length}`; ciMaj(f); });
document.addEventListener("click",e=>{ const b=e.target.closest("[data-cib]"); if(!b||!ui.fi) return; const f=fiPar(ui.fi.id), i=+b.dataset.cib, d=fiV(f.id).docs[f.plus[i][1]]; if(d.c.length<CI_MAX) d.c.push(""); persist(); keepScroll(render); const t=$(`[data-ci="${i}.${d.c.length-1}"]`); if(t) t.focus({preventScroll:true}); });

/* ---------- Enseignant : retrouver la phrase dans le document ---------- */
const ciFrag=x=>{ const M=x.split(" "), c=s=>encodeURIComponent(s).replace(/-/g,"%2D"); return M.length>12?c(M.slice(0,5).join(" "))+","+c(M.slice(-4).join(" ")):c(x); };
const ciLien=(u,x)=>/\.pdf($|\?)|youtu/i.test(u)?u:u+(u.includes("#")?"":"#")+":~:text="+ciFrag(x);
const ciMeme=(r,x)=>fiRecues().filter(o=>o.f===r.f&&o.uid!==r.uid&&((o.d||{}).ct||[]).some(y=>ciPlat(y[1])===ciPlat(x))).map(stName);
const ciProf=r=>{ const L=(r.d||{}).ct||[]; return `<h2>Ses citations des documents</h2>${L.length?`<ul class="ci-p">${L.map(([u,x,t])=>{ const m=ciMeme(r,x); return `<li>« ${esc(x)} » <span>(${esc(t)})</span><br><a href="${esc(ciLien(u,x))}" target="_blank" rel="noopener">Vérifier dans le document</a>${m.length?`<b class="ci-m">Même phrase que ${esc(m.slice(0,3).join(", "))}${m.length>3?"…":""}</b>`:""}</li>`; }).join("")}</ul><p class="hint">Sur une page web, la phrase est surlignée si elle est exacte. Dans un PDF, cherchez-la avec Ctrl + F.</p>`:`<p class="hint">Aucune citation relevée.</p>`}`; };
/* à la réception : seulement des adresses connues de la fiche, des textes courts */
const ciRecu=(f,L)=>(Array.isArray(L)?L:[]).filter(x=>Array.isArray(x)&&f.plus[x[0]]).slice(0,30).map(x=>[f.plus[x[0]][1],String(x[1]||"").slice(0,CI_LONG),String(x[2]||"").slice(0,300)]);
const ciPaquet=(f,v)=>ciTout(f,v).map(([u,x,r])=>[f.plus.findIndex(p=>p[1]===u),x,r]);
