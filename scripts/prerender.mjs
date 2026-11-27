// Writes the rendered page into dist/index.html, so the first response already holds every section's text for
// search engines, link previews and visitors without script. The client then hydrates it.
import { readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'

let template = await readFile('dist/index.html', 'utf8')

// The hero's splash waits for the display face, so fetch it with the page instead of after the stylesheet
const inter = (await readdir('dist/assets')).find(name => /^inter-latin-900-normal-.*\.woff2$/.test(name))
if (inter) {
  template = template.replace('</head>', `<link rel="preload" href="/assets/${inter}" as="font" type="font/woff2" crossorigin>\n</head>`)
}

const { render } = await import(pathToFileURL(resolve('dist-ssr/entry-server.js')).href)
const html = template.replace('<!--app-->', render())

if (html === template) throw new Error('prerender: the <!--app--> marker was not found in dist/index.html')

await writeFile('dist/index.html', html)
await rm('dist-ssr', { recursive: true, force: true })
console.log(`prerender: dist/index.html is ${(html.length / 1024).toFixed(1)} KB with the page inlined${inter ? ', display face preloaded' : ''}`)
