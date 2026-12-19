/* Dades comunes a tot el lloc (portal, paret i sobretaula): canvia-les ací una sola vegada */
const SITE={
  base:document.currentScript.src.replace(/[^/]*$/,""),   // carpeta shared/ (logo, icona i festius.json)
  printerEmail:"impressor@exemple.com",
  author:"A. Gisbert",
  repoUrl:"https://github.com/jmtxnews/calendari",        // canvia-ho pel teu repo
  contact:["correu","exemple.com"],                       // adreça partida en dues parts: només es mostra en fer clic
  /* PEU DE PÀGINA. «Creat per <author>» i el botó de contacte surten sempre. Per a afegir més coses a eixa línia
     (Instagram, telèfon, web…) descomenta o afig elements a footerExtra. Cada element és ["text", "enllaç"]:
     l'enllaç pot ser una web (https://…), un telèfon (tel:+34600000000), un correu (mailto:…) o "" per a mostrar només text. */
  footerExtra:[
    // ["Instagram","https://www.instagram.com/el_teu_compte"],
    // ["600 000 000","tel:+34600000000"],
  ],
  /* Adreça del servidor de comandes (el comanda.php del teu allotjament). Mentre estiga buida, el botó d'encàrrec
     descarrega el PDF i obri el correu, com abans. Exemple: "https://exemple.com/comandes/comanda.php" */
  orderUrl:"prova",
  logo:"",      // logo de l'encapçalament: nom del fitxer dins de shared/ (p. ex. "logo.png"); buit = no es mostra
  favicon:""    // icona de la pestanya: nom del fitxer dins de shared/ (p. ex. "favicon.png"); buit = la per defecte
};
