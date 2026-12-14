import fs from 'node:fs/promises'
import sharp from 'sharp'
import { fileURLToPath } from 'node:url'

const images = new URL('../public/images/', import.meta.url)
const original = new URL('silug-trailer.jpg', images)
const widths = [480, 800, 1200, 1600]
const source = await fs.readFile(original)
const metadata = await sharp(source).metadata()
console.log(`Trailer source: ${metadata.width} × ${metadata.height}, ${Math.round(source.length / 1024)} KB`)
for (const width of widths) {
  await Promise.all([
    sharp(source).resize({ width, withoutEnlargement: true }).webp({ quality: 78, effort: 5 }).toFile(fileURLToPath(new URL(`silug-trailer-${width}.webp`, images))),
    sharp(source).resize({ width, withoutEnlargement: true }).avif({ quality: 48, effort: 4 }).toFile(fileURLToPath(new URL(`silug-trailer-${width}.avif`, images))),
  ])
}
const logo = await fs.readFile(new URL('silug-logo.png', images))
const shareCopy = {
  fr: ['Votre remorque.', 'Votre tranquillité.', 'Protection active'],
  en: ['Your trailer.', 'Your peace of mind.', 'Active protection'],
  es: ['Tu remolque.', 'Tu tranquilidad.', 'Protección activa'],
}
for (const [locale, text] of Object.entries(shareCopy)) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <rect width="1200" height="630" fill="#e9edf0"/>
    <image x="55" y="45" width="230" height="90" href="data:image/png;base64,${logo.toString('base64')}"/>
    <g font-family="Arial, Helvetica, sans-serif">
      <text x="60" y="218" fill="#b93d17" font-size="19" font-weight="700" letter-spacing="3">SILUG XP</text>
      <text x="55" y="308" fill="#1b2838" font-size="53" font-weight="700">${text[0]}</text>
      <text x="55" y="380" fill="#ce481f" font-size="53" font-weight="700">${text[1]}</text>
      <text x="60" y="465" fill="#536171" font-size="24">GPS + LTE · ${text[2]}</text>
      <text x="60" y="570" fill="#1b2838" font-size="20">silugsystem.com</text>
    </g>
    <rect x="655" width="545" height="630" fill="#1b2838"/>
  </svg>`
  const photo = await sharp(source).resize(545, 630, { fit: 'cover', position: 'centre' }).toBuffer()
  const output = await sharp(Buffer.from(svg)).composite([{ input: photo, left: 655, top: 0 }]).jpeg({ quality: 86, mozjpeg: true }).toBuffer()
  await fs.writeFile(new URL(`og-silug-${locale}.jpg`, images), output)
}
for (const name of await fs.readdir(images)) {
  if (/silug-trailer-480|silug-trailer-1200|og-silug/.test(name)) {
    const stat = await fs.stat(new URL(name, images))
    console.log(`${name}: ${Math.round(stat.size / 1024)} KB`)
  }
}
