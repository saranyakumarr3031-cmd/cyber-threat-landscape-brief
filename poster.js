import { posterItems, posterMessage } from '../data/content'

const W = 1200
const H = 1500

function drawPoster() {
  const c = document.createElement('canvas')
  c.width = W
  c.height = H
  const x = c.getContext('2d')

  const bg = x.createLinearGradient(0, 0, 0, H)
  bg.addColorStop(0, '#0f1b3d'); bg.addColorStop(0.5, '#050816'); bg.addColorStop(1, '#1a0b3b')
  x.fillStyle = bg; x.fillRect(0, 0, W, H)

  const glow = (cx, cy, r, color) => {
    const g = x.createRadialGradient(cx, cy, 0, cx, cy, r)
    g.addColorStop(0, color); g.addColorStop(1, 'rgba(0,0,0,0)')
    x.fillStyle = g; x.fillRect(0, 0, W, H)
  }
  glow(1100, 80, 500, 'rgba(34,211,238,.25)')
  glow(100, 1450, 550, 'rgba(168,85,247,.3)')

  x.strokeStyle = 'rgba(34,211,238,.6)'; x.lineWidth = 4
  x.beginPath(); x.roundRect(30, 30, W - 60, H - 60, 40); x.stroke()

  // shield
  const sg = x.createLinearGradient(520, 70, 680, 270)
  sg.addColorStop(0, '#22d3ee'); sg.addColorStop(1, '#a855f7')
  x.fillStyle = sg
  x.beginPath()
  x.moveTo(600, 70); x.lineTo(700, 110); x.lineTo(700, 190)
  x.quadraticCurveTo(700, 250, 600, 290)
  x.quadraticCurveTo(500, 250, 500, 190); x.lineTo(500, 110); x.closePath(); x.fill()
  x.strokeStyle = '#0a1128'; x.lineWidth = 16; x.lineCap = 'round'; x.lineJoin = 'round'
  x.beginPath(); x.moveTo(555, 185); x.lineTo(590, 220); x.lineTo(650, 150); x.stroke()

  x.textAlign = 'center'; x.textBaseline = 'alphabetic'
  const tg = x.createLinearGradient(100, 0, 1100, 0)
  tg.addColorStop(0, '#60a5fa'); tg.addColorStop(0.5, '#67e8f9'); tg.addColorStop(1, '#c084fc')
  x.fillStyle = tg; x.font = '900 82px Inter, Arial, sans-serif'
  x.fillText('THINK BEFORE', 600, 400)
  x.fillText('YOU CLICK!', 600, 495)

  posterItems.forEach((item, i) => {
    const y = 560 + i * 100
    x.fillStyle = 'rgba(255,255,255,.07)'; x.strokeStyle = 'rgba(255,255,255,.15)'; x.lineWidth = 2
    x.beginPath(); x.roundRect(110, y, 980, 80, 20); x.fill(); x.stroke()
    const cg = x.createLinearGradient(130, y, 190, y + 60)
    cg.addColorStop(0, '#22d3ee'); cg.addColorStop(1, '#a855f7')
    x.fillStyle = cg; x.beginPath(); x.arc(170, y + 40, 28, 0, Math.PI * 2); x.fill()
    x.fillStyle = '#0a1128'; x.font = '900 30px Inter, Arial, sans-serif'; x.fillText(String(i + 1), 170, y + 51)
    x.fillStyle = '#f1f5f9'; x.textAlign = 'left'; x.font = '700 36px Inter, Arial, sans-serif'
    x.fillText(item, 225, y + 52)
    x.textAlign = 'center'
  })

  const mg = x.createLinearGradient(110, 0, 1090, 0)
  mg.addColorStop(0, 'rgba(59,130,246,.45)'); mg.addColorStop(1, 'rgba(168,85,247,.45)')
  x.fillStyle = mg; x.beginPath(); x.roundRect(110, 1300, 980, 120, 24); x.fill()
  x.fillStyle = '#ffffff'; x.font = '800 32px Inter, Arial, sans-serif'
  x.fillText('STAY ALERT. STAY SECURE.', 600, 1352)
  x.fillText('PROTECT YOUR DIGITAL WORLD.', 600, 1395)
  return c
}

async function render() {
  if (document.fonts && document.fonts.ready) await document.fonts.ready
  return drawPoster()
}

function save(blob, name) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url; a.download = name
  document.body.appendChild(a); a.click(); a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export async function downloadPosterPng() {
  const c = await render()
  c.toBlob((b) => save(b, 'think-before-you-click-poster.png'), 'image/png')
}

function buildPdf(jpegDataUrl, iw, ih) {
  const bin = atob(jpegDataUrl.split(',')[1])
  const jpg = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) jpg[i] = bin.charCodeAt(i)
  const PW = 595
  const PH = Math.round((PW * ih) / iw)
  const te = new TextEncoder()
  const chunks = []
  const offs = []
  let len = 0
  const add = (d) => { const u = typeof d === 'string' ? te.encode(d) : d; chunks.push(u); len += u.length }
  const obj = (n, parts) => { offs[n] = len; add(`${n} 0 obj\n`); parts.forEach(add); add('\nendobj\n') }
  add('%PDF-1.4\n')
  obj(1, ['<< /Type /Catalog /Pages 2 0 R >>'])
  obj(2, ['<< /Type /Pages /Kids [3 0 R] /Count 1 >>'])
  obj(3, [`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PW} ${PH}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>`])
  obj(4, [`<< /Type /XObject /Subtype /Image /Width ${iw} /Height ${ih} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpg.length} >>\nstream\n`, jpg, '\nendstream'])
  const content = `q ${PW} 0 0 ${PH} 0 0 cm /Im0 Do Q`
  obj(5, [`<< /Length ${content.length} >>\nstream\n${content}\nendstream`])
  const xref = len
  add('xref\n0 6\n0000000000 65535 f \n')
  for (let n = 1; n <= 5; n++) add(`${String(offs[n]).padStart(10, '0')} 00000 n \n`)
  add(`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`)
  return new Blob(chunks, { type: 'application/pdf' })
}

export async function downloadPosterPdf() {
  const c = await render()
  save(buildPdf(c.toDataURL('image/jpeg', 0.95), W, H), 'think-before-you-click-poster.pdf')
}

export { posterMessage }
