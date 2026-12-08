// Génère toutes les icônes de la PWA à partir du logo (la bobine de cinéma).
// À relancer après une modification du logo avec :  npm run icons
// sharp (installé avec npm install -D sharp) transforme un dessin SVG en image PNG.
import sharp from 'sharp'
import { mkdirSync } from 'node:fs'

const FOLDER = 'public/images/icons'
const SIZES = [72, 96, 128, 144, 152, 192, 384, 512] // les tailles vues au cours

// Le logo sur un fond noir carré. zoom = la place prise par la bobine (1 = toute l'icône).
function iconSvg(zoom) {
  return `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
      <rect width="32" height="32" fill="#000000"/>
      <g transform="translate(16 16) scale(${zoom}) translate(-16 -16)">
        <circle cx="16" cy="16" r="15" fill="#f2b33d"/>
        <g fill="#000000">
          <circle cx="16" cy="8" r="3.4"/>
          <circle cx="23.6" cy="13.5" r="3.4"/>
          <circle cx="20.7" cy="22.5" r="3.4"/>
          <circle cx="11.3" cy="22.5" r="3.4"/>
          <circle cx="8.4" cy="13.5" r="3.4"/>
          <circle cx="16" cy="16" r="1.6"/>
        </g>
      </g>
    </svg>`
}

// Crée un PNG carré de « size » pixels à partir du SVG
function makePng(svg, size, fileName) {
  return sharp(Buffer.from(svg))
    .resize(size, size)
    .png()
    .toFile(`${FOLDER}/${fileName}`)
    .then(() => console.log('Créé :', fileName))
}

mkdirSync(FOLDER, { recursive: true }) // crée le dossier s'il n'existe pas encore

const tasks = SIZES.map((size) => makePng(iconSvg(0.84), size, `icon-${size}x${size}.png`))

// Icône « maskable » : Android peut la découper en rond ou en goutte.
// La bobine reste dans la zone de sécurité (le cercle central de 80 %), donc plus petite.
tasks.push(makePng(iconSvg(0.6), 512, 'icon-maskable-512x512.png'))

// Icône pour l'écran d'accueil de l'iPhone (iOS utilise 180 × 180)
tasks.push(makePng(iconSvg(0.84), 180, 'apple-touch-icon.png'))

Promise.all(tasks).then(() => console.log('Toutes les icônes sont dans', FOLDER))
