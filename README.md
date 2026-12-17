# Calendaris amb les teues fotos

Web per a crear calendaris amb fotos pròpies i descarregar-los en PDF o enviar-los a l'impressor.

- `paret/`: calendari de paret, 12 fotos, A4 o A3.
- `sobretaula/`: calendari de sobretaula, portada de text + 12 fotos, en 20×20 o 23×10 cm
  (mida de la fulla completa; 1 cm de dalt queda lliure per a l'enquadernació).
- `index.html`: portal que deriva a cada calendari.

## Estructura

```
index.html            portal
legal.html            avís legal, privacitat, cookies i condicions de venda (completa els camps en groc)
shared/
  app.css             disseny comú (tema, formularis, portal)
  site.js             dades comunes: correu de l'impressor, autor, repo, contacte, logo i icona
  i18n.js             textos comuns en català, castellà i anglés
  flags.js            banderes del selector d'idioma
  consent.js          bàner de cookies i analítica (GA4 i Clarity)
  home.js             botó «Inici» per a tornar al portal (s’inclou a paret i sobretaula)
  festius.json        festius oficials (el teu, mogut ací)
paret/index.html      calendari de paret (motor propi)
sobretaula/
  index.html          calendari de sobretaula (motor propi)
  textos.js           textos propis del sobretaula
```

## Què cal fer en pujar-ho al repositori

1. Mou `festius.json` a `shared/` i `legal.html` a l'arrel (si no hi és ja).
2. Si tens logo o icona, posa'ls a `shared/` i escriu-ne el nom a `shared/site.js` (`logo`, `favicon`).
3. Revisa `shared/site.js`: el correu de l'impressor i el de contacte encara són d'exemple.

## On es canvia cada cosa

- Colors i tipografia de la pàgina: `shared/app.css` (bloc «TEMA»).
- Correu, autor, repo, logo: `shared/site.js`.
- Formats del sobretaula (mides, marges, mida de la lletra): `CONFIG` a `sobretaula/index.html`.
- Marge d'enquadernació del sobretaula: `bindingTop` (10 mm, fix).
