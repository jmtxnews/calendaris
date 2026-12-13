# Calendari personalitzat

Web per a crear un calendari de paret de 12 fulls amb les fotografies pròpies. Funciona íntegrament al navegador, no necessita servidor i es pot publicar gratuïtament amb GitHub Pages.

**Idiomes:** [Català](#calendari-personalitzat) · [Castellano](#calendario-personalizado) · [English](#custom-calendar)

## Què fa

La persona usuària tria l'any, la mida del full (A4 o A3), la tipografia, el color i l'idioma del calendari (català, castellà o anglés), puja 12 fotografies, les enquadra i marca els dies que vol destacar: festes, aniversaris o festes locals, amb repetició anual opcional. El resultat és un PDF vertical amb una pàgina per mes, amb la foto damunt i la graella del mes davall, que es pot descarregar o enviar a una impremta per correu.

La interfície està disponible en català, castellà i anglés, amb un botó d'ajuda i un selector d'idioma a l'encapçalament. El color triat per al calendari també es reflecteix en la web.

## Com es fa servir

Les fotos es pugen de colp i s'assignen als mesos per ordre alfabètic de nom de fitxer. Des del llistat de fotos es pot canviar o esborrar la de cada mes, i damunt la previsualització s'arrossega la foto per a enquadrar-la i s'ajusta el zoom. Als mòbils cal activar primer el botó «Moure la foto amb el dit», perquè d'una altra manera la pàgina no es podria desplaçar.

La zona de la foto es pot ajustar a la secció «Mida i marges de la foto»: marge lateral (mínim 5 mm), marge superior (mínim 15 mm, pensat per a l'enquadernació) i alçada de la foto, que té un màxim perquè càpiga la graella del mes. Amb la mida per defecte, la mida recomanada de les fotos és d'almenys 2126 × 1754 px en A4 i 2628 × 2067 px en A3 (300 ppp en A4 i 250 ppp en A3). Les fotos d'una altra proporció es retallen per a omplir la zona i es poden enquadrar. Les fotos de mòbil o de càmera actuals ja hi arriben sobradament.

Per a marcar un dia, es fa clic en ell a la previsualització o es tria la data a la secció «Dies marcats». Els dies es guarden al navegador i es poden exportar i importar en format JSON, cosa útil per a reutilitzar-los l'any següent.

El botó «Envia a l'impressor» descarrega el PDF i obri el programa de correu amb l'assumpte i el missatge preparats. El fitxer s'ha d'adjuntar a mà, perquè una pàgina estàtica no pot afegir adjunts.

## Publicar-lo a GitHub Pages

1. Crea un repositori i puja-hi `index.html` i aquest `README.md`.
2. A **Settings → Pages**, tria la branca `main` i la carpeta `/ (root)`.
3. Després d'uns minuts, la web estarà disponible a `https://el-teu-usuari.github.io/el-teu-repositori/`.

## Personalització

Tot el que convé tocar és al principi del fitxer, sense haver de modificar el motor.

El bloc `CONFIG` de l'script conté l'adreça de l'impressor (`printerEmail`), el nom que apareix als crèdits (`author`), l'adreça del repositori per a les incidències (`repoUrl`), el contacte (`contact`, partit en dues parts perquè cap bot el puga recollir), les tipografies disponibles (`fonts`), les mides de full (`sizes`) i els colors dels tipus de dia (`types`). Els colors i la tipografia de la interfície són variables CSS al bloc `:root`. Els textos de la web i del calendari estan al diccionari `T`, un apartat per idioma, de manera que afegir-ne un de nou és copiar-ne un i traduir-lo. Per a posar un logo a l'encapçalament i una icona a la pestanya del navegador, puja els fitxers al repositori (al costat d'`index.html`) i indica'n el nom als camps `logo` i `favicon` de `CONFIG`; mentre estiguen buits, no es mostra res. El logo funciona millor amb fons transparent, perquè l'encapçalament canvia de color.

## Festius i textos dels dies

A la secció «Festius» es poden marcar els festius oficials de la Comunitat Valenciana, que apareixen amb el número en negreta, com els diumenges. Les dades són al fitxer `festius.json`, que ara conté el 2027 segons el BOE del 13 d'octubre de 2026. Cada octubre, quan isca la resolució de l'any següent, cal afegir-hi un bloc nou dins de `years` (les dates són MM-DD) i, si es vol afegir una altra comunitat, una entrada a `regions` i el seu llistat. Els festius locals de cada municipi no hi són: s'han de marcar a mà com a «Festa local». El text d'un dia marcat es parteix en dues línies i la lletra s'adapta; si és massa llarg, es retalla amb punts suspensius, i el comptador del camp d'entrada ho avisa.

## Privadesa

Les fotos no es pugen a cap servidor: es processen al dispositiu de la persona usuària i es descarten en tancar la pàgina. Al navegador només es guarden les preferències (any, mida, tipografia, color, idiomes) i els dies marcats. Les tipografies es carreguen des de Google Fonts.

## Limitacions conegudes

- Les fotos en format HEIC (iPhone) poden no llegir-se en alguns navegadors; en eixe cas, cal convertir-les a JPG o PNG.
- Generar un PDF en A3 amb fotos molt grans pot ser pesat per a mòbils antics. La resolució és de 300 ppp en A4 i 250 ppp en A3.
- L'enviament a l'impressor és manual (descàrrega i correu). Un enviament directe requeriria un servei al servidor.

## Errades i propostes

Si trobes una errada o tens una proposta de millora, pots obrir una incidència a la pestanya **Issues** del repositori. També pots escriure al contacte que apareix al peu de la web.

## Llicència

[Creative Commons Reconeixement-NoComercial-CompartirIgual 4.0 (CC BY-NC-SA 4.0)](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.ca). Pots copiar, adaptar i redistribuir l'obra citant-ne l'autoria, sense finalitats comercials i mantenint la mateixa llicència.

## Crèdits

Creat per A. Gisbert, amb l'ajuda de Claude (Anthropic). Generació de PDF amb [jsPDF](https://github.com/parallax/jsPDF); tipografies de [Google Fonts](https://fonts.google.com).

---

# Calendario personalizado

Web para crear un calendario de pared de 12 hojas con fotografías propias. Funciona por completo en el navegador, no necesita servidor y puede publicarse gratis con GitHub Pages.

Se elige el año, el tamaño (A4 o A3), la tipografía, el color y el idioma del calendario (catalán, castellano o inglés); se suben 12 fotos, se encuadran y se marcan los días destacados (fiestas, cumpleaños, fiestas locales, con repetición anual opcional). El resultado es un PDF vertical con una página por mes, que se puede descargar o enviar a una imprenta por correo. La interfaz está en catalán, castellano e inglés, con botón de ayuda y selector de idioma en la cabecera.

Las fotos se asignan a los meses por orden de nombre de archivo y pueden cambiarse o borrarse desde el listado. El tamaño de la foto y los márgenes (mínimo 5 mm a los lados y 15 mm arriba, para la encuadernación) son ajustables. Con el tamaño por defecto, se recomiendan al menos 2126 × 1754 px en A4 y 2628 × 2067 px en A3. En el móvil hay que activar antes el botón «Mover la foto con el dedo» para encuadrar. El botón «Enviar a la imprenta» descarga el PDF y abre el correo con el mensaje preparado; el archivo hay que adjuntarlo a mano.

Para publicarlo: sube `index.html` a un repositorio y activa GitHub Pages en **Settings → Pages** (rama `main`, carpeta raíz). Todo lo personalizable está al principio del archivo: el bloque `CONFIG` (correo de la imprenta, autoría, repositorio, contacto, tipografías, tamaños, tipos de día), las variables CSS de `:root` y el diccionario de textos `T`. Para poner un logo en la cabecera y un icono en la pestaña del navegador, sube los archivos al repositorio (junto a `index.html`) e indica su nombre en los campos `logo` y `favicon` de `CONFIG`; mientras estén vacíos, no se muestra nada. El logo funciona mejor con fondo transparente, porque la cabecera cambia de color. Los festivos oficiales de la Comunitat Valenciana (BOE) están en `festius.json` y se marcan con el número en negrita; hay que añadir cada año el bloque del año siguiente. Los festivos locales se marcan a mano. El texto de los días marcados se parte en dos líneas y se avisa si es demasiado largo.

Las fotos nunca se suben a ningún servidor. Limitaciones: las fotos HEIC pueden no leerse en algunos navegadores y el PDF en A3 puede ser pesado en móviles antiguos. Para errores y propuestas, abre una incidencia en **Issues** o usa el contacto del pie de página.

Licencia: [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es). Creado por A. Gisbert, con la ayuda de Claude (Anthropic).

---

# Custom calendar

A web tool for making a 12-page wall calendar with your own photos. It runs entirely in the browser, needs no server and can be published for free with GitHub Pages.

Choose the year, size (A4 or A3), typeface, color and calendar language (Catalan, Spanish or English), upload 12 photos, frame them and mark the days you want to highlight (holidays, birthdays, local holidays, with optional yearly repeat). The result is a portrait PDF with one page per month, which you can download or email to a printer. The interface is available in Catalan, Spanish and English, with a help button and a language selector in the header.

Photos are assigned to the months in filename order and can be replaced or deleted from the list. The photo size and margins are adjustable (minimum 5 mm at the sides and 15 mm at the top, for binding). At the default size, at least 2126 × 1754 px for A4 and 2628 × 2067 px for A3 are recommended. On a phone, turn on “Move the photo with your finger” before framing. The “Send to the printer” button downloads the PDF and opens your email app with the message ready; you have to attach the file yourself.

To publish it: put `index.html` in a repository and enable GitHub Pages under **Settings → Pages** (branch `main`, root folder). Everything customizable is at the top of the file: the `CONFIG` block (printer email, author, repository, contact, typefaces, sizes, day types), the CSS variables in `:root` and the text dictionary `T`. To add a logo to the header and an icon to the browser tab, upload the files to the repository (next to `index.html`) and set their names in the `logo` and `favicon` fields of `CONFIG`; while they are empty, nothing is shown. A logo with a transparent background works best, because the header changes color. The official holidays of the Comunitat Valenciana (BOE) are in `festius.json` and are marked with the number in bold; the next year's block has to be added every year. Local holidays are marked by hand. The text of marked days is split into two lines and a warning appears if it is too long.

Photos are never uploaded to a server. Known limits: HEIC photos may not load in some browsers, and A3 PDFs can be heavy on older phones. For bugs and suggestions, open an issue under **Issues** or use the contact in the page footer.

License: [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.en). Created by A. Gisbert, with the help of Claude (Anthropic).
