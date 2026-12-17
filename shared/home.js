/* Botó «Inici» a l'encapçalament per a tornar al portal. Només cal incloure aquest script al final de la pàgina:
   <script src="../shared/home.js"></script>  (porta els seus propis estils i s'adapta a l'idioma de la web) */
(function(){
  var L={ca:"Inici",es:"Inicio",en:"Home"};
  var st=document.createElement("style");
  st.textContent=".homebtn{display:inline-flex;align-items:center;gap:6px;padding:6px 10px;border:1px solid currentColor;border-radius:4px;color:inherit;text-decoration:none;font-weight:700;font-size:.9rem;white-space:nowrap}.homebtn:hover{background:#ffffff26}.homebtn:focus-visible{outline:3px solid #f0a020;outline-offset:2px}";
  document.head.appendChild(st);
  var a=document.createElement("a");a.className="homebtn";a.href="../";
  a.innerHTML='<span aria-hidden="true">←</span><span></span>';
  var h=document.querySelector("header"),b=h&&h.querySelector(".brand");
  if(b)b.insertBefore(a,b.firstChild);else if(h)h.insertBefore(a,h.firstChild);else return;
  function set(){var l=(document.documentElement.lang||"ca").slice(0,2),s=L[l]||L.ca;a.lastChild.textContent=s;a.title=s;a.setAttribute("aria-label",s)}
  set();new MutationObserver(set).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
})();
