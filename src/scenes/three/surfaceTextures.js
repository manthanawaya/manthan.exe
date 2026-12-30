import * as THREE from 'three'

const cache = new Map()

function makeCanvas(w, h) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  return c
}

export function getTerrazzoTexture(base = '#e8e3d8', seam = 'rgba(32,33,38,0.09)', repeat = 6) {
  const key = `terrazzo-${base}-${repeat}`
  if (cache.has(key)) return cache.get(key)
  const c = makeCanvas(512, 512)
  const ctx = c.getContext('2d')
  ctx.fillStyle = base
  ctx.fillRect(0, 0, 512, 512)

  const flecks = ['#3155E7', '#F05A3C', '#202126', '#cfc7b7', '#D4E548', '#E78AB6']
  for (let i = 0; i < 620; i += 1) {
    const s1 = Math.sin(i * 12.9898) * 43758.5453
    const s2 = Math.sin(i * 78.233) * 43758.5453
    const x = (s1 - Math.floor(s1)) * 512
    const y = (s2 - Math.floor(s2)) * 512
    const r = 1.6 + (i % 5) * 1.4
    ctx.fillStyle = flecks[i % flecks.length]
    ctx.globalAlpha = i % 4 === 0 ? 0.3 : 0.14
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.globalAlpha = 1
  ctx.strokeStyle = seam
  ctx.lineWidth = 2.5
  for (let p = 0; p <= 512; p += 256) {
    ctx.beginPath()
    ctx.moveTo(p, 0)
    ctx.lineTo(p, 512)
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(0, p)
    ctx.lineTo(512, p)
    ctx.stroke()
  }

  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(repeat, repeat)
  cache.set(key, tex)
  return tex
}

export function getPlasterTexture(base = '#f2efe7') {
  const key = `plaster-${base}`
  if (cache.has(key)) return cache.get(key)
  const c = makeCanvas(256, 256)
  const ctx = c.getContext('2d')
  ctx.fillStyle = base
  ctx.fillRect(0, 0, 256, 256)
  for (let i = 0; i < 900; i += 1) {
    const x = (((Math.sin(i * 31.7) * 43758.5) % 1) + 1) % 1 * 256
    const y = (((Math.sin(i * 91.3) * 19234.1) % 1) + 1) % 1 * 256
    ctx.fillStyle = i % 2 === 0 ? 'rgba(32,33,38,0.03)' : 'rgba(255,255,255,0.28)'
    ctx.fillRect(x, y, 4 + (i % 6), 2 + (i % 4))
  }
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(3, 2)
  cache.set(key, tex)
  return tex
}

export function getKeyboardTexture() {
  const key = 'keyboard-tex'
  if (cache.has(key)) return cache.get(key)
  const c = makeCanvas(512, 160)
  const ctx = c.getContext('2d')
  ctx.fillStyle = '#d8d0c0'
  ctx.fillRect(0, 0, 512, 160)
  ctx.strokeStyle = 'rgba(32,33,38,0.28)'
  ctx.lineWidth = 3
  ctx.strokeRect(4, 4, 504, 152)

  const rows = [14, 14, 13, 12, 7]
  rows.forEach((cols, r) => {
    const y = 14 + r * 28
    const totalW = 484
    const keyW = totalW / cols - 4
    for (let k = 0; k < cols; k += 1) {
      const x = 14 + k * (totalW / cols)
      let fill = '#f2efe7'
      if (r === 0 && k === 0) fill = '#F05A3C'
      else if (r === 2 && k === cols - 1) fill = '#3155E7'
      else if (r === 4 && k === 3) fill = '#D4E548'
      else if (k === 0 || k === cols - 1) fill = '#cdc5b4'
      ctx.fillStyle = fill
      ctx.fillRect(x, y, keyW, 22)
      ctx.strokeStyle = 'rgba(32,33,38,0.32)'
      ctx.lineWidth = 1.5
      ctx.strokeRect(x, y, keyW, 22)
    }
  })

  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  cache.set(key, tex)
  return tex
}

export function getGalleryPosterTexture(variant = 0) {
  const key = `poster-${variant}`
  if (cache.has(key)) return cache.get(key)
  const c = makeCanvas(256, 360)
  const ctx = c.getContext('2d')

  ctx.fillStyle = '#F2EFE7'
  ctx.fillRect(0, 0, 256, 360)
  ctx.strokeStyle = '#202126'
  ctx.lineWidth = 5
  ctx.strokeRect(10, 10, 236, 340)

  if (variant % 4 === 0) {
    ctx.fillStyle = '#3155E7'
    ctx.beginPath()
    ctx.arc(128, 175, 82, Math.PI, 0)
    ctx.lineTo(210, 272)
    ctx.lineTo(46, 272)
    ctx.closePath()
    ctx.fill()
    ctx.fillStyle = '#F05A3C'
    ctx.beginPath()
    ctx.arc(128, 152, 38, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#D4E548'
    ctx.fillRect(46, 272, 164, 18)
    ctx.fillStyle = '#202126'
    ctx.font = 'bold 22px sans-serif'
    ctx.fillText('ARCHIVE', 26, 54)
    ctx.font = 'bold 12px monospace'
    ctx.fillText('EXH.02 // LOST NET', 26, 322)
  } else if (variant % 4 === 1) {
    ctx.fillStyle = '#202126'
    ctx.fillRect(26, 58, 204, 196)
    ctx.fillStyle = '#D4E548'
    ctx.fillRect(46, 78, 94, 94)
    ctx.fillStyle = '#E78AB6'
    ctx.beginPath()
    ctx.arc(166, 184, 48, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#3155E7'
    ctx.fillRect(46, 196, 58, 36)
    ctx.fillStyle = '#202126'
    ctx.font = 'bold 20px sans-serif'
    ctx.fillText('SYNTAX 02', 26, 44)
    ctx.font = 'bold 11px monospace'
    ctx.fillText('POP ARTIFACT', 26, 314)
  } else if (variant % 4 === 2) {
    ctx.fillStyle = '#F05A3C'
    ctx.beginPath()
    ctx.arc(128, 148, 84, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#F2EFE7'
    ctx.fillRect(32, 142, 192, 16)
    ctx.fillStyle = '#3155E7'
    ctx.fillRect(44, 224, 168, 36)
    ctx.fillStyle = '#202126'
    ctx.font = 'bold 20px sans-serif'
    ctx.fillText('EXIT // 07', 26, 314)
  } else {
    ctx.fillStyle = '#E78AB6'
    ctx.fillRect(24, 24, 208, 232)
    ctx.fillStyle = '#202126'
    ctx.beginPath()
    ctx.moveTo(42, 232)
    ctx.lineTo(128, 52)
    ctx.lineTo(214, 232)
    ctx.closePath()
    ctx.fill()
    ctx.fillStyle = '#D4E548'
    ctx.beginPath()
    ctx.arc(128, 168, 32, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#202126'
    ctx.font = 'bold 22px sans-serif'
    ctx.fillText('MAN.OS', 26, 300)
    ctx.font = '11px monospace'
    ctx.fillText('STUDIO EDITION', 26, 326)
  }

  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  cache.set(key, tex)
  return tex
}

export function getWallMuralTexture(title = 'LAB 04', subtitle = 'EXPERIMENTS', palette = ['#3155E7', '#D4E548', '#F05A3C']) {
  const key = `mural-${title}-${subtitle}`
  if (cache.has(key)) return cache.get(key)
  const c = makeCanvas(1024, 384)
  const ctx = c.getContext('2d')

  ctx.fillStyle = '#F2EFE7'
  ctx.fillRect(0, 0, 1024, 384)

  // Bold Bauhaus geometric mural blocks
  ctx.fillStyle = palette[0]
  ctx.fillRect(0, 0, 380, 384)
  ctx.fillStyle = palette[1]
  ctx.beginPath()
  ctx.arc(760, 192, 165, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = palette[2]
  ctx.fillRect(420, 260, 520, 88)

  // Diagonal architectural ink stripe pattern
  ctx.strokeStyle = '#202126'
  ctx.lineWidth = 5
  for (let x = 20; x < 360; x += 28) {
    ctx.beginPath()
    ctx.moveTo(x, 340)
    ctx.lineTo(x + 24, 370)
    ctx.stroke()
  }

  // Bold exhibition typography directly on the mural
  ctx.fillStyle = '#F2EFE7'
  ctx.font = '900 108px sans-serif'
  ctx.fillText(title, 36, 195)
  ctx.fillStyle = '#202126'
  ctx.font = 'bold 28px monospace'
  ctx.fillText(subtitle, 430, 314)

  // Small technical registration crosshairs
  ctx.strokeStyle = '#202126'
  ctx.lineWidth = 3
  ctx.beginPath()
  ctx.moveTo(960, 30)
  ctx.lineTo(994, 30)
  ctx.moveTo(977, 13)
  ctx.lineTo(977, 47)
  ctx.stroke()

  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  cache.set(key, tex)
  return tex
}

export function getCheckeredRugTexture(a = '#202126', b = '#F2EFE7') {
  const key = `rug-${a}-${b}`
  if (cache.has(key)) return cache.get(key)
  const c = makeCanvas(512, 320)
  const ctx = c.getContext('2d')
  const cols = 8
  const rows = 5
  const cw = 512 / cols
  const ch = 320 / rows
  for (let r = 0; r < rows; r += 1) {
    for (let col = 0; col < cols; col += 1) {
      ctx.fillStyle = (r + col) % 2 === 0 ? a : b
      ctx.fillRect(col * cw, r * ch, cw, ch)
    }
  }
  // Bold Vermilion outer border
  ctx.strokeStyle = '#F05A3C'
  ctx.lineWidth = 18
  ctx.strokeRect(9, 9, 494, 302)
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  cache.set(key, tex)
  return tex
}

export function getPlaqueTexture(num = '01', label = 'ITEM') {
  const key = `plaque-${num}-${label}`
  if (cache.has(key)) return cache.get(key)
  const c = makeCanvas(256, 112)
  const ctx = c.getContext('2d')
  ctx.fillStyle = '#202126'
  ctx.fillRect(0, 0, 256, 112)
  ctx.fillStyle = '#D4E548'
  ctx.font = '900 48px sans-serif'
  ctx.fillText(num, 18, 62)
  ctx.fillStyle = '#F2EFE7'
  ctx.font = 'bold 16px monospace'
  ctx.fillText(label.toUpperCase(), 18, 92)
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  cache.set(key, tex)
  return tex
}

export function getVentTexture() {
  const key = 'vent-tex'
  if (cache.has(key)) return cache.get(key)
  const c = makeCanvas(256, 256)
  const ctx = c.getContext('2d')
  ctx.fillStyle = '#dcd5c6'
  ctx.fillRect(0, 0, 256, 256)
  ctx.fillStyle = 'rgba(32,33,38,0.45)'
  for (let y = 32; y < 190; y += 14) {
    ctx.fillRect(28, y, 200, 6)
  }
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  cache.set(key, tex)
  return tex
}
