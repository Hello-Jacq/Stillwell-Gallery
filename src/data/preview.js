import { frames, mats, sizes } from './shop'

// Module memory belongs to this page. Never put the photograph into the cart or storage.
export const session = { photo: null, wall: 'ivory', points: [], colour: '#879680' }

export async function loadImage(url) {
  const image = new Image()
  image.src = url
  await image.decode()
  return image
}

export async function readPhoto(file) {
  if (file.size > 10000000) throw new Error('Choose a file of 10 MB or less.')
  const bytes = new Uint8Array(await file.slice(0, 12).arrayBuffer())
  const starts = (...sig) => sig.every((b, i) => bytes[i] === b)
  const valid = {
    'image/jpeg': starts(255, 216, 255),
    'image/png': starts(137, 80, 78, 71, 13, 10, 26, 10),
    'image/webp': starts(82, 73, 70, 70) && String.fromCharCode(...bytes.slice(8)) === 'WEBP',
  }
  if (valid[file.type] !== true) throw new Error('Choose a valid JPG, PNG or WebP photo.')
  const url = URL.createObjectURL(file)
  try {
    const photo = new Image()
    photo.src = url
    await new Promise((resolve, reject) => {
      photo.onload = resolve
      photo.onerror = () => reject(new Error('This image could not be opened. Try another photo.'))
    })
    const w = photo.naturalWidth,
      h = photo.naturalHeight
    if (!w || !h || w * h > 32000000 || Math.max(w, h) > 10000 || Math.max(w / h, h / w) > 4)
      throw new Error(
        'Use a photo up to 32 megapixels, 10,000 pixels per side and a 4:1 aspect ratio.',
      )
    const scale = Math.min(1, 1920 / Math.max(w, h))
    const copy = document.createElement('canvas')
    copy.width = Math.round(w * scale)
    copy.height = Math.round(h * scale)
    copy.getContext('2d').drawImage(photo, 0, 0, copy.width, copy.height)
    return copy
  } finally {
    URL.revokeObjectURL(url)
  }
}

function navy(ctx, w, h) {
  const light = ctx.createLinearGradient(0, 0, w, h)
  light.addColorStop(0, '#475d70')
  light.addColorStop(1, '#122336')
  ctx.fillStyle = light
  ctx.fillRect(0, 0, w, h)
  for (const x of [-0.51, 0.17, 0.85]) {
    ctx.lineWidth = 5
    ctx.strokeStyle = '#112339'
    ctx.strokeRect(w * x, h * 0.07, w * 0.66, h * 0.8)
    ctx.strokeStyle = '#ffffff35'
    ctx.strokeRect(w * x + 5, h * 0.07 + 5, w * 0.66, h * 0.8)
  }
  ctx.fillStyle = '#0f1d2b'
  ctx.fillRect(0, h * 0.93, w, h * 0.07)
}

export const clamp = (v, min, max) => Math.max(min, Math.min(max, v))

// Draw in canvas pixels. Position is stored as fractions so resizing stays predictable.
export function paint(canvas, background, art, selection, position, marking) {
  const ctx = canvas.getContext('2d')
  const aspect = background ? background.width / background.height : 1.5
  const targetWidth = Math.round(1800 * Math.min(1, aspect))
  const targetHeight = Math.round(targetWidth / aspect)
  if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
    canvas.width = targetWidth
    canvas.height = targetHeight
  }
  const w = canvas.width,
    h = canvas.height
  ctx.clearRect(0, 0, w, h)
  if (background) ctx.drawImage(background, 0, 0, w, h)
  else navy(ctx, w, h)
  // Only tint the selected part of a personal photo. Paint the print last.
  if (background && background === session.photo && session.points.length) {
    ctx.save()
    ctx.beginPath()
    for (const [px, py] of session.points) ctx.lineTo(px * w, py * h)
    ctx.closePath()
    ctx.fillStyle = session.colour
    ctx.globalAlpha = 0.57
    if (session.points.length >= 3) ctx.fill()
    if (marking) {
      ctx.globalAlpha = 1
      ctx.lineWidth = 4
      ctx.strokeStyle = 'white'
      ctx.stroke()
      for (const [px, py] of session.points) {
        ctx.fillStyle = '#750e24'
        ctx.beginPath()
        ctx.arc(px * w, py * h, 10, 0, Math.PI * 2)
        ctx.fill()
        ctx.stroke()
      }
    }
    ctx.restore()
  }
  const ratio = art.naturalWidth / art.naturalHeight
  const longSide = [10, 14, 20][sizes.indexOf(selection.size)]
  const extent = (Math.min(w, h) * 0.72 * (longSide / 14) * position.scale) / 100
  const edge = Math.min(extent, w * 0.94, h * 0.94)
  const frame = selection.frame ? edge * 0.026 : 0
  const mat = selection.mat && selection.mat !== 'No matting' ? edge * 0.045 : 0
  const inset = frame + mat
  const imageEdge = edge - 2 * inset
  const width = imageEdge * Math.min(1, ratio) + 2 * inset,
    height = imageEdge / Math.max(1, ratio) + 2 * inset
  const x = clamp(position.x * w - width / 2, 0, w - width)
  const y = clamp(position.y * h - height / 2, 0, h - height)
  ctx.save()
  ctx.shadowColor = '#170b0688'
  ctx.shadowBlur = edge * 0.03
  ctx.shadowOffsetY = edge * 0.017
  ctx.fillStyle = frames[selection.frame] || '#faf7ef'
  ctx.fillRect(x, y, width, height)
  ctx.restore()
  if (mat) {
    ctx.fillStyle = mats[selection.mat]
    ctx.fillRect(x + frame, y + frame, width - frame * 2, height - frame * 2)
  }
  ctx.drawImage(art, x + inset, y + inset, width - 2 * inset, height - 2 * inset)
  return { x, y, width, height }
}

export async function downloadScene(canvas) {
  const copy = document.createElement('canvas')
  copy.width = canvas.width
  const band = Math.max(52, Math.round(canvas.width * 0.055))
  copy.height = canvas.height + band
  const ctx = copy.getContext('2d')
  ctx.drawImage(canvas, 0, 0)
  ctx.fillStyle = '#750e24'
  ctx.fillRect(0, canvas.height, canvas.width, band)
  ctx.fillStyle = '#faf7ef'
  ctx.textAlign = 'center'
  ctx.font = Math.round(band * 0.55) + 'px "DM Serif Display", Georgia, serif'
  ctx.fillText('Stillwell Gallery', canvas.width / 2, canvas.height + band * 0.69)
  const blob = await new Promise((resolve) => copy.toBlob(resolve, 'image/png'))
  if (!blob) throw new Error('Download failed')
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = 'Stillwell-In-Your-Space.png'
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 30000)
}
