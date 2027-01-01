/* EPPCS 5.21 – Code enseignant : choisi par l'enseignant à la première ouverture, jamais affiché.
   Un élève ne peut pas changer le code d'un appareil qui contient des classes et des notes.
   Emilie BIDAULT et Quentin DELISLE */
const CD_ORIGINE="0000", CD_MAX=5, CD_ATTENTE=60, cdNeuf=()=>String(S.pin||CD_ORIGINE)===CD_ORIGINE;
/* l'appareil contient-il le travail d'un enseignant ? */
const cdProf=()=>S.role==="prof"||(S.ficRecues||[]).length>0||(S.entr||[]).some(x=>x.recu)||(S.devoirs||[]).some(d=>Object.values(d.corr||{}).some(c=>c.done||Object.keys(c.it||{}).length));
const cdRefus=c=>/^(\d)\1{3}$/.test(c)||"0123456789".includes(c)||"9876543210".includes(c)?"Trop facile à deviner : choisissez un autre code.":"";
/* après 5 erreurs, une minute d'attente, même si la page est rechargée */
const cdEss=()=>{ try{ return JSON.parse(localStorage.getItem("eppcs-essais"))||{n:0,t:0}; }catch(e){ return {n:0,t:0}; } }, cdEssMet=o=>{ try{ o?localStorage.setItem("eppcs-essais",JSON.stringify(o)):localStorage.removeItem("eppcs-essais"); }catch(e){} };
const cdReste=()=>{ const r=Math.ceil((cdEss().t-Date.now())/1000); return r>CD_ATTENTE?0:Math.max(0,r); };
/* le pavé : f reçoit les 4 chiffres et renvoie un message si le code est refusé */
function cdPave(titre,texte,f,oubli){ let code="";
  modal(`<h2 class="center">${esc(titre)}</h2><p class="center cd-t">${esc(texte)}</p><div class="pin-dots">${"<span></span>".repeat(4)}</div><p class="center cd-e" role="alert"></p>
    <div class="pin-pad">${[1,2,3,4,5,6,7,8,9,"⌫",0,"✕"].map(k=>`<button type="button" data-k="${k}" aria-label="${k==="⌫"?"Effacer":k==="✕"?"Fermer":k}">${k}</button>`).join("")}</div>${oubli?`<p class="center"><button type="button" class="btn v5-lien" data-cd="oubli">Code oublié ?</button></p>`:""}`);
  const root=$("#modalRoot"), P=root.querySelectorAll(".pin-dots span"), err=root.querySelector(".cd-e"), pts=()=>P.forEach((d,i)=>d.classList.toggle("f",i<code.length));
  const press=k=>{ if(k==="✕") return closeModal(); err.textContent=""; if(k==="⌫") code=code.slice(0,-1); else if(code.length<4) code+=k; pts();
    if(code.length===4){ const m=f(code); if(m&&err.isConnected){ err.textContent=m; code=""; pts(); } } };
  root.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>press(b.dataset.k)); root._pinPress=press; }
function cdChoisir(ok,texte){ cdPave("Choisissez votre code",texte||"4 chiffres, à ne donner à personne. Notez-le en lieu sûr.",c=>{ const r=cdRefus(c); if(r) return r;
    setTimeout(()=>cdPave("Confirmez votre code","Tapez-le une seconde fois.",d=>{ if(d!==c){ setTimeout(()=>cdChoisir(ok,"Les deux codes étaient différents. Recommencez."),0); return ""; } S.pin=c; cdEssMet(null); persist(true); closeModal(); toast("Votre code est enregistré."); ok&&ok(); }),0); return ""; }); }
pinPad=function(onOk){ const neuf=cdNeuf(); if(neuf&&!cdProf()) return cdChoisir(onOk,"Espace réservé à l’enseignant. Choisissez 4 chiffres, à ne donner à personne.");
  cdPave("Code enseignant",neuf?"Tapez votre code actuel. Vous choisirez ensuite le vôtre.":"Espace réservé à l’enseignant.",c=>{ const r=cdReste(); if(r) return `Trop d’essais. Attendez ${r} s.`;
    if(c!==String(S.pin||CD_ORIGINE)){ const n=cdEss().n+1; cdEssMet(n>=CD_MAX?{n:0,t:Date.now()+CD_ATTENTE*1000}:{n,t:0}); return n>=CD_MAX?"Trop d’essais. Attendez une minute.":"Code incorrect."; }
    cdEssMet(null); if(neuf){ setTimeout(()=>cdChoisir(onOk),0); return ""; } closeModal(); onOk(); return ""; },true); };
function cdOubli(){ if(!cdProf()) return modal(`<h2>Code oublié</h2><p>Cet appareil ne contient ni classe ni note de l’enseignant. Vous pouvez choisir un nouveau code. Le travail de l’élève est conservé.</p><div class="row" style="justify-content:flex-end"><button class="btn" data-action="modalClose">Annuler</button><button class="btn primary" data-cd="nouveau">Choisir un nouveau code</button></div>`);
  modal(`<h2>Code oublié</h2><p>Cet appareil contient des classes et des notes. Pour les protéger, le code ne peut pas être contourné.</p><p><b>Si vous avez une sauvegarde exportée :</b> ouvrez EPPCS sur un autre appareil, ou effacez les données du site dans le navigateur. Choisissez un nouveau code, puis restaurez la sauvegarde dans Réglages, « Code et sauvegarde ».</p><p>Effacer les données du site supprime tout ce qui n’a pas été sauvegardé.</p><div class="row" style="justify-content:flex-end"><button class="btn primary" data-action="modalClose">Fermer</button></div>`); }
let cdSuite=null; const cdPin0=pinPad; pinPad=function(f){ cdSuite=f; cdPin0(f); };
document.addEventListener("click",e=>{ const b=e.target.closest("[data-cd]"); if(!b) return; if(b.dataset.cd==="oubli") cdOubli(); if(b.dataset.cd==="nouveau"&&!cdProf()) cdChoisir(cdSuite); if(b.dataset.cd==="changer"&&isProf()&&ui.unlocked) cdChoisir(); });
