/* EPPCS 5.27 – Anciens appareils (iPad à partir d'iOS 12, Chrome 2019). Écrit sans nouveauté du langage : ce fichier doit être compris partout.
   Emilie BIDAULT et Quentin DELISLE */
function nz(a, b) { return a === undefined || a === null ? b : a; }
if (window.Blob && !Blob.prototype.text) Blob.prototype.text = function () { var b = this; return new Promise(function (ok, ko) { var r = new FileReader(); r.onload = function () { ok(r.result); }; r.onerror = ko; r.readAsText(b); }); };
if (window.Blob && !Blob.prototype.arrayBuffer) Blob.prototype.arrayBuffer = function () { var b = this; return new Promise(function (ok, ko) { var r = new FileReader(); r.onload = function () { ok(r.result); }; r.onerror = ko; r.readAsArrayBuffer(b); }); };
if (!Element.prototype.replaceChildren) Element.prototype.replaceChildren = function () { while (this.firstChild) this.removeChild(this.firstChild); this.append.apply(this, arguments); };

/* l'application n'a pas démarré : on le dit, au lieu d'un écran vide */
window.addEventListener("load", function () { setTimeout(function () {
  var m = document.getElementById("main"); if (!m || m.children.length) return;
  m.innerHTML = '<div style="padding:24px;font-size:19px;line-height:1.5;color:#022C6D;background:#fff"><h1 style="font-size:25px">EPPCS ne peut pas s’ouvrir ici</h1><p>Cet appareil est trop ancien ou la page est mal chargée.</p><p>1. Recharge la page.<br>2. Mets à jour l’appareil : Réglages, Général, Mise à jour logicielle. Il faut iOS 12 ou plus.<br>3. Sinon, utilise un autre appareil.</p></div>';
}, 4000); });

/* espaces entre les éléments alignés : inconnus avant iOS 14.5, on les recrée avec des marges */
(function () {
  function sansEspace() { var d = document.createElement("div"), ok; d.style.cssText = "display:flex;flex-direction:column;row-gap:1px;position:absolute;visibility:hidden"; d.appendChild(document.createElement("i")); d.appendChild(document.createElement("i")); document.body.appendChild(d); ok = d.scrollHeight === 1; document.body.removeChild(d); return !ok; }
  function poser() {
    var L = document.querySelectorAll("body *"), i, j, e, s, x, y, K, c, col, R = [];
    for (i = 0; i < L.length; i++) { e = L[i]; if (e.ownerSVGElement || !e.children.length) continue; s = getComputedStyle(e); if (s.display !== "flex" && s.display !== "inline-flex") continue;
      x = parseFloat(s.columnGap || s.webkitColumnGap) || 0; y = parseFloat(s.rowGap) || 0; if (!x && !y) continue;
      K = []; for (j = 0; j < e.children.length; j++) { c = getComputedStyle(e.children[j]); if (c.display !== "none" && c.position !== "absolute" && c.position !== "fixed") K.push(e.children[j]); }
      col = s.flexDirection.indexOf("column") === 0; var p1 = K[0], pn = K[K.length - 1], passe = !col && K.length > 1 && pn.offsetTop >= p1.offsetTop + p1.offsetHeight - 3; R.push([K, col ? 0 : x, y, col, s.flexWrap !== "nowrap" && passe]); }
    for (i = 0; i < R.length; i++) { K = R[i][0]; for (j = 0; j < K.length; j++) { c = K[j]; if (c.getAttribute("data-esp")) continue; var der = j === K.length - 1;
      if (R[i][3]) { if (!der) marge(c, "marginBottom", R[i][2]); } else { if (!der) marge(c, "marginRight", R[i][1]); if (R[i][4] && !der) marge(c, "marginBottom", Math.min(R[i][2], 6)); } } }
  }
  function marge(c, k, v) { var m = getComputedStyle(c)[k]; c.setAttribute("data-esp", "1"); if (v && m !== "auto") c.style[k] = (parseFloat(m) || 0) + v + "px"; }
  function depart() { if (!sansEspace()) return; document.documentElement.classList.add("ancien"); var t = 0; function bientot() { if (!t) t = requestAnimationFrame(function () { t = 0; poser(); }); }
    new MutationObserver(bientot).observe(document.body, { childList: true, subtree: true }); bientot(); }
  if (document.body) depart(); else document.addEventListener("DOMContentLoaded", depart);
})();
