/* EPPCS version 5 – menu et écrans. Emilie BIDAULT et Quentin DELISLE.
   Cette couche remplace l'affichage ; les données, calculs, QR, PDF et gestionnaires d'actions restent dans index.html. */
"use strict";

/* ---------- Icônes ---------- */
const V5_IC={
  accueil:'<path d="M3 11l9-8 9 8M5.5 9.5V21h13V9.5M10 21v-6h4v6"/>',
  classes:'<circle cx="12" cy="7" r="3.2"/><path d="M6 20c0-4 2.5-7 6-7s6 3 6 7z"/><circle cx="4.5" cy="10" r="2"/><circle cx="19.5" cy="10" r="2"/>',
  ressources:'<path d="M12 6c-2-1.600-5-2-9-2v14c4 0 7 .4 9 2 2-1.600 5-2 9-2V4c-4 0-7 .4-9 2zM12 6v14"/>',
  ecrits:'<path d="M5 3h10l4 4v14H5zM8.500 11h7M8.500 15h7M8.500 7h3"/>',
  oral:'<path d="M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM6 11a6 6 0 0 0 12 0M12 17v4M9 21h6"/>',
  bilans:'<path d="M4 21v-5M9.300 21v-9M14.700 21V8M20 21V3"/>',
  params:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
  verrou:'<path d="M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4"/>',
  plus:'<path d="M5 12h.1M12 12h.1M19 12h.1" stroke-width="4"/>',
  sujet:'<path d="M2 9l10-5 10 5-10 5zM6 11.500V17c3.500 2.500 8.500 2.500 12 0v-5.500M22 9v6"/>',
  video:'<path d="M3 6h12v12H3zM15 10.500l6-3.500v10l-6-3.500z"/>',
  qr:'<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2M20 14v6h-6M17 17h.1"/>',
  envoi:'<path d="M4 12l16-8-6 17-3-7zM11 14l9-10"/>',
  methode:'<path d="M9 4H5v17h14V4h-4M9 2h6v4H9zM7.500 11l1.300 1.300L11 10M7.500 16.500l1.300 1.300L11 15.500M13.500 11.500H17M13.500 17H17"/>'
};
const v5Ic=(k,n=24)=>`<svg class="v5-ic" width="${n}" height="${n}" viewBox="0 0 24 24" aria-hidden="true">${V5_IC[k]}</svg>`;
/* ---------- Icônes en pastilles (couleurs du logo) ---------- */
const V5_COUL={B:["#0662D3","#fff"],V:["#022C6D","#fff"],T:["#14B8F2","#022C6D"],R:["#FBA31C","#022C6D"],O:["#6ACB22","#022C6D"],M:["#057DF7","#fff"]};
const V5_PIC={"🚪": ["V", "M6 21V4h10v17M3 21h18M12.500 12v1.500"], "🧱": ["B", "M3 5h18v14H3zM3 12h18M12 5v7M7.500 12v7M16.500 12v7"], "🏁": ["M", "M5 21V4M5 4h13l-3 4.500 3 4.500H5"], "🖋": ["T", "M4 20l1-5L16 4l4 4L9 19zM13 7l4 4"], "🎬": ["B", "M3 6h12v12H3zM15 10.500l6-3.500v10l-6-3.500z"], "🗣": ["V", "M9 4a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7zM3 20c0-4 2.500-6 6-6s6 2 6 6M17 5c1.500 1.500 1.500 4 0 5.500M19.500 3c2.500 3 2.500 6.500 0 9.500"], "💬": ["T", "M4 5h16v11h-9l-5 4v-4H4zM8 9h8M8 12.500h5"], "🎤": ["M", "M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM6 11a6 6 0 0 0 12 0M12 17v4M9 21h6"], "🍎": ["O", "M12 8c-2-2-7-1.500-7 4 0 4.500 3 9 5 9 1 0 1.200-.5 2-.5s1 .5 2 .5c2 0 5-4.500 5-9 0-5.500-5-6-7-4zM12 8c0-2.500 1-4.500 3.500-5"], "😴": ["V", "M20 14.500A8.500 8.500 0 1 1 9.500 4 7 7 0 0 0 20 14.500zM15.500 4H20l-4.500 5H20"], "🏃": ["R", "M15.500 3a1.800 1.800 0 1 0 0 3.600 1.800 1.800 0 0 0 0-3.600zM5.500 11L9.500 8l4 1-3 5.500 4 2v5M10.500 14.500L8.500 18H4M13.500 9l2.500 3h3.500"], "🖥": ["T", "M3 4h18v12H3zM12 16v4M8 20h8M7.500 12.500l3-3.500 2.500 2 3.500-4"], "📊": ["V", "M4 20h16M7 20v-7M12 20V5M17 20V10"], "♿": ["M", "M10.500 2.800a1.700 1.700 0 1 0 0 3.400 1.700 1.700 0 0 0 0-3.400zM10.500 9v6H16l3 6M10.500 11.500H15M7.500 12a5.200 5.200 0 1 0 7 7"], "🎙": ["T", "M4 9v6h4l5 4V5L8 9zM16 9c1.500 1.500 1.500 4.500 0 6M18.500 6.500c3 3 3 8 0 11"], "🌱": ["O", "M5 19C5 10 10 5 20 5c0 10-5 14-15 14zM4 21c1.500-5 5-8.500 10-10.500"], "🧠": ["B", "M12 4v16M7 20h10M4 7h16M5 7l-3 7h6zM19 7l-3 7h6z"], "⚽": ["O", "M3 5h18v14H3zM12 5v14M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"], "📌": ["R", "M4 6l1.500 1.500L8 5M4 12.500L5.500 14 8 11.500M4 19l1.500 1.500L8 18M11.500 6.500H20M11.500 13H20M11.500 19.500H20"], "⚡": ["O", "M13 3L5 14h6l-1 7 8-11h-6z"], "🎯": ["T", "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"], "🤝": ["R", "M8 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM2.500 20c0-4 2-6 5.500-6s5.500 2 5.500 6M16.500 5.500a2.700 2.700 0 0 1 0 5.400M16.500 14c3 0 5 2 5 6"], "💡": ["O", "M9 17c0-3-3-4-3-8a6 6 0 0 1 12 0c0 4-3 5-3 8zM9.500 20.500h5"], "❓": ["R", "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM9.500 9.500A2.500 2.500 0 1 1 13 11.800c-.7.4-1 .9-1 1.700M12 17v.1"], "📝": ["B", "M5 3h10l4 4v14H5zM8.500 11h7M8.500 15h7M8.500 7h3"], "🔁": ["V", "M4 11V9a3 3 0 0 1 3-3h12M16 3l3 3-3 3M20 13v2a3 3 0 0 1-3 3H5M8 21l-3-3 3-3"], "📈": ["M", "M3 4v16h18M7 15l4-5 3 3 6-7M15.500 6H20v4.500"], "🧭": ["V", "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM15.500 8.500l-2 5-5 2 2-5z"], "📄": ["B", "M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6"], "⬇️": ["O", "M3 4h18v16H3zM3 9.500h18M3 15h18M9 4v16"], "🧑‍🎓": ["R", "M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 21c0-4.500 3-7 8-7s8 2.500 8 7"], "🎓": ["O", "M2 9l10-5 10 5-10 5zM6 11.500V17c3.500 2.500 8.500 2.500 12 0v-5.500M22 9v6"], "🧪": ["T", "M9 3h6M10 3v6L4.500 18.500A1.700 1.700 0 0 0 6 21h12a1.700 1.700 0 0 0 1.500-2.500L14 9V3M7.500 15h9"], "📐": ["R", "M4 4h16v16H4zM4 9.300h16M4 14.700h16M9.300 4v16M14.700 4v16"], "🎚": ["B", "M4 7h9M17 7h3M4 17h3M11 17h9M15 5a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM9 15a2 2 0 1 0 0 4 2 2 0 0 0 0-4z"], "📖": ["B", "M12 6c-2-1.600-5-2-9-2v14c4 0 7 .4 9 2 2-1.600 5-2 9-2V4c-4 0-7 .4-9 2zM12 6v14"], "👁": ["V", "M2 12c3-5 6-7 10-7s7 2 10 7c-3 5-6 7-10 7s-7-2-10-7zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"], "🏛": ["B", "M3 9l9-5 9 5zM5 9v9M9.700 9v9M14.300 9v9M19 9v9M3 20.500h18"], "🔬": ["V", "M10.500 4a6.500 6.500 0 1 0 0 13 6.500 6.500 0 0 0 0-13zM15.500 15.500L21 21"], "📰": ["R", "M4 4h13v16H6a2 2 0 0 1-2-2zM17 9h3v9a2 2 0 0 1-2 2h-1M7 8h7M7 12h7M7 16h4"], "📎": ["T", "M20 11l-8.500 8.500a5 5 0 0 1-7-7L13 4a3.500 3.500 0 0 1 5 5l-8.500 8.500a1.800 1.800 0 0 1-2.500-2.500L14.500 7.500"], "✅": ["B", "M4 4h16v16H4zM8 12l3 3 5.500-6"], "📋": ["V", "M6 5h12v16H6zM9 3h6v4H9zM9.500 11.500h5M9.500 15.500h5"], "✍️": ["R", "M4 20l1-5L16 4l4 4L9 19zM13 7l4 4"], "📂": ["O", "M3 6h6l2 2.500h10V19H3z"], "🔒": ["V", "M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4"], "📚": ["B", "M12 6c-2-1.600-5-2-9-2v14c4 0 7 .4 9 2 2-1.600 5-2 9-2V4c-4 0-7 .4-9 2zM12 6v14"], "📥": ["B", "M3 4h18v16H3zM3 9.500h18M3 15h18M9 4v16"], "📤": ["T", "M3 6h6l2 2.500h10V19H3z"], "🎨": ["T", "M4 20l1-5L16 4l4 4L9 19zM13 7l4 4"], "🔊": ["T", "M4 9v6h4l5 4V5L8 9zM16 9c1.500 1.500 1.500 4.500 0 6M18.500 6.500c3 3 3 8 0 11"], "🧰": ["V", "M6 5h12v16H6zM9 3h6v4H9zM9.500 11.500h5M9.500 15.500h5"], "👥": ["R", "M8 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM2.500 20c0-4 2-6 5.500-6s5.500 2 5.500 6M16.500 5.500a2.700 2.700 0 0 1 0 5.400M16.500 14c3 0 5 2 5 6"], "👍": ["O", "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"], "🏫": ["R", "M3 9l9-5 9 5zM5 9v9M9.700 9v9M14.300 9v9M19 9v9M3 20.500h18"], "✋": ["R", "M8 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM2.500 20c0-4 2-6 5.500-6s5.500 2 5.500 6M16.500 5.500a2.700 2.700 0 0 1 0 5.400M16.500 14c3 0 5 2 5 6"], "🔐": ["V", "M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4"], "💾": ["V", "M3 4h18v16H3zM3 9.500h18M3 15h18M9 4v16"], "📱": ["B", "M3 4h18v12H3zM12 16v4M8 20h8M7.500 12.500l3-3.500 2.500 2 3.500-4"], "🧹": ["R", "M4 11V9a3 3 0 0 1 3-3h12M16 3l3 3-3 3M20 13v2a3 3 0 0 1-3 3H5M8 21l-3-3 3-3"], "📏": ["T", "M4 4h16v16H4zM4 9.300h16M4 14.700h16M9.300 4v16M14.700 4v16"], "📍": ["R", "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"], "⏱": ["B", "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"], "⚙": ["B", "M4 7h9M17 7h3M4 17h3M11 17h9M15 5a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM9 15a2 2 0 1 0 0 4 2 2 0 0 0 0-4z"], "⚖": ["V", "M12 4v16M7 20h10M4 7h16M5 7l-3 7h6zM19 7l-3 7h6z"], "📘": ["B", "M12 6c-2-1.600-5-2-9-2v14c4 0 7 .4 9 2 2-1.600 5-2 9-2V4c-4 0-7 .4-9 2zM12 6v14"], "🔗": ["B", "M20 11l-8.500 8.500a5 5 0 0 1-7-7L13 4a3.500 3.500 0 0 1 5 5l-8.500 8.500a1.800 1.800 0 0 1-2.500-2.500L14.500 7.500"], "✍": ["R", "M4 20l1-5L16 4l4 4L9 19zM13 7l4 4"], "⬇": ["O", "M3 4h18v16H3zM3 9.500h18M3 15h18M9 4v16"], "🧑‍🏫": ["V", "M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 21c0-4.500 3-7 8-7s8 2.500 8 7"], "👩‍🏫": ["V", "M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 21c0-4.500 3-7 8-7s8 2.500 8 7"], "🙋": ["T", "M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 21c0-4.500 3-7 8-7s8 2.500 8 7"], "✨": ["R", "M9 17c0-3-3-4-3-8a6 6 0 0 1 12 0c0 4-3 5-3 8zM9.500 20.500h5"], "🏅": ["R", "M5 21V4M5 4h13l-3 4.500 3 4.500H5"], "🤔": ["R", "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM9.500 9.500A2.500 2.500 0 1 1 13 11.800c-.7.4-1 .9-1 1.700M12 17v.1"]};
const V5_PIC_NOMS={"🚪": "Porte", "🧱": "Briques", "🏁": "Drapeau", "🖋": "Stylo", "🎬": "Vidéo", "🗣": "Présentation", "💬": "Dialogue", "🎤": "Micro", "🍎": "Pomme", "😴": "Sommeil", "🏃": "Coureur", "🖥": "Diaporama", "📊": "Graphique", "♿": "Handisport", "🎙": "Son", "🌱": "Feuille", "🧠": "Débat", "⚽": "Terrain", "🎯": "Cible", "🤝": "Équipe", "💡": "Idée", "📝": "Document", "📈": "Courbe", "🧭": "Boussole", "📄": "Fiche", "🎓": "Diplôme", "🧪": "Expérience", "📐": "Grille", "📖": "Livre", "📚": "Livre ouvert", "🔬": "Recherche", "📎": "Trombone"};
/* pastille : couleur propre à l'icône, ou couleur du domaine affiché */
function v5Pic(e,dom){ const p=V5_PIC[e]||V5_PIC[String(e).replace(/\uFE0F/g,"")]; if(!p) return ""; const c=V5_COUL[p[0]];
  return `<span class="v5-pic ${dom?"dom":""}" aria-hidden="true" ${dom?"":`style="background:${c[0]};color:${c[1]}"`}><svg viewBox="0 0 24 24"><path d="${p[1]}"/></svg></span>`; }
const V5_DOM={accueil:"accueil",classes:"classes",ressources:"ressources",ecrits:"ecrits",oral:"oral",bilans:"bilans",params:"accueil"};
const V5_TITRES={"Moyenne par critère":"📊","Éléments de méthode : à retravailler en priorité":"🔁","Mes classes":"🤝","Appréciations":"💬","Fiche de préparation":"📝","Éléments attendus":"✅","Grille d'évaluation":"📋","Depuis N’Teacher":"🤝","Saisir un sujet à partir d’un fichier":"📂","Calcul automatique":"🎚"};
const V5_COTE_IC={mes:"📝",bac:"🎓",exp:"🧪",methodo:"🧭",grille:"📐",reglages:"🎚",projets:"💡"};
const v5Plur=(n,a,b)=>`${n} ${n>1?b:a}`;

/* ---------- Écrit ou oral : chaque espace n'affiche que ses devoirs ---------- */
const v5De=k=>S.devoirs.filter(d=>!d.archived&&isOral(d)===(k==="oral"));
function v5Genre(k){ /* place le devoir courant sur le bon genre ; false s'il n'y en a aucun */
  ui.v5kind=k; const d=curDev(); if(d&&!d.archived&&isOral(d)===(k==="oral")) return true;
  const M=ui.v5der||{}, L=v5De(k).sort((a,b)=>(b.date||"").localeCompare(a.date||"")), x=L.find(y=>y.id===M[k])||L[0];
  if(!x) return false; ui.devId=S.curDevoir=x.id; return true; }
const V5_LIES=["corriger","copie","coeval","devoir"];
function v5Section(){
  const v=ui.view;
  if(isEleve()||ui.studentMode){
    if(["e-sujets","e-bac","e-train","e-exp"].includes(v)) return "ecrits";
    if(v==="e-methode") return ui.v5mo?"oral":"ecrits";
    if(["e-prep","e-video","e-questions","e-chrono"].includes(v)) return "oral";
    if(v==="e-res"||v==="e-acc") return "ressources";
    return "accueil"; }
  if(V5_LIES.includes(v)) return ui.v5kind==="oral"?"oral":"ecrits";
  if(v==="menu"||v==="home") return "accueil";
  return v; }

/* ---------- Menu principal : en haut (ordinateur) ou en bas (tablette, smartphone) ---------- */
const V5_NAV={prof:[["accueil","Accueil"],["classes","Ma classe"],["ressources","Ressources"],["ecrits","Écrits"],["oral","Oral"],["bilans","Bilans"]],
  eleve:[["accueil","Accueil"],["ecrits","Écrits"],["oral","Oral"],["ressources","Ressources"]]};
const v5Nav=document.createElement("nav"); v5Nav.id="v5nav"; v5Nav.setAttribute("aria-label","Menu principal");
$(".tb-title").after(v5Nav);
renderTop=function(){
  const el=isEleve()||!!ui.studentMode, ouvert=el||(isProf()&&ui.unlocked), sec=ouvert?v5Section():"";
  const noms=Object.fromEntries(V5_NAV.prof), titre=sec&&sec!=="accueil"?(noms[sec]||(sec==="params"?"Réglages":"EPPCS")):"EPPCS";
  $("#tb-main").innerHTML=`<span class="v5-marque">EPPCS</span><span class="v5-lieu">${esc(titre)}</span>`; $("#tb-sub").textContent="";
  $("#tbNav").innerHTML = el ? `<button class="btn v5-lien" data-action="go" data-view="e-regl" ${ui.view==="e-regl"?'aria-current="page"':""}>${v5Ic("params",22)}Réglages</button>`
    : ouvert ? `<button class="btn v5-lien v5-large" data-action="v5nav" data-k="params">${v5Ic("params",22)}Réglages</button><button class="btn v5-lien v5-large" data-action="lock">${v5Ic("verrou",22)}Verrouiller</button>` : "";
  v5Nav.hidden=!ouvert; document.body.classList.toggle("v5-ouvert",ouvert);
  if(!ouvert){ v5Nav.innerHTML=""; return; }
  const item=(k,l,c="")=>`<button type="button" class="v5-item ${c}" data-action="v5nav" data-k="${k}" data-dom="${k}" ${sec===k?'aria-current="page"':""}>${v5Ic(k,26)}<span>${l}</span></button>`;
  const N=V5_NAV[el?"eleve":"prof"], rang=el?[]:["ressources","bilans"];
  v5Nav.innerHTML=N.map(([k,l])=>item(k,l,rang.includes(k)?"v5-large":"")).join("")
    +(el?"":`<button type="button" class="v5-item v5-etroit" data-dom="plus" data-action="v5plus" aria-expanded="false" ${["ressources","bilans","params"].includes(sec)?'aria-current="page"':""}>${v5Ic("plus",26)}<span>Plus</span></button>
      <div class="v5-plus" id="v5plus" hidden>${item("ressources","Ressources")}${item("bilans","Bilans")}${item("params","Réglages")}<button type="button" class="v5-item" data-dom="plus" data-action="lock">${v5Ic("verrou",26)}<span>Verrouiller</span></button></div>`);
};

/* ---------- Barre de chaque espace ---------- */
const V5_COTE={ecrits:[["mes","Mes sujets"],["bac","Sujets du bac"],["exp","Expériences personnelles"],["methodo","Méthodologie"],["grille","Grilles"],["reglages","Réglages de l’écrit"]],
  oral:[["projets","Projets"],["mes","Mes oraux"],["methodo","Méthodologie"],["grille","Grilles"],["reglages","Réglages de l’oral"]]};
SECT.ecrits.tabs.splice(1,0,["bac","Sujets du bac"]);
const v5Passe=()=>ui.view==="oral"&&["questions","video"].includes(ui.sub);
function v5Verbes(){
  const s=v5Section(), v=ui.view, court={"Auto et co-évaluation":"Auto et co","Analyse de classe":"Analyse","Suivi des élèves":"Suivi","Mes devoirs":"Devoirs","La méthode":"Méthode","Mes expériences":"Expériences","Analyser une vidéo":"Vidéo"};
  const B=(a,l,on)=>`<button type="button" class="v5-verbe" data-action="v5verbe" data-v="${a}" aria-label="${l}" ${on?'aria-current="page"':""}>${court[l]?`<span class="v5-l">${l}</span><span class="v5-c">${court[l]}</span>`:l}</button>`;
  if(isEleve()||ui.studentMode){
    if(s==="ecrits") return B("e-sujets","Mes devoirs",v==="e-sujets")+B("e-bac","M’entraîner",v==="e-bac"||v==="e-train")+B("e-methode","La méthode",v==="e-methode")+B("e-exp","Mes expériences",v==="e-exp");
    if(s==="oral") return B("e-prep","Préparer",v==="e-prep")+B("e-questions","Répéter",v==="e-questions"||v==="e-chrono")+B("e-video","Analyser une vidéo",v==="e-video")+B("e-methode-oral","La méthode",v==="e-methode");
    return ""; }
  if(s==="ecrits"||s==="oral") return B("preparer","Préparer",v==="devoir"||v==="ecrits"||(v==="oral"&&!v5Passe()))+(s==="oral"?B("passer","Faire passer",v5Passe()):"")+B("coeval","Auto et co-évaluation",v==="coeval")+B("evaluer","Évaluer",v==="corriger"||v==="copie");
  if(s==="classes") return [["eleves","Élèves"],["import","Importer"],["equipes","Équipes"]].map(([k,l])=>B("cls-"+k,l,(ui.v5cls||"eleves")===k)).join("");
  if(s==="bilans") return [["notes","Notes"],["analyse","Analyse de classe"],["suivi","Suivi des élèves"],["export","Exports"]].map(([k,l])=>B("bil-"+k,l,ui.sub===k)).join("");
  if(s==="params") return [["general","Réglages généraux"],["code","Code et sauvegarde"]].map(([k,l])=>B("par-"+k,l,ui.sub===k)).join("");
  return ""; }
const v5Barre=(extra,titre)=>`<div class="v5-barre sect-head"><div class="v5-verbes">${titre?`<h1>${v5Pic("📖",1)}${titre}</h1>`:v5Verbes()}</div>${extra?`<div class="v5-act">${extra}</div>`:""}</div>`;
function v5CoteHtml(){
  const L=ui.view==="oral"&&v5Passe()?null:V5_COTE[ui.view]; if(!L) return "";
  return `<nav class="v5-cote" aria-label="Préparer">${L.map(([k,l])=>`<button type="button" data-action="go" data-view="${ui.view}" data-sub="${k}" ${ui.sub===k?'aria-current="page"':""}>${v5Pic(k==="mes"&&ui.view==="oral"?"🎤":V5_COTE_IC[k],1)}<span>${l}</span></button>`).join("")}</nav>
    <label class="v5-cote-liste"><span class="v5-invisible">Rubrique</span><select data-v5="cote">${L.map(([k,l])=>`<option value="${k}" ${ui.sub===k?"selected":""}>${l}</option>`).join("")}</select></label>`; }
sectHead=function(extra){
  if(ui.view==="devoir"){ const d=curDev(); return v5Barre(extra)+`<div class="v5-onglets"><button class="btn small" data-action="v5verbe" data-v="mes">Retour</button>${tabsHtml()}</div>`+(d?`<h1 class="v5-titre">${esc(d.title)}</h1>`:""); }
  if(ui.view==="coeval"){ const info={grp:"Facultatif",qr:"QR ou fichier",recv:"Caméra ou fichier",cmp:"Ma note, auto, co"};
    return v5Barre(extra)+`<div class="v5-etapes" role="group" aria-label="Étapes">${[["grp","Former les groupes"],["qr","Envoyer le devoir"],["recv","Récupérer"],["cmp","Comparer"]].map(([k,l],i)=>`<button type="button" data-action="go" data-view="coeval" data-sub="${k}" ${ui.sub===k?'aria-current="step"':""}><b>${i+1}. ${l}</b><span>${info[k]}</span></button>`).join("")}</div>`; }
  if(ui.view==="oral"&&v5Passe()) return v5Barre(`<button class="btn ${ui.sub==="questions"?"lane":""}" data-action="go" data-view="oral" data-sub="questions">Chrono et jury</button><button class="btn ${ui.sub==="video"?"lane":""}" data-action="go" data-view="oral" data-sub="video">Analyse vidéo</button>`);
  if(ui.view==="ressources") return v5Barre(extra,"Ressources théoriques");
  return v5Barre(extra)+v5CoteHtml(); };
devPicker=function(){
  const V5=V5_LIES.includes(ui.view), L=S.devoirs.filter(d=>!d.archived&&(!V5||isOral(d)===(ui.v5kind==="oral"))), d=curDev(); if(!L.length) return "";
  const opt=x=>`<option value="${x.id}" ${d&&x.id===d.id?"selected":""}>${esc(x.title)}, ${esc((clsById(x.classId)||{}).name||"sans classe")}</option>`, E=L.filter(x=>!isOral(x)), O=L.filter(isOral);
  return `<label class="dev-pick"><span class="v5-invisible">Devoir</span><select data-action-change="pickDev">${V5||!E.length||!O.length?L.map(opt).join(""):`<optgroup label="Écrits">${E.map(opt).join("")}</optgroup><optgroup label="Oraux">${O.map(opt).join("")}</optgroup>`}</select></label>`; };

/* ---------- Premier écran et accueil verrouillé ---------- */
const v5Hero=(t,p,b)=>`<section class="v5-hero"><div><h1>${t}</h1>${p?`<p>${p}</p>`:""}<div class="btn-row">${b}</div></div><img src="${LOGO_SRC}" alt=""></section>`;
renderRole=function(){ $("#main").innerHTML=v5Hero("Cet appareil est…","Le choix pourra être modifié plus tard avec le code enseignant.",
  `<button class="btn green v5-gros" data-action="setRole" data-r="prof">Un appareil enseignant</button><button class="btn v5-blanc v5-gros" data-action="setRole" data-r="eleve">Une tablette élève</button>`); };
const v5HomeEleve=()=>renderEHome();
renderHome=function(){ if(isEleve()||ui.studentMode) return v5HomeEleve();
  $("#main").innerHTML=v5Hero("EPPCS","Première et terminale. Les données restent sur cet appareil.",
    `<button class="btn green v5-gros" data-action="openProf">Espace enseignant</button><button class="btn v5-blanc v5-gros" data-action="studentMode">Prêter cette tablette aux élèves</button>`); };

/* ---------- Accueil enseignant ---------- */
renderMenu=function(){
  ui.edTarget="lib";
  const fait=(d,s)=>["done","abs"].includes(status(d,s.id));
  const recent=k=>{ const M=(ui.v5der||{})[k], L=v5De(k).sort((a,b)=>(b.date||"").localeCompare(a.date||"")), c=devById(S.curDevoir); return (c&&L.includes(c)?c:null)||L.find(x=>x.id===M)||L[0]; };
  const bloc=k=>{ const d=recent(k), or=k==="oral"; if(!d) return `<section data-dom="${or?"oral":"ecrits"}"><p class="v5-sur">${v5Ic(or?"oral":"ecrits")}${or?"Oral":"Écrit"}</p><h2>${or?"Aucun oral":"Aucun devoir"}</h2><p>${or?"Partez d’une idée de projet ou créez un oral.":"Créez un devoir ou choisissez un sujet du bac."}</p><div class="btn-row"><button class="btn green v5-gros" data-action="v5verbe" data-v="${or?"oral-projets":"ecrits-mes"}">Préparer</button></div></section>`;
    const L=studentsOf(d), n=L.filter(s=>fait(d,s)).length, kl=clsById(d.classId);
    return `<section data-dom="${or?"oral":"ecrits"}"><p class="v5-sur">${v5Ic(or?"oral":"ecrits")}${or?"Oral en cours":"Écrit en cours"}</p><h2>${esc(kl?kl.name:"Sans classe")}</h2><p>${esc(d.title)}</p>
      <div class="v5-avance"><i aria-hidden="true"><b style="width:${L.length?n/L.length*100:0}%"></b></i><span>${or?v5Plur(n,"élève évalué","élèves évalués"):v5Plur(n,"copie évaluée","copies évaluées")} sur ${L.length}</span></div>
      <div class="btn-row"><button class="btn green v5-gros" data-action="v5dev" data-id="${d.id}" data-v="${or?"passer":"evaluer"}">${or?"Faire passer":"Évaluer"}</button><button class="btn v5-blanc v5-gros" data-action="v5verbe" data-v="${or?"oral-mes":"ecrits-mes"}">${or?"Changer d’oral":"Changer de devoir"}</button></div></section>`; };
  const T=[]; [recent("ecrit"),recent("oral")].forEach(d=>{ if(!d) return; const L=studentsOf(d), or=isOral(d), g=or?"Oral":"Écrit", au=L.filter(s=>(peekCorr(d,s.id)||{}).self).length, r=L.filter(s=>!fait(d,s)).length;
    if(!L.length){ T.push([g,"Classe vide","Ajoutez des élèves","Ouvrir","cls-eleves",d.id]); return; }
    if(!d.coGroups||!d.coGroups.length) T.push([g,"Groupes de co-évaluation","Pas encore formés","Former","coeval-grp",d.id]);
    if(!or) T.push([g,"Auto-évaluations",`${v5Plur(au,"reçue","reçues")} sur ${L.length}`,"Récupérer","coeval-recv",d.id]);
    if(r) T.push([g,or?"Passages":"Copies",or?v5Plur(r,"élève à évaluer","élèves à évaluer"):v5Plur(r,"copie à évaluer","copies à évaluer"),"Évaluer","evaluer",d.id]); });
  const Q=[["ressources","Ressources et accroches","ressources","ressources"],["sujet","Sujets du bac","ecrits-bac","ecrits"],["oral","Projets d’oral","oral-projets","oral"],["video","Analyse vidéo","oral-video","oral"]];
  $("#main").innerHTML=`<h1 class="v5-invisible">Accueil enseignant</h1><div class="v5-duo">${bloc("ecrit")}${bloc("oral")}</div>
    <div class="v5-deux"><section><h2>${v5Pic("📌",1)}À faire ensuite</h2><ul class="v5-liste">${T.map(([g,t,p,b,v,id])=>`<li><span class="v5-genre ${g==="Oral"?"o":""}">${g}</span><span><b>${t}</b><small>${p}</small></span><button class="btn" data-action="v5dev" data-id="${id}" data-v="${v}">${b}</button></li>`).join("")||`<li><span></span><span>Tout est à jour.</span></li>`}</ul></section>
      <section><h2>${v5Pic("⚡",1)}Accès rapides</h2><ul class="v5-rapides">${Q.map(([i,t,v,dm])=>`<li><button type="button" data-dom="${dm}" data-action="v5verbe" data-v="${v}">${v5Ic(i,28)}${t}</button></li>`).join("")}</ul></section></div>`; };

/* ---------- Ma classe ---------- */
const v5Classes0=renderClasses;
renderClasses=function(){
  v5Classes0(); const m=$("#main"), vue=ui.v5cls||"eleves", k=clsById(ui.clsId), C=[...m.children].filter(x=>!x.classList.contains("sect-head"));
  if(!k) return; const [mes,liste,duo,table]=C, [imp,eq]=duo?[...duo.children]:[];
  /* la répartition par classe d'origine rejoint la liste des élèves */
  const h=imp&&[...imp.querySelectorAll("h3")][1]; if(h){ const o=document.createElement("section"); o.className="card v5-orig"; let n=h; while(n){ const s=n.nextSibling; o.append(n); n=s; } liste.after(o); if(vue!=="eleves") o.remove(); }
  if(vue==="eleves"){ duo.remove(); if(table) table.remove(); }
  else { liste.remove(); mes.classList.add("v5-choix"); if(vue==="import"){ eq.remove(); if(table) table.remove(); imp.insertAdjacentHTML("beforeend",`<div class="v5-nt"><h3>Depuis N’Teacher</h3><p class="hint">Dans N’Teacher, préparez un envoi NConnect de la classe avec les noms, puis ouvrez ici le fichier obtenu. Les groupes joints au fichier deviennent des équipes.</p><label class="btn">Ouvrir un fichier N’Teacher<input type="file" id="v5nt" accept=".json,.txt,.nconnect,application/json,text/plain" hidden></label></div>`); }
    else imp.remove(); duo.classList.add("v5-seul"); }
};
/* Fichier NConnect « aller » (version 0) : classe préparée dans N'Teacher, en clair ou protégée par un code */
async function v5Dechiffre(e,code){ const u=x=>Uint8Array.from(atob(x),c=>c.charCodeAt(0)), sel=u(e.s);
  if(!(e.i>=100000&&e.i<=2000000)) throw new Error("format");
  const b=await crypto.subtle.importKey("raw",new TextEncoder().encode(code),"PBKDF2",false,["deriveKey"]);
  const c=await crypto.subtle.deriveKey({name:"PBKDF2",hash:"SHA-256",salt:sel,iterations:e.i},b,{name:"AES-GCM",length:256},false,["decrypt"]);
  return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:u(e.n)},c,u(e.c)))); }
function v5ImportNT(txt){
  let f; try{ f=JSON.parse(txt); }catch(e){ return toast("Ce fichier n’est pas lisible."); }
  if(f&&f.s&&f.n&&f.c&&f.i) return promptBox("Fichier protégé","Code choisi dans N’Teacher","",code=>{ v5Dechiffre(f,code).then(v5AppliqueNT).catch(()=>toast("Code incorrect ou fichier abîmé.")); });
  v5AppliqueNT(f); }
function v5AppliqueNT(f){
  if(!f||f.format!=="nconnect"||f.sens!=="aller"||!Array.isArray(f.eleves)) return toast("Ce fichier n’est pas une classe préparée par N’Teacher.");
  if(f.version!==0) return toast("Cette version de NConnect n’est pas encore prise en charge.");
  const k=clsById(ui.clsId), eq={}, L=f.eleves.slice(0,200).filter(x=>x&&x.etiquette);
  ((f.groupes||[])[0]||{groupes:[]}).groupes.forEach(g=>(g.eleves||[]).forEach(r=>eq[r]=String(g.nom||"").slice(0,30)));
  if(!L.length) return toast("Aucun élève dans ce fichier.");
  const cle=s=>norm(s.nom+" "+s.prenom), deja=new Set(k.students.map(cle)), neufs=[];
  L.forEach(x=>{ const s=parseList(String(x.etiquette).slice(0,60).replace(/[;,\t\r\n]/g," "))[0]; if(!s||deja.has(cle(s))) return; if(eq[x.ref]) s.equipe=eq[x.ref]; deja.add(cle(s)); neufs.push(s); });
  confirmBox("Importer depuis N’Teacher ?",`${v5Plur(neufs.length,"élève sera ajouté","élèves seront ajoutés")} à « ${k.name} »${L.length-neufs.length?`, ${L.length-neufs.length} déjà dans la liste`:""}.`,"Importer",()=>{ k.students.push(...neufs); persist(); ui.v5cls="eleves"; render(); toast(v5Plur(neufs.length,"élève ajouté.","élèves ajoutés.")); }); }

/* ---------- Ressources : les axes à gauche, l'axe choisi à droite ---------- */
const v5Res0=renderRessources;
renderRessources=function(student){
  v5Res0(student); const f=ui.resF; if(f.mode==="liste") return;
  const L=resFiltered(student); let A=RES_AQ.filter(q=>!f.niv||!q.n||q.n===f.niv); const n=q=>L.filter(r=>resDans(r,q.k)).length;
  if(f.q) A=A.filter(q=>n(q)||norm(q.a+" "+q.qs.join(" ")).includes(norm(f.q))||accOfAq(q).some(a=>norm(a.c+" "+a.s+" "+a.p).includes(norm(f.q))));
  if(f.sort==="nb") A=A.slice().sort((a,b)=>n(b)-n(a));
  const old=$("#main .aq-list")||$("#main .card.empty"); if(!old||!A.length) return;
  const q=A.find(x=>x.k===ui.v5aq)||A[0]; ui.v5aq=q.k; const code=x=>x.k==="GEN"?"Prog.":"AQ"+x.num; let t=null;
  old.outerHTML=`<div class="v5-axes"><div class="v5-axes-l">${A.map(x=>{ const th=f.sort!=="nb"&&x.t!==t?`<p class="aq-theme">${esc(x.t)}</p>`:""; t=x.t; return `${th}<button type="button" data-action="v5aq" data-k="${x.k}" ${x===q?'aria-current="true"':""}><b>${code(x)}</b><span>${esc(x.a)}</span><small>${n(x)}</small></button>`; }).join("")}</div>
    <label class="v5-axes-s">Axe de questionnement<select data-v5="aq">${A.map(x=>`<option value="${x.k}" ${x===q?"selected":""}>${esc(aqCode(x))}, ${esc(x.a)}</option>`).join("")}</select></label>
    <section class="v5-axe" id="v5axe"><h2>${esc(aqCode(q))}. ${esc(q.a)}</h2>${aqBody(q,L.filter(r=>r.aq===q.k),student)}</section></div>`; };

/* ---------- Écrits et oraux : mes sujets ---------- */
renderRepertoire=function(){
  const f=ui.repF||(ui.repF={niv:"",arch:"",q:"",sort:"date"}), oral=ui.view==="oral";
  const L=S.devoirs.filter(d=>isOral(d)===oral&&(f.arch||!d.archived)&&(!f.niv||d.niveau===f.niv)&&(!f.q||norm(d.title+" "+d.consigne+" "+d.axe+" "+d.theme).includes(norm(f.q))));
  const cl=d=>(clsById(d.classId)||{}).name||"", par={date:(a,b)=>(b.date||"").localeCompare(a.date||""),titre:(a,b)=>a.title.localeCompare(b.title,"fr"),classe:(a,b)=>cl(a).localeCompare(cl(b),"fr")||(b.date||"").localeCompare(a.date||""),theme:(a,b)=>(a.theme||"").localeCompare(b.theme||"","fr")};
  L.sort(par[f.sort]||par.date);
  const sel=(key,nom,o)=>`<label class="f">${nom}<select data-f="repF.${key}">${o.map(([v,l])=>`<option value="${v}" ${String(f[key]||"")===v?"selected":""}>${l}</option>`).join("")}</select></label>`;
  const carte=d=>{ const St=studentsOf(d), q=aqOfAxe(d.axe), nt=St.map(s=>{ const c=peekCorr(d,s.id); return c&&!c.abs?scoreOf(d,c).total:null; }).filter(x=>x!=null), n=St.filter(s=>["done","abs"].includes(status(d,s.id))).length, vis=d.visibleEleves!==false;
    return `<article class="card v5-dev ${d.archived?"arch":""}"><div class="v5-dev-h"><div><p class="chips-wrap"><span class="chip">${esc(d.niveau)}</span>${d.bacId?`<span class="chip bac">Bac ${esc(bacLabel(d.bacId))}</span>`:""}${d.archived?`<span class="chip">Archivé</span>`:""}</p><h2>${esc(d.title)}</h2>
        <p class="hint">${esc(cl(d)||"Sans classe")}, ${dateShort(d.date)}, ${esc(d.methodo.name)}</p>${d.axe?`<p class="hint">${q?`${esc(aqCode(q))}, ${esc(q.a)}`:esc(d.axe)}</p>`:""}</div>
        <p class="v5-dev-n"><b>${n} sur ${St.length}</b> ${oral?(n>1?"évalués":"évalué"):(n>1?"évaluées":"évaluée")}${nt.length?`<br>Moyenne <b>${nf(nt.reduce((a,b)=>a+b,0)/nt.length)}/${nf(gridMax(d.grid))}</b>`:""}</p></div>
      <div class="v5-dev-a"><label class="row"><input type="checkbox" data-f="vis.dev" data-id="${d.id}" ${vis?"checked":""}> Visible pour les élèves</label><span></span>
        <button class="btn v5-lien rouge" data-action="devDel" data-id="${d.id}">Supprimer</button><button class="btn v5-lien" data-action="devArch" data-id="${d.id}">${d.archived?"Désarchiver":"Archiver"}</button><button class="btn v5-lien" data-action="devDup" data-id="${d.id}">Réutiliser</button>
        ${oral?"":`<button class="btn" data-v5redac="${d.id}">Rédaction : ${d.tx&&d.tx.on?"tablette":"papier"}</button>`}<button class="btn" data-action="devOpen" data-id="${d.id}">Sujet et corrigé</button><button class="btn lane" data-action="devCorr" data-id="${d.id}">Évaluer</button></div></article>`; };
  const nv=L.filter(d=>d.visibleEleves!==false&&!d.archived).length, g=oral?"oral":"ecrit";
  $("#main").innerHTML=sectHead(oral?`<button class="btn green" data-action="oralNew">Nouvel oral</button>`:`<button class="btn green" data-action="devNew">Nouveau devoir écrit</button>`)+`
    <div class="v5-filtres"><label class="f">Rechercher<input type="search" placeholder="titre, consigne, axe" value="${esc(f.q)}" data-f="repQ"></label>${sel("niv","Niveau",[["","Tous"],["1ère","Première"],["Tle","Terminale"]])}${sel("sort","Tri",[["date","Plus récents"],["titre","Titre (A à Z)"],["classe","Par classe"],["theme","Par thème"]])}${sel("arch","Afficher",[["","En cours"],["1","Avec les archives"]])}</div>
    <div class="row v5-vis"><span class="hint">${oral?v5Plur(nv,"oral visible","oraux visibles"):v5Plur(nv,"devoir visible","devoirs visibles")} dans l’espace élève</span><button class="btn v5-lien" data-action="visAll" data-v="1" data-k="${g}">Tout rendre visible</button><button class="btn v5-lien" data-action="visAll" data-v="0" data-k="${g}">Tout masquer</button></div>
    ${L.map(carte).join("")||`<div class="card empty">${oral?"Aucun oral. Créez-en un, ou partez d’une idée de projet.":"Aucun devoir. Créez-en un, importez un fichier ou choisissez un sujet du bac."}</div>`}
    ${oral?"":`<section class="card v5-doux"><h2>Saisir un sujet à partir d’un fichier</h2><p class="hint">Complétez le modèle (un ou plusieurs sujets), puis importez-le : titre, niveau, axe, consigne, documents et corrigé sont repris.</p><div class="btn-row"><button class="btn" data-action="tplDocx">Modèle Word</button><button class="btn" data-action="tplTxt">Modèle texte</button><label class="btn lane">Importer un sujet<input type="file" id="sujetFile" accept=".docx,.txt,.md,text/plain,application/vnd.openxmlformats-officedocument.wordprocessingml.document" hidden></label></div></section>`}`; };
const v5Ecrits0=renderEcrits;
renderEcrits=function(){ if(ui.sub==="bac"){ $("#main").innerHTML=sectHead(`<button class="btn green" data-action="devNew">Nouveau devoir écrit</button>`)+`<div id="bacBlock">${bacBankHtml(false)}</div>`; return; } v5Ecrits0(); };

/* ---------- Oral : faire passer ---------- */
const v5Oral0=renderOralV4;
function v5OralVue(){
  if(ui.sub!=="questions") return v5Oral0();
  const ok=v5Genre("oral"), d=ok?curDev():null, L=d?studentsOf(d):[]; let s=L.find(x=>x.id===ui.v5pass)||L.find(x=>!["done","abs"].includes(status(d,x.id)))||L[0]; if(s) ui.v5pass=ui.sid=s.id;
  const p=s?((peekCorr(d,s.id)||{}).prep||{}):{}, P=(typeof v5FichePrep==="function"&&d?v5FichePrep(d):PREP_FIELDS).filter(([k])=>String(p[k]||"").trim()), c=s?peekCorr(d,s.id):null;
  $("#main").innerHTML=sectHead()+`${d?`<div class="v5-filtres v5-passage"><label class="f">Oral<select data-action-change="pickDev">${v5De("oral").map(x=>`<option value="${x.id}" ${x===d?"selected":""}>${esc(x.title)}</option>`).join("")}</select></label>${L.length?`<label class="f">Élève<select data-v5="passe">${L.map(x=>`<option value="${x.id}" ${x===s?"selected":""}>${esc(stName(x))}${["done","abs"].includes(status(d,x.id))?", évalué":""}</option>`).join("")}</select></label>`:""}</div>`:`<p class="advice">Aucun oral créé. Le chrono et les questions fonctionnent quand même.</p>`}
    <div class="v5-passe"><div class="v5-pile">${chronoHtml(false)}${s?`<div class="btn-row"><button class="btn" data-action="chrSave">Reporter la durée</button><button class="btn" data-action="vtOpenFor" data-sid="${s.id}">Analyser sa vidéo</button><button class="btn green" data-action="openCopie" data-sid="${s.id}">Évaluer cet élève</button></div>${c&&c.oralTime?`<p class="hint">Présentation ${fmtMS(c.oralTime.pres)}, total ${fmtMS(c.oralTime.total)}.</p>`:""}
      <section class="card"><h2>Fiche de préparation</h2>${P.length?P.map(([k,l])=>`<p><b>${esc(l)}</b><br>${esc(p[k]).replace(/\n/g,"<br>")}</p>`).join(""):`<p class="hint">Cet élève n’a pas encore rempli sa fiche.</p>`}</section>`:""}</div><div class="v5-pile">${renderQuestions(false)}</div></div>`;
  chrUpdate(); }

/* ---------- Évaluer : liste des copies ---------- */
renderCorriger=function(){
  const oral=ui.v5kind==="oral";
  if(!v5Genre(oral?"oral":"ecrit")){ $("#main").innerHTML=sectHead()+`<div class="card empty">${oral?"Aucun oral à évaluer.":"Aucun devoir à évaluer."} Créez-en un dans « Préparer ».</div>`; return; }
  const d=curDev(), L=studentsOf(d), mx=nf(gridMax(d.grid)), n=L.filter(s=>["done","abs"].includes(status(d,s.id))).length;
  const et={todo:`<span class="hint">À évaluer</span>`,part:`<span class="chip warn">En cours</span>`,done:`<span class="chip good">${oral?"Évalué":"Évaluée"}</span>`,abs:`<span class="chip bad">Absent</span>`};
  $("#main").innerHTML=sectHead(devPicker())+`<div class="v5-suivi"><b>${oral?v5Plur(n,"élève évalué","élèves évalués"):v5Plur(n,"copie évaluée","copies évaluées")} sur ${L.length}</b><i aria-hidden="true"><b style="width:${L.length?n/L.length*100:0}%"></b></i><button class="btn" data-action="devOpen" data-id="${d.id}">Sujet et corrigé</button><button class="btn green" data-action="nextTodo">${oral?"Élève suivant":"Copie suivante"}</button></div>
    ${L.length?`<table class="v5-copies"><thead><tr><th>Élève</th><th>État</th><th class="r">Auto</th><th class="r">Co</th><th class="r">Note sur ${mx}</th></tr></thead><tbody>${L.map(s=>{ const c=peekCorr(d,s.id), a=c&&c.self?evalScore(d,c.self):null, P=((c||{}).peers||[]).map(p=>evalScore(d,p)).filter(x=>x!=null), t=c&&!c.abs?scoreOf(d,c).total:null;
      return `<tr data-action="openCopie" data-sid="${s.id}"><td><button type="button" class="v5-nom" data-action="openCopie" data-sid="${s.id}">${esc(stName(s))}</button></td><td>${et[status(d,s.id)]}</td><td class="r" data-l="Auto">${nf(a)}</td><td class="r" data-l="Co">${nf(P.length?P.reduce((x,y)=>x+y,0)/P.length:null)}</td><td class="r"><b>${nf(t)}</b></td></tr>`; }).join("")}</tbody></table>`:`<div class="card empty">La classe de ce devoir est vide. Ajoutez des élèves dans « Ma classe », ou choisissez une classe dans « Sujet et corrigé ».</div>`}`; };
const v5Coeval0=renderCoeval;
renderCoeval=function(){ if(!v5Genre(ui.v5kind==="oral"?"oral":"ecrit")){ $("#main").innerHTML=v5Barre("")+`<div class="card empty">Aucun ${ui.v5kind==="oral"?"oral":"devoir"} pour l’instant. Créez-en un dans « Préparer ».</div>`; return; } v5Coeval0(); };

/* ---------- Espace élève ---------- */
eToolsHead=t=>v5Barre("")+(ui.view==="e-prep"?`<h1 class="v5-titre">${v5Texte(String(t))}</h1>`:"");
renderEHome=function(){
  const L=eDevs().slice().sort((a,b)=>(b.date||"").localeCompare(a.date||"")), d=L[0];
  const b=(x,c)=>`<button class="btn ${c?"green":""} v5-gros" data-action="v5eval" data-id="${x.id}" data-k="self">${isOral(x)?"J’évalue mon oral":"J’évalue ma copie"}</button><button class="btn v5-blanc v5-gros" data-action="v5eval" data-id="${x.id}" data-k="peer">J’évalue un camarade</button>`;
  const O=[["sujet","M’entraîner sur un sujet","Sur papier ou sur la tablette","e-bac","ecrits"],["oral","Préparer mon oral","Ma fiche, étape par étape","e-prep","oral"],["video","Analyser une vidéo","Ralenti, angles, repères","e-video","oral"],["ressources","Ressources et accroches","Pour nourrir mes copies","e-res","ressources"],["methode","La méthode","Ce qui est attendu","e-methode","ecrits"]];
  $("#main").innerHTML=(d?v5Hero(esc(d.title),"Relis la copie, coche ce que tu y trouves, puis découvre tes conseils.",b(d,1)):v5Hero("Bienvenue","Reçois un devoir de ton enseignant, ou entraîne-toi librement.",isEleve()?`<button class="btn green v5-gros" data-action="go" data-view="e-receive">Recevoir un devoir</button>`:""))+`
    <div class="v5-deux"><section>${L.length>1?`<h2>Autres devoirs</h2><ul class="v5-liste deux">${L.slice(1).map(x=>`<li><span><b>${esc(x.title)}</b><small>${isOral(x)?"Oral":"Écrit"}, ${dateShort(x.date)}</small></span><button class="btn" data-action="eDev" data-id="${x.id}">Ouvrir</button></li>`).join("")}</ul>`:""}<h2>${v5Pic("🎯",1)}Pour progresser</h2><ul class="v5-rapides grand">${O.map(([i,t,p,v,dm])=>`<li><button type="button" data-dom="${dm}" data-action="v5verbe" data-v="${v}">${v5Ic(i,28)}<span>${t}<small>${p}</small></span></button></li>`).join("")}</ul></section>
      ${isEleve()?`<section class="card v5-doux"><h2>${v5Pic("🤝",1)}Avec ton enseignant</h2><button class="btn lane v5-gros" data-action="go" data-view="e-receive">${v5Ic("qr")}Recevoir un devoir</button><button class="btn v5-gros" data-action="go" data-view="e-send" ${L.length?"":"disabled"}>${v5Ic("envoi")}Envoyer mes évaluations</button></section>`:`<section class="card v5-doux"><h2>Tablette de l’enseignant</h2><p>Tes évaluations sont enregistrées directement. Rends la tablette quand tu as terminé.</p></section>`}</div>`; };
const v5Meth0=renderEMethode;
renderEMethode=function(){ const or=!!ui.v5mo, T=S.lib.methodos, ok=T.filter(m=>(m.kind==="oral")===or); if(!ok.length) return v5Meth0();
  if(!ok.some(m=>m.id===ui.mMeth)) ui.mMeth=ok[0].id; try{ S.lib.methodos=ok; v5Meth0(); } finally{ S.lib.methodos=T; } };

Object.assign(EXTRA_VIEWS,{ressources:()=>renderRessources(false),ecrits:()=>renderEcrits(),oral:v5OralVue,"e-res":()=>renderRessources(true),"e-acc":()=>renderRessources(true),"e-methode":()=>renderEMethode()});

/* ---------- Après chaque affichage ---------- */
const v5Render0=render;
render=function(){
  const d=S.role?curDev():null, v=ui.view;
  if(d&&["copie","devoir"].includes(v)) ui.v5kind=isOral(d)?"oral":"ecrit";
  if(d) (ui.v5der=ui.v5der||{})[isOral(d)?"oral":"ecrit"]=d.id;
  v5Render0();
  const m=$("#main"), el=isEleve()||ui.studentMode, plein=["menu","home"].includes(ui.view)||!S.role;
  document.body.dataset.vue=S.role?ui.view:"role"; document.body.classList.toggle("v5-plein",plein); document.body.dataset.dom=S.role?(V5_DOM[v5Section()]||"accueil"):"accueil";
  if(el&&["e-res","e-acc","e-exp","e-sujets","e-bac"].includes(ui.view)){ const t=m.firstElementChild; if(t&&t.querySelector('[data-view="home"]')) t.outerHTML=ui.view==="e-res"||ui.view==="e-acc"?v5Barre("","Ressources et accroches"):v5Barre(ui.view==="e-sujets"&&isEleve()?`<button class="btn" data-action="go" data-view="e-receive">Recevoir un devoir</button>`:""); }
  if(ui.view==="e-train") m.insertAdjacentHTML("afterbegin",v5Barre(""));
  if(ui.view==="copie") m.insertAdjacentHTML("afterbegin",v5Barre(""));
  /* barre et menu latéral à part, contenu dans un même bloc */
  if(!plein){ const c=document.createElement("div"); c.className="v5-corps"; const t=[...m.childNodes].filter(x=>!(x.classList&&(x.classList.contains("v5-barre")||x.classList.contains("v5-cote")||x.classList.contains("v5-cote-liste")))); c.append(...t); m.append(c); m.classList.toggle("v5-avec-cote",!!m.querySelector(".v5-cote")); autoGrow(); if(ui.view==="ressources"||ui.view==="e-res") v5Axe(); }
  else m.classList.remove("v5-avec-cote");
  m.querySelectorAll("h2,h3").forEach(h=>{ const e=V5_TITRES[h.textContent.trim()]; if(e&&!h.querySelector(".v5-pic")) h.insertAdjacentHTML("afterbegin",v5Pic(e,1)); });
};
function v5Axe(){ const a=$('.v5-axes-l [aria-current]'), l=$(".v5-axes-l"); if(a&&l&&l.scrollHeight>l.clientHeight) l.scrollTop=a.offsetTop-l.offsetTop-60; }

/* Pictogrammes : remplacés par une icône dessinée dans les titres, retirés des autres libellés */
const V5_EMO=/(?:\p{Emoji_Presentation}|[\u2190-\u2BFF]\uFE0F|[\u{1F000}-\u{1FAFF}]\uFE0F?|\u23F1\uFE0F?|\uFE0F|\u200D)+/gu;
const V5_DEBUT=/^(?:\p{Extended_Pictographic}\uFE0F?(?:\u200D\p{Extended_Pictographic}\uFE0F?)*)/u, V5_THEME=/^(?:🍎|😴|🏃|🚪|🧱|🏁|🖋|🗣|💬|🖥|♿|🎙|🌱|🧠|⚽|📄|🔊|🧰|🎨)/u;
const V5_SEUL={"⧉":"Dupliquer","✍️":"Ouvrir","🔒":"Enseignants"};
function v5Texte(t){
  return t.replace(/📝\s*(?=[\d–])/gu,"Écrits ").replace(/🎤\s*(?=[\d–])/gu,"Oraux ").replace(/🙋\s*(?=[\d–])/gu,"Auto ").replace(/🤝\s*(?=[\d–])/gu,"Co ")
    .replace(V5_EMO,"").replace(/^(\s*)[＋✎⧉↺↩↻⟲↶✋✅☰∗]\s*(?=[\p{L}«])/u,"$1").replace(/^\s+(?=\p{L})/u,x=>x.includes("\n")?x:" "); }
function v5Nettoie(r){
  const w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT), L=[]; while(w.nextNode()) L.push(w.currentNode);
  L.forEach(n=>{ const p=n.parentElement; if(!p||["TEXTAREA","SCRIPT","STYLE"].includes(p.tagName)||p.closest("[contenteditable]")) return; const a=n.data, s=a.trim(); if(!s) return;
    if(V5_SEUL[s]&&(p.tagName==="BUTTON"||p.classList.contains("chip"))){ n.data=V5_SEUL[s]; return; }
    const ti=p.closest("h1,h2,h3,h4,summary,.proj-ico,.res-ico"), em=ti&&!p.closest("button,.btn,.chip")&&s.match(V5_DEBUT); if(em&&!(ti.querySelector(".v5-pic"))){ const propre=V5_THEME.test(em[0])||p.closest(".proj,.exp-card,.sec-card,.res-ico,details"), h=v5Pic(em[0],!propre)||(ti.matches(".proj-ico")?v5Pic("💡"):"");
      if(h) n.before(document.createRange().createContextualFragment(h)); }
    if(ti&&em&&ti.matches(".proj-ico,.res-ico")){ n.data=""; return; }
    const b=v5Texte(a); if(b!==a&&(b.trim()||p.tagName!=="BUTTON")) n.data=b; });
  if(r.querySelectorAll) r.querySelectorAll('input[data-f$=".ico"]').forEach(i=>{ const x=document.createElement("select"), v=i.value.replace(/\uFE0F/g,""); Object.assign(x.dataset,i.dataset); x.setAttribute("aria-label","Icône"); x.innerHTML=(V5_PIC_NOMS[v]?"":`<option value="${esc(i.value)}">Autre</option>`)+Object.entries(V5_PIC_NOMS).map(([k,l])=>`<option value="${k}" ${k===v?"selected":""}>${l}</option>`).join(""); i.replaceWith(x); });
  const P=r.querySelectorAll?r.querySelectorAll("[placeholder]"):[]; P.forEach(i=>{ const b=v5Texte(i.placeholder).trim(); if(b!==i.placeholder) i.placeholder=b; }); }
const v5Obs=new MutationObserver(M=>{ v5Obs.disconnect(); M.forEach(x=>x.addedNodes.forEach(n=>{ if(n.nodeType===1) v5Nettoie(n); else if(n.nodeType===3&&n.parentElement) v5Nettoie(n.parentElement); })); v5Observe(); });
function v5Observe(){ [$("#main"),$("#modalRoot"),$("#tb-right")].forEach(x=>v5Obs.observe(x,{childList:true,subtree:true})); }

/* ---------- Actions propres au menu ---------- */
function v5Va(v){
  const dev=(k,vue,sub)=>{ v5Genre(k); go(vue,sub); };
  const k=v5Section()==="oral"?"oral":"ecrit";
  if(v==="ressources") return go("ressources");
  if(/^(ecrits|oral)-/.test(v)) return go(v.split("-")[0],v.split("-")[1]);
  if(/^cls-/.test(v)){ ui.v5cls=v.slice(4); ui.teamFree=ui.v5cls==="equipes"&&ui.teamFree; return go("classes"); }
  if(/^bil-/.test(v)) return go("bilans",v.slice(4)); if(/^par-/.test(v)) return go("params",v.slice(4));
  if(v==="preparer") return k==="oral"?go("oral","mes"):go("ecrits","mes"); if(v==="mes") return go(k==="oral"?"oral":"ecrits","mes");
  if(v==="passer") return dev("oral","oral","questions"); if(v==="evaluer") return dev(k,"corriger");
  if(/^coeval/.test(v)) return dev(k,"coeval",v.split("-")[1]);
  if(v==="e-methode-oral"){ ui.v5mo=true; return go("e-methode"); } if(v==="e-methode") ui.v5mo=false;
  go(v); }
document.addEventListener("click",e=>{
  const pl=$("#v5plus"), b=e.target.closest("[data-action]"); if(pl&&!pl.hidden&&!(b&&b.dataset.action==="v5plus")){ pl.hidden=true; const o=$('[data-action="v5plus"]'); if(o) o.setAttribute("aria-expanded","false"); }
  if(!b) return; const D=b.dataset;
  if(D.action==="v5plus"){ pl.hidden=!pl.hidden; b.setAttribute("aria-expanded",String(!pl.hidden)); }
  else if(D.action==="v5verbe") v5Va(D.v);
  else if(D.action==="v5dev"){ const d=devById(D.id); if(!d) return; ui.devId=S.curDevoir=d.id; ui.v5kind=isOral(d)?"oral":"ecrit"; ui.v5pass=null; persist();
    if(D.v==="cls-eleves"&&d.classId) ui.clsId=d.classId; const [vue,sub]=D.v==="passer"?["oral","questions"]:D.v==="evaluer"?["corriger"]:/^coeval/.test(D.v)?["coeval",D.v.split("-")[1]]:["classes"]; if(vue==="classes") ui.v5cls="eleves"; go(vue,sub); }
  else if(D.action==="v5nav"){ const el=isEleve()||ui.studentMode, k=D.k;
    if(el) return k==="oral"?go("e-prep"):go({accueil:"home",ecrits:"e-sujets",ressources:"e-res"}[k]);
    ui.edTarget="lib"; if(k==="ecrits"){ v5Genre("ecrit"); go("ecrits","mes"); } else if(k==="oral"){ v5Genre("oral"); go("oral","projets"); } else go(k==="accueil"?"menu":k); }
  else if(D.action==="v5aq"){ ui.v5aq=D.k; const l=$(".v5-axes-l"), y=l?l.scrollTop:0; keepScroll(render); const n=$(".v5-axes-l"); if(n) n.scrollTop=y; const a=$("#v5axe"); if(a&&a.getBoundingClientRect().top<0) a.scrollIntoView({block:"start"}); }
  else if(D.action==="v5eval"){ ui.ev={devId:D.id,kind:D.k,by:null,sid:null}; go("e-who"); }
});
document.addEventListener("change",e=>{ const t=e.target, k=t.dataset&&t.dataset.v5;
  if(k==="cote") go(ui.view,t.value); else if(k==="aq"){ ui.v5aq=t.value; keepScroll(render); }
  else if(k==="passe"){ ui.v5pass=ui.sid=t.value; ui.chr={acc:0,t0:null,phase:"pres",presEnd:null}; keepScroll(render); }
  else if(t.id==="v5nt") readFile(t,v5ImportNT); });

/* ---------- Démarrage ---------- */
$("#signature").remove(); $("#app-version").remove();
function v5Demarre(){ v5Observe(); setSaved(true); go("home"); }

/* ---------- Mises à jour : l'appareil vérifie à chaque ouverture et à chaque retour dans l'application ---------- */
function v5MiseAJour(){ const sw=navigator.serviceWorker, avant=!!sw.controller; let dit=false;
  const dire=()=>{ if(dit||!avant) return; dit=true; persist(true); const b=document.createElement("div"); b.className="v5-maj"; b.setAttribute("role","status"); b.innerHTML=`<span>Une nouvelle version est prête.</span><button type="button" class="btn green">Mettre à jour</button>`; b.querySelector("button").onclick=()=>{ persist(true); location.reload(); }; document.body.append(b); };
  /* rien à dire si la page affichée est déjà la nouvelle version */
  const ici="eppcs-v"+(((document.querySelector('script[src^="v5.js"]')||{}).src||"").split("v=")[1]||"").replace(/\./g,"-");
  sw.addEventListener("controllerchange",()=>{ fetch("sw.js?t="+Date.now(),{cache:"no-store"}).then(r=>r.text()).then(t=>{ if(!t.includes('"'+ici+'"')) dire(); }).catch(()=>{}); });
  sw.register("sw.js",{updateViaCache:"none"}).then(r=>{ const voir=()=>{ if(navigator.onLine) r.update().catch(()=>{}); }; voir(); document.addEventListener("visibilitychange",()=>{ if(!document.hidden) voir(); }); setInterval(voir,30*60*1000); }).catch(()=>{}); }
document.addEventListener("click",e=>{ const b=e.target.closest("[data-v5redac]"); if(!b) return; ui.devId=S.curDevoir=b.dataset.v5redac; ui.v5kind="ecrit"; go("devoir","redac"); });
const v5VersionRendu=render;
render=function(){ v5VersionRendu(); if(["home","menu","params","e-regl"].includes(ui.view)||!S.role) $("#main").insertAdjacentHTML("beforeend",`<p class="v5-version">EPPCS, version ${APP_VERSION}</p>`); };

/* ---------- L'application s'ouvre toujours côté élève ; le mode enseignant est dans Réglages, avec le code (comme Demi-fond) ---------- */
ELEVE_VIEWS.push("e-regl");
const v5Disp=()=>S.disp||(S.disp={t:0,facile:false,contraste:false});
function v5CoteEleve(){
  if(!S.role){ S.role="eleve"; S.neuf=true; S.classes=[]; S.devoirs=[]; S.curDevoir=null; ui.unlocked=false; persist(); } /* premier démarrage */
  if(isProf()&&!ui.unlocked&&!ui.studentMode){ ui.ev=null; ui.txE=null; if(S.deEleve){ S.role="eleve"; delete S.deEleve; persist(); } else ui.studentMode=true; } }
function v5CoteProf(){ /* une tablette d'élève (devoirs reçus) redevient tablette d'élève quand on verrouille */
  if(isEleve()){ if(S.devoirs.length) S.deEleve=true; else if(S.neuf&&!S.classes.length){ const disp=S.disp, pin=S.pin, entr=S.entr, fic=S.fiches, autre={}; ["enMoi","trSauve","trainings","vtFree","expPerso","experiences"].forEach(k=>{ if(S[k]!==undefined) autre[k]=S[k]; }); seed(); Object.assign(S,autre); S.disp=disp; S.entr=entr||[]; if(fic) S.fiches=fic; S.pin=pin||"0000"; } delete S.neuf; }
  S.role="prof"; ui.unlocked=true; ui.studentMode=false; persist(true); go("menu"); }
EXTRA_VIEWS["e-regl"]=function(){ const o=v5Disp(), sw=(k,l,d)=>`<button type="button" class="v5-sw" data-v5r="${k}" aria-pressed="${!!o[k]}"><b>${l}</b><small>${d}</small><span>${o[k]?"Activé":"Désactivé"}</span></button>`;
  $("#main").innerHTML=v5Barre("","Réglages").replace(/<span class="v5-pic[^]*?<\/span>/,v5Pic("🎚",1))+`<section class="card"><h2>${v5Pic("👁",1)}Affichage</h2><p id="v5tl"><b>Taille du texte</b></p><div class="seg" role="group" aria-labelledby="v5tl">${["Normale","Grande","Très grande"].map((l,i)=>`<button type="button" data-v5r="t" data-v="${i}" aria-pressed="${o.t===i}">${l}</button>`).join("")}</div>
      <div class="v5-sws">${sw("facile","Lecture facilitée","Plus d’espace entre les lettres et les lignes")}${sw("contraste","Contraste élevé","Pour mieux lire, ou en plein soleil")}</div></section>
    <section class="card"><h2>${v5Pic("🔒",1)||""}Mode enseignant</h2><p class="hint">Réservé à l’enseignant : le code est demandé.</p><div class="btn-row"><button type="button" class="btn lane" data-v5r="prof">Passer en mode enseignant</button></div></section>`; };
function v5Affichage(){ const o=S.disp||{}, el=isEleve()||!!ui.studentMode, c=document.body.classList; c.toggle("v5-t1",el&&o.t===1); c.toggle("v5-t2",el&&o.t===2); c.toggle("v5-facile",el&&!!o.facile); c.toggle("v5-contraste",el&&!!o.contraste); }
document.addEventListener("click",e=>{ const b=e.target.closest("[data-v5r]"); if(!b) return; const k=b.dataset.v5r, o=v5Disp();
  if(k==="prof") return pinPad(v5CoteProf,"🔒 Code enseignant"); if(k==="t") o.t=+b.dataset.v; else o[k]=!o[k]; persist(); keepScroll(render); });
const v5CoteRendu=render;
render=function(){ v5CoteEleve(); if((isEleve()||ui.studentMode)&&!ELEVE_VIEWS.includes(ui.view)) ui.view="home"; v5Affichage(); v5CoteRendu(); };
