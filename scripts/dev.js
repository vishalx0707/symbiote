import { createServer } from 'node:http'
import { createReadStream, statSync } from 'node:fs'
import { files } from './files.js'

const port = Number(process.env.PORT || 3000)
createServer((req, res) => {
  const path = req.url.split('?')[0]
  const file = path === '/' ? 'index.html' : path.slice(1)
  if (!['GET', 'HEAD'].includes(req.method) || !Object.hasOwn(files, file)) {
    return res.writeHead(404).end()
  }

  const url = new URL('../' + file, import.meta.url)
  let size
  try {
    size = statSync(url).size
  } catch {
    return res.writeHead(404).end()
  }
  // Support seeking and mobile video playback.
  const range = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range || '')
  const start = range ? Number(range[1]) : 0
  const end = range?.[2] ? Math.min(Number(range[2]), size - 1) : size - 1
  if (start > end) return res.writeHead(416, { 'Content-Range': 'bytes */' + size }).end()
  if (range) res.setHeader('Content-Range', `bytes ${start}-${end}/${size}`)
  res.writeHead(range ? 206 : 200, {
    'Content-Type': files[file],
    'Cache-Control': 'no-store',
    'Accept-Ranges': 'bytes',
    'Content-Length': end - start + 1,
  })
  if (req.method === 'HEAD') return res.end()
  const stream = createReadStream(url, { start, end })
  res.on('close', () => stream.destroy())
  stream.on('error', () => res.destroy()).pipe(res)
}).listen(port, '127.0.0.1', () => console.log(`Symbiote at http://127.0.0.1:${port}`))
