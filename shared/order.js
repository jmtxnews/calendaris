/* Formulari de comanda comú als dos calendaris.
   Si SITE.orderUrl està buit (site.js), no fa res i es manté l'enviament antic (descàrrega del PDF + correu).
   Ús des d'una pàgina:  Order.open({product, year, lang, getPdf: async()=>Blob, fallback: ()=>…}) */
(function(){
  var TXT={
    ca:{title:"Encarrega el teu calendari",intro:"Omple les teues dades i ens farem càrrec del calendari. Abans de començar la producció et confirmarem per escrit el preu i el termini.",nom:"Nom i cognoms",tel:"Telèfon",cor:"Correu electrònic",cop:"Còpies",ent:"Lliurament",rec:"Recollida",env:"Enviament a domicili",adr:"Adreça d'enviament",com:"Comentaris (opcional)",accA:"He llegit i accepte les ",cond:"condicions de venda",accB:" i la ",priv:"política de privacitat",send:"Envia la comanda",cancel:"Cancel·la",close:"Tanca",prep:"Preparant el PDF…",sending:"Enviant el calendari…",okTitle:"Comanda enviada",ok:function(id,m){return"El número de la teua comanda és "+id+". T'hem enviat una confirmació a "+m+". Ens posarem en contacte amb tu per a confirmar el preu i el termini."},errTitle:"No hem pogut enviar la comanda",eGen:"Hi ha hagut un problema amb la connexió o amb el servidor.",eBig:"El calendari pesa massa per a enviar-lo des del formulari.",eMany:"Has fet massa intents seguits. Espera una estona i torna-ho a provar.",eMail:"No s'ha pogut avisar l'empresa, així que la comanda no s'ha enviat.",eField:"Revisa les dades del formulari.",retry:"Torna-ho a provar",viaMail:"Descarrega el PDF i envia'l per correu"},
    es:{title:"Encarga tu calendario",intro:"Rellena tus datos y nos haremos cargo del calendario. Antes de empezar la producción te confirmaremos por escrito el precio y el plazo.",nom:"Nombre y apellidos",tel:"Teléfono",cor:"Correo electrónico",cop:"Copias",ent:"Entrega",rec:"Recogida",env:"Envío a domicilio",adr:"Dirección de envío",com:"Comentarios (opcional)",accA:"He leído y acepto las ",cond:"condiciones de venta",accB:" y la ",priv:"política de privacidad",send:"Enviar el pedido",cancel:"Cancelar",close:"Cerrar",prep:"Preparando el PDF…",sending:"Enviando el calendario…",okTitle:"Pedido enviado",ok:function(id,m){return"El número de tu pedido es "+id+". Te hemos enviado una confirmación a "+m+". Nos pondremos en contacto contigo para confirmar el precio y el plazo."},errTitle:"No hemos podido enviar el pedido",eGen:"Ha habido un problema con la conexión o con el servidor.",eBig:"El calendario pesa demasiado para enviarlo desde el formulario.",eMany:"Has hecho demasiados intentos seguidos. Espera un rato y vuelve a probar.",eMail:"No se ha podido avisar a la empresa, así que el pedido no se ha enviado.",eField:"Revisa los datos del formulario.",retry:"Volver a intentarlo",viaMail:"Descargar el PDF y enviarlo por correo"},
    en:{title:"Order your calendar",intro:"Fill in your details and we will take care of your calendar. Before production starts we will confirm the price and the delivery time in writing.",nom:"Full name",tel:"Phone",cor:"Email",cop:"Copies",ent:"Delivery",rec:"Pick-up",env:"Home delivery",adr:"Delivery address",com:"Comments (optional)",accA:"I have read and accept the ",cond:"terms of sale",accB:" and the ",priv:"privacy policy",send:"Send the order",cancel:"Cancel",close:"Close",prep:"Preparing the PDF…",sending:"Sending the calendar…",okTitle:"Order sent",ok:function(id,m){return"Your order number is "+id+". We have sent a confirmation to "+m+". We will contact you to confirm the price and the delivery time."},errTitle:"We could not send the order",eGen:"There was a problem with the connection or the server.",eBig:"The calendar is too large to send from the form.",eMany:"Too many attempts in a row. Please wait a while and try again.",eMail:"The company could not be notified, so the order was not sent.",eField:"Please check the form details.",retry:"Try again",viaMail:"Download the PDF and send it by email"}
  };
  var dlg,o,openedAt=0,busy=false,I={};
  function L(){var l=(document.documentElement.lang||"ca").slice(0,2);return TXT[l]||TXT.ca}
  function lang(){var l=(document.documentElement.lang||"ca").slice(0,2);return TXT[l]?l:"ca"}
  function track(n,p){try{if(typeof window.gtag==="function")window.gtag("event",n,p||{})}catch(e){}}
  function $(id){return dlg.querySelector("#o-"+id)}
  function build(){
    if(dlg)return;
    dlg=document.createElement("dialog");dlg.className="order";dlg.setAttribute("aria-labelledby","o-title");
    dlg.innerHTML='<h2 id="o-title"></h2><form id="o-form"><div id="o-v-form">'
     +'<p id="o-intro" class="hint"></p>'
     +'<label><span id="o-l-nom"></span><input type="text" id="o-nom" maxlength="100" required autocomplete="name"></label>'
     +'<div class="o-row"><label><span id="o-l-tel"></span><input type="tel" id="o-tel" maxlength="25" required autocomplete="tel" pattern="[0-9 +().\\-]{6,25}"></label>'
     +'<label><span id="o-l-cor"></span><input type="email" id="o-cor" maxlength="120" required autocomplete="email"></label></div>'
     +'<label><span id="o-l-cop"></span><input type="number" id="o-cop" min="1" max="500" value="1" required></label>'
     +'<fieldset class="o-ent"><legend id="o-l-ent"></legend><label class="inline"><input type="radio" name="o-ent" value="recollida" checked><span id="o-l-rec"></span></label><label class="inline"><input type="radio" name="o-ent" value="enviament"><span id="o-l-env"></span></label></fieldset>'
     +'<label id="o-w-adr" hidden><span id="o-l-adr"></span><textarea id="o-adr" maxlength="300" rows="2"></textarea></label>'
     +'<label><span id="o-l-com"></span><textarea id="o-com" maxlength="1000" rows="3"></textarea></label>'
     +'<div class="o-hp" aria-hidden="true"><label>Web <input type="text" id="o-hp" tabindex="-1" autocomplete="off"></label></div>'
     +'<label class="inline o-acc"><input type="checkbox" id="o-acc" required><span><span id="o-acc-a"></span><a id="o-lnk-c" target="_blank" rel="noopener"></a><span id="o-acc-b"></span><a id="o-lnk-p" target="_blank" rel="noopener"></a>.</span></label>'
     +'<progress id="o-prog" max="100" hidden></progress><p id="o-status" role="status" aria-live="polite" class="hint"></p>'
     +'<div class="o-actions"><button type="submit" id="o-send"></button><button type="button" class="alt" id="o-cancel"></button></div></div>'
     +'<div id="o-v-ok" hidden><p id="o-ok-t"></p><div class="o-actions"><button type="button" id="o-close"></button></div></div>'
     +'<div id="o-v-err" hidden><p id="o-err-t"></p><div class="o-actions"><button type="button" id="o-retry"></button><button type="button" class="alt" id="o-mail"></button></div></div>'
     +'</form>';
    document.body.appendChild(dlg);
    var f=dlg.querySelector("#o-form");
    f.addEventListener("submit",function(e){e.preventDefault();if(!busy)send()});
    dlg.querySelectorAll('input[name="o-ent"]').forEach(function(r){r.addEventListener("change",toggleAdr)});
    $("cancel").onclick=function(){if(!busy)dlg.close()};
    $("close").onclick=function(){dlg.close()};
    $("retry").onclick=function(){view("form")};
    $("mail").onclick=function(){track("order_fallback",{product:o.product});dlg.close();o.fallback()};
    dlg.addEventListener("cancel",function(e){if(busy)e.preventDefault()});
  }
  function toggleAdr(){var env=dlg.querySelector('input[name="o-ent"]:checked').value==="enviament";$("w-adr").hidden=!env;$("adr").required=env}
  function view(v){["form","ok","err"].forEach(function(k){$("v-"+k).hidden=(k!==v)});$("title").textContent=v==="ok"?L().okTitle:v==="err"?L().errTitle:L().title}
  function texts(){
    var t=L(),root=SITE.base+"../legal.html";
    [["intro","intro"],["l-nom","nom"],["l-tel","tel"],["l-cor","cor"],["l-cop","cop"],["l-ent","ent"],["l-rec","rec"],["l-env","env"],["l-adr","adr"],["l-com","com"],["acc-a","accA"],["lnk-c","cond"],["acc-b","accB"],["lnk-p","priv"],["send","send"],["cancel","cancel"],["close","close"],["retry","retry"],["mail","viaMail"]].forEach(function(p){$(p[0]).textContent=t[p[1]]});
    $("lnk-c").href=root+"#condicions";$("lnk-p").href=root+"#privacitat";
  }
  function status(s,p){$("status").textContent=s||"";$("prog").hidden=(p==null);if(p!=null)$("prog").value=p}
  function setBusy(b){busy=b;["send","cancel"].forEach(function(k){$(k).disabled=b})}
  function upload(fd){return new Promise(function(res,rej){
    if(SITE.orderUrl==="prova"){setTimeout(function(){res({ok:true,id:"C-PROVA-000000"})},900);return}   /* mode de prova: no envia res */
    var x=new XMLHttpRequest();x.open("POST",SITE.orderUrl);x.timeout=300000;
    x.upload.onprogress=function(e){if(e.lengthComputable){var p=Math.round(e.loaded*100/e.total);status(L().sending+" "+p+" %",p)}};
    x.onload=function(){var j=null;try{j=JSON.parse(x.responseText)}catch(e){}if(x.status===200&&j&&j.ok)res(j);else rej({code:(j&&j.error)||("http"+x.status)})};
    x.onerror=function(){rej({code:"xarxa"})};x.ontimeout=function(){rej({code:"temps"})};
    x.send(fd);
  })}
  function send(){
    var t=L(),ent=dlg.querySelector('input[name="o-ent"]:checked').value,mail=$("cor").value.trim();
    setBusy(true);status(t.prep);track("order_submit",{product:o.product});
    Promise.resolve().then(function(){return o.getPdf()}).then(function(blob){
      var fd=new FormData();
      fd.append("nom",$("nom").value.trim());fd.append("telefon",$("tel").value.trim());fd.append("correu",mail);
      fd.append("copies",$("cop").value);fd.append("lliurament",ent);fd.append("adreca",ent==="enviament"?$("adr").value.trim():"");
      fd.append("comentaris",$("com").value.trim());fd.append("acceptat",$("acc").checked?"1":"0");
      fd.append("producte",o.product);fd.append("any",String(o.year));fd.append("idioma",lang());
      fd.append("web",$("hp").value);fd.append("segons",String(Math.round((Date.now()-openedAt)/1000)));
      fd.append("pdf",blob,"calendari.pdf");
      status(t.sending,0);return upload(fd);
    }).then(function(j){
      setBusy(false);track("order_success",{product:o.product});
      $("ok-t").textContent=t.ok(j.id,mail);view("ok");
    }).catch(function(err){
      setBusy(false);var c=(err&&err.code)||"generic";track("order_error",{code:c,product:o.product});
      var m=c==="massa_gran"?t.eBig:c==="massa_intents"?t.eMany:c==="correu"?t.eMail:/^(nom|telefon|correu_invalid|adreca|copies|lliurament|condicions)$/.test(c)?t.eField:t.eGen;
      $("err-t").textContent=m;status("");view("err");
    });
  }
  window.Order={
    track:track,
    open:function(opts){
      if(!SITE.orderUrl){opts.fallback();return}   /* sense servidor configurat: flux antic */
      o=opts;build();texts();toggleAdr();status("");setBusy(false);view("form");
      openedAt=Date.now();track("order_open",{product:o.product});dlg.showModal();
    }
  };
})();
