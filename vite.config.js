import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { readdir, readFile, unlink, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import sharp from 'sharp'

// Images in the source are kept at full size, as PNG and JPEG, for editing.
// The built copy gets them resized to what the game can show and converted to
// WebP, which is a tenth of the size or less for these photographs: a 1.6 MB
// member photo becomes about 30 KB. A photo on a card is at most about 470px
// tall, twice that on a sharp screen.
const LARGEST = [
  // The unread mark beside a document's title.
  [/^ink-/, 256],
  // The hint's brush circle, shown about 96px wide.
  [/^enso-/, 400],
  // The paper behind the opening letter.
  [/^white-sheet-folded-paper-texture/, 1800],
  // Document images, opened large: see documentImage below.
  [name => documentImage(name), 1600],
  // Everything else bundled from src: member photos, zodiac signs, textures.
  [/./, 1000],
]

// The images documents and the timeline name in their text, as
// ./assets/<file>, read from the constants at build time. A built image is one
// of them if its name is that file's name with Vite's hash added.
const documentStems = new Set()
const documentImage = name =>
  [...documentStems].some(stem =>
    new RegExp(`^${stem.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}-[\\w-]{8}\\.(png|jpe?g)$`, 'i').test(name),
  )

async function readDocumentImages() {
  for (const file of ['main.js', 'reports.js', 'timeline.js']) {
    const text = await readFile(join('src', 'constants', file), 'utf8')
    for (const [, stem] of text.matchAll(/\.\/assets\/([\w.-]+?)\.(?:png|jpe?g)/gi)) {
      documentStems.add(stem)
      // and its Chinese version, if it has one (utils/imageUrl)
      documentStems.add(`${stem}-zh`)
    }
  }
}

function shrinkImages() {
  let outDir
  return {
    name: 'shrink-images',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir
    },
    async closeBundle() {
      await readDocumentImages()
      const folder = join(outDir, 'assets')
      const renamed = []
      let before = 0
      let after = 0
      for (const name of await readdir(folder)) {
        if (!/\.(png|jpe?g)$/i.test(name)) continue
        const path = join(folder, name)
        const original = await readFile(path)
        const largest = LARGEST.find(([rule]) =>
          typeof rule === 'function' ? rule(name) : rule.test(name),
        )[1]
        const webp = await sharp(original)
          .resize({
            width: largest,
            height: largest,
            fit: 'inside',
            withoutEnlargement: true,
          })
          .webp({ quality: 82 })
          .toBuffer()
        const webpName = name.replace(/\.(png|jpe?g)$/i, '.webp')
        await writeFile(join(folder, webpName), webp)
        await unlink(path)
        renamed.push([name, webpName])
        before += original.length
        after += webp.length
      }
      // Point the code, styles and page at the new files.
      const escape = text => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      const files = [join(outDir, 'index.html')]
      for (const name of await readdir(folder)) {
        if (/\.(js|css)$/.test(name)) files.push(join(folder, name))
      }
      for (const file of files) {
        const text = await readFile(file, 'utf8')
        let changed = text
        for (const [from, to] of renamed) {
          changed = changed.replace(
            new RegExp(`(?<=[/"'(\`])${escape(from)}`, 'g'),
            to,
          )
        }
        if (changed !== text) await writeFile(file, changed)
      }
      const mb = bytes => (bytes / 1024 / 1024).toFixed(1)
      console.log(
        `shrink-images: ${renamed.length} images, ${mb(before)} MB to ${mb(after)} MB`,
      )
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), shrinkImages()],
  base: './',
})
