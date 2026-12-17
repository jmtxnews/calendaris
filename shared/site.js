/* Dades comunes a tot el lloc (portal, paret i sobretaula): canvia-les ací una sola vegada */
const SITE={
  base:document.currentScript.src.replace(/[^/]*$/,""),   // carpeta shared/ (logo, icona i festius.json)
  printerEmail:"impressor@exemple.com",
  author:"A. Gisbert",
  repoUrl:"https://github.com/jmtxnews/calendari",        // canvia-ho pel teu repo
  contact:["correu","exemple.com"],                       // adreça partida en dues parts: només es mostra en fer clic
  logo:"",      // logo de l'encapçalament: nom del fitxer dins de shared/ (p. ex. "logo.png"); buit = no es mostra
  favicon:""    // icona de la pestanya: nom del fitxer dins de shared/ (p. ex. "favicon.png"); buit = la per defecte
};
