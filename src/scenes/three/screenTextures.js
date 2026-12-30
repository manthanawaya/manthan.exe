import * as THREE from 'three'

export function createAnimatedScreenTexture(mode = 'crt', accent = '#3155E7') {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 192
  const ctx = canvas.getContext('2d')
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.minFilter = THREE.LinearFilter

  const asciiChars = ' .:-=+*#%@'
  let t = 0

  const draw = (dt = 0.016) => {
    t += dt
    if (mode === 'ascii') {
      ctx.fillStyle = '#F2EFE7'
      ctx.fillRect(0, 0, 256, 192)
      ctx.fillStyle = '#3155E7'
      ctx.font = 'bold 11px monospace'
      ctx.fillText('ASCIIVERSE.PY // LIVE', 10, 18)
      for (let row = 0; row < 12; row += 1) {
        let line = ''
        for (let col = 0; col < 28; col += 1) {
          const v =
            Math.sin(col * 0.35 + t * 2.2) +
            Math.cos(row * 0.48 - t * 1.7) +
            Math.sin((col + row) * 0.2 + t * 1.2)
          const idx = Math.floor(((v + 3) / 6) * (asciiChars.length - 1))
          line += asciiChars[Math.max(0, Math.min(asciiChars.length - 1, idx))]
        }
        ctx.fillStyle = row % 4 === 0 ? '#F05A3C' : '#202126'
        ctx.fillText(line, 10, 38 + row * 12.5)
      }
    } else if (mode === 'flux') {
      ctx.fillStyle = '#202126'
      ctx.fillRect(0, 0, 256, 192)
      ctx.strokeStyle = 'rgba(242,239,231,0.16)'
      for (let y = (t * 36) % 24; y < 192; y += 24) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(256, y)
        ctx.stroke()
      }
      ctx.fillStyle = '#D4E548'
      ctx.font = 'bold 13px monospace'
      ctx.fillText('FLUX // DRILL', 12, 22)
      for (let i = 0; i < 3; i += 1) {
        const x = 128 + Math.sin(t * (1.6 + i * 0.4) + i * 2) * 82
        const y = 98 + Math.cos(t * (2.0 + i * 0.3) + i) * 48
        ctx.fillStyle = i === 0 ? '#F05A3C' : i === 1 ? '#D4E548' : '#E78AB6'
        ctx.beginPath()
        ctx.arc(x, y, 11, 0, Math.PI * 2)
        ctx.fill()
      }
      const px = 128 + Math.sin(t * 2.1) * 62
      ctx.fillStyle = '#F2EFE7'
      ctx.beginPath()
      ctx.moveTo(px, 148)
      ctx.lineTo(px - 14, 174)
      ctx.lineTo(px + 14, 174)
      ctx.closePath()
      ctx.fill()
    } else if (mode === 'xp') {
      // Surreal editorial desktop on cream gallery screen
      ctx.fillStyle = '#F2EFE7'
      ctx.fillRect(0, 0, 256, 192)
      ctx.fillStyle = '#3155E7'
      ctx.fillRect(0, 0, 256, 26)
      ctx.fillStyle = '#F2EFE7'
      ctx.font = 'bold 10px monospace'
      ctx.fillText('PERSONAL ARCHIVE — INDEX', 12, 17)
      ctx.fillStyle = '#F05A3C'
      ctx.beginPath()
      ctx.arc(198, 92, 34, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = '#D4E548'
      ctx.fillRect(22, 54, 92, 14)
      ctx.fillStyle = '#202126'
      ctx.font = 'bold 11px sans-serif'
      ctx.fillText('MANTHAN AWAYA', 22, 92)
      ctx.font = '10px monospace'
      ctx.fillText('CSE (AI & ML)', 22, 112)
      ctx.fillText('VIT BHOPAL', 22, 128)
      ctx.fillStyle = '#202126'
      ctx.fillRect(22, 152, 212, 2)
      if (Math.floor(t * 2) % 2 === 0) {
        ctx.fillStyle = '#3155E7'
        ctx.fillRect(22, 162, 10, 14)
      }
    } else if (mode === 'petipack') {
      ctx.fillStyle = '#F2EFE7'
      ctx.fillRect(0, 0, 256, 192)
      ctx.fillStyle = '#202126'
      ctx.font = 'bold 11px monospace'
      ctx.fillText('PETIPACK // STOCK GRID', 12, 22)
      for (let r = 0; r < 4; r += 1) {
        for (let c = 0; c < 6; c += 1) {
          const active = (r * 6 + c + Math.floor(t * 2.5)) % 5 === 0
          ctx.fillStyle = active ? '#F05A3C' : '#3155E7'
          ctx.globalAlpha = active ? 1 : 0.22
          ctx.fillRect(16 + c * 38, 38 + r * 30, 30, 22)
        }
      }
      ctx.globalAlpha = 1
      const sy = 38 + ((t * 48) % 116)
      ctx.fillStyle = '#202126'
      ctx.fillRect(10, sy, 236, 2)
    } else {
      // Gallery graphic oscilloscope screen
      ctx.fillStyle = '#F2EFE7'
      ctx.fillRect(0, 0, 256, 192)
      ctx.strokeStyle = 'rgba(32,33,38,0.1)'
      for (let x = 0; x < 256; x += 32) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, 192)
        ctx.stroke()
      }
      ctx.strokeStyle = accent
      ctx.lineWidth = 3
      ctx.beginPath()
      for (let x = 0; x < 256; x += 4) {
        const y =
          96 +
          Math.sin(x * 0.05 + t * 3.0) * 32 +
          Math.cos(x * 0.1 - t * 1.9) * 12
        if (x === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.stroke()
      ctx.fillStyle = '#202126'
      ctx.font = 'bold 10px monospace'
      ctx.fillText('SIGNAL // EXHIBITION', 12, 20)
      ctx.fillStyle = '#F05A3C'
      ctx.fillText(`FIG.${Math.floor((t * 4) % 99).toString().padStart(2, '0')}`, 12, 174)
    }

    texture.needsUpdate = true
  }

  draw(0)
  return { texture, draw, dispose: () => texture.dispose() }
}
