/* Peu de pàgina comú a totes les pàgines. NO cal editar-lo per a afegir coses:
   el crèdit, el contacte i els enllaços extra (Instagram, telèfon…) es canvien a shared/site.js.
   Només cal incloure'l al final de cada pàgina: <script src="…/shared/footer.js"></script> */
(function(){
  var TXT={
    ca:{by:"Creat per",contact:"Contacte",legal:"Avís legal",priv:"Privacitat",cook:"Cookies",conf:"Configurar cookies"},
    es:{by:"Creado por",contact:"Contacto",legal:"Aviso legal",priv:"Privacidad",cook:"Cookies",conf:"Configurar cookies"},
    en:{by:"Created by",contact:"Contact",legal:"Legal notice",priv:"Privacy",cook:"Cookies",conf:"Cookie settings"}
  };
  var f=document.querySelector("footer")||document.body.appendChild(document.createElement("footer"));
  var root=SITE.base+"../",onLegal=/legal\.html$/.test(location.pathname),shown=false;
  function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt)e.textContent=txt;return e}
  function link(txt,href){var a=el("a","",txt);a.href=href;if(/^https?:/.test(href)){a.target="_blank";a.rel="noopener"}return a}
  function render(){
    var l=TXT[(document.documentElement.lang||"ca").slice(0,2)]||TXT.ca;
    f.textContent="";
    /* línia 1: crèdit, contacte i enllaços extra */
    var p1=el("p","links");
    p1.appendChild(el("span","",l.by+" "+SITE.author));
    var addr=SITE.contact.join("@"),c=el("span");
    if(shown)c.appendChild(link(addr,"mailto:"+addr));
    else{var b=el("button","linkbtn",l.contact);b.type="button";b.onclick=function(){shown=true;render()};c.appendChild(b)}
    p1.appendChild(c);
    (SITE.footerExtra||[]).forEach(function(x){p1.appendChild(x[1]?link(x[0],x[1]):el("span","",x[0]))});
    /* línia 2: qüestions legals */
    var p2=el("p","links"),page=onLegal?"":root+"legal.html";
    p2.appendChild(link(l.legal,page+"#avis-legal"));
    p2.appendChild(link(l.priv,page+"#privacitat"));
    p2.appendChild(link(l.cook,page+"#cookies"));
    var k=link(l.conf,"#");k.onclick=function(e){e.preventDefault();if(window.reopenCookies)reopenCookies()};p2.appendChild(k);
    f.appendChild(p1);f.appendChild(p2);
  }
  render();
  new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
})();
