// The studio, drawn as pixel art on a tiny canvas that is scaled up by a whole number.
// Everything is code: no picture files, so it stays sharp and re-arranges itself for
// landscape (PC) and portrait (phone) screens.

export type Rect = { x: number; y: number; w: number; h: number }

export interface Layout {
  W: number
  H: number
  scale: number
  floorY: number
  portrait: boolean
  hot: Record<string, Rect> // clickable things
  spkL: Rect
  spkR: Rect
  cab: Rect
  tt: Rect
  desk: Rect
  shelf: Rect
  jars: Rect[]
}

export interface Env {
  t: number
  hour: number // Toronto, 0-24
  month: number // 0-11
  weather: 'clear' | 'snow' | 'rain'
  lampOn: boolean
  playing: boolean
  bass: number // 0-1
  bands: number[] // 8 values 0-1
  hover: string | null
  radioOn: boolean
  jarColors: string[]
  reduced: boolean
}

// ---------- sizing ----------

export function computeLayout(vw: number, vh: number): Layout {
  const portrait = vw / vh < 0.72
  let scale: number
  if (portrait) scale = Math.max(2, Math.min(Math.round(vw / 132), Math.floor(vh / 250)))
  else scale = Math.max(2, Math.min(Math.round(vh / 150), Math.floor(vw / 214)))
  const W = Math.ceil(vw / scale)
  const H = Math.ceil(vh / scale)
  return portrait ? portraitLayout(W, H, scale) : landscapeLayout(W, H, scale)
}

const R = (x: number, y: number, w: number, h: number): Rect => ({
  x: Math.round(x),
  y: Math.round(y),
  w: Math.round(w),
  h: Math.round(h)
})

function shelfJars(s: Rect): Rect[] {
  const out: Rect[] = []
  for (let row = 0; row < 2; row++) {
    for (let i = 0; i < 3; i++) {
      out.push(R(s.x + 6 + i * 15, s.y + 18 * (row + 1) - 12, 9, 12))
    }
  }
  return out
}

function landscapeLayout(W: number, H: number, scale: number): Layout {
  const floorY = H - Math.max(30, Math.round(H * 0.21))
  const top = Math.max(14, floorY - 106)
  const guitar = R(6, floorY - 44, 16, 52)
  const spkL = R(26, floorY - 18, 12, 24)
  const cab = R(40, floorY - 14, 44, 20)
  const spkR = R(86, floorY - 18, 12, 24)
  const tt = R(44, cab.y - 7, 36, 7)
  const poster = R(40, top + 2, 30, 40)
  const door = R(W - 28, floorY - 62, 22, 62)
  const shelf = R(W - 86, top + 10, 52, 38)
  const winRoom = shelf.x - 80
  const ww = Math.min(64, winRoom - 10)
  const win = R(78 + (winRoom - ww) / 2, top, ww, 46)
  const deskW = 78
  const arcade = R(103, floorY - 34, 18, 42)
  const roomy = door.x - 4 - (arcade.x + arcade.w + 3) >= deskW + 4
  const deskCx = roomy ? (arcade.x + arcade.w + 3 + door.x - 4) / 2 : door.x - 4 - deskW / 2
  const deskY = floorY - 18
  const desk = R(deskCx - deskW / 2, deskY, deskW, 26)
  const monitor = R(desk.x + 19, deskY - 30, 36, 30)
  const lamp = R(desk.x + 2, deskY - 24, 14, 24)
  const radio = R(desk.x + desk.w - 20, deskY - 11, 17, 11)
  const record = R(spkL.x, tt.y, spkR.x + spkR.w - spkL.x, spkL.y + spkL.h - tt.y)
  return {
    W, H, scale, floorY, portrait: false,
    hot: { window: win, poster, record, monitor, lamp, radio, guitar, door, arcade },
    spkL, spkR, cab, tt, desk, shelf, jars: shelfJars(shelf)
  }
}

function portraitLayout(W: number, H: number, scale: number): Layout {
  // keep the bottom ~72 css px free for the music bar
  const reserve = Math.ceil(72 / scale)
  const floorY = H - Math.max(52 + reserve, Math.round(H * 0.24))
  const topOff = Math.max(14, Math.ceil(58 / scale))
  const poster = R(6, topOff + 3, 28, 38)
  const ww = Math.min(60, W - 38 - 8)
  const win = R(38 + (W - 46 - ww) / 2, topOff, ww, 44)
  const deskY = floorY - 18
  const deskW = Math.min(84, W - 40)
  const desk = R(Math.max(34, Math.round((W - deskW) / 2 + 8)), deskY, deskW, 26)
  const monitor = R(desk.x + Math.round((desk.w - 36) / 2), deskY - 30, 36, 30)
  const lamp = R(desk.x + 1, deskY - 24, 14, 24)
  const radio = R(desk.x + desk.w - 17, deskY - 11, 17, 11)
  const shelfTop = Math.round((win.y + win.h + 4 + monitor.y) / 2 - 19)
  const shelf = R((W - 52) / 2, Math.max(win.y + win.h + 12, shelfTop), 52, 38)
  const door = R(6, floorY - 62, 22, 62)
  const cx = Math.round(W / 2) - 6
  const baseY = H - reserve
  const cab = R(cx - 22, baseY - 20, 44, 20)
  const spkL = R(cab.x - 14, baseY - 24, 12, 24)
  const spkR = R(cab.x + cab.w + 2, baseY - 24, 12, 24)
  const tt = R(cab.x + 4, cab.y - 7, 36, 7)
  const guitar = R(W - 20, baseY - 50, 16, 52)
  const record = R(spkL.x, tt.y, spkR.x + spkR.w - spkL.x, spkL.y + spkL.h - tt.y)
  const arcade = R(Math.max(2, spkL.x - 21), baseY - 42, 18, 42)
  return {
    W, H, scale, floorY, portrait: true,
    hot: { window: win, poster, record, monitor, lamp, radio, guitar, door, arcade },
    spkL, spkR, cab, tt, desk, shelf, jars: shelfJars(shelf)
  }
}

// ---------- pixel helpers ----------

type C = CanvasRenderingContext2D

function px(c: C, x: number, y: number, w: number, h: number, col: string) {
  c.fillStyle = col
  c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h))
}

function disc(c: C, cx: number, cy: number, r: number, col: string) {
  c.fillStyle = col
  for (let dy = -r; dy <= r; dy++) {
    const dx = Math.floor(Math.sqrt(r * r - dy * dy) + 0.3)
    c.fillRect(cx - dx, cy + dy, dx * 2 + 1, 1)
  }
}

function ell(c: C, cx: number, cy: number, rx: number, ry: number, col: string) {
  c.fillStyle = col
  for (let dy = -ry; dy <= ry; dy++) {
    const dx = Math.floor(rx * Math.sqrt(Math.max(0, 1 - (dy / (ry + 0.5)) ** 2)) + 0.3)
    c.fillRect(cx - dx, cy + dy, dx * 2 + 1, 1)
  }
}

function line(c: C, x0: number, y0: number, x1: number, y1: number, col: string) {
  c.fillStyle = col
  x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1)
  const dx = Math.abs(x1 - x0), sx = x0 < x1 ? 1 : -1
  const dy = -Math.abs(y1 - y0), sy = y0 < y1 ? 1 : -1
  let err = dx + dy
  for (let i = 0; i < 400; i++) {
    c.fillRect(x0, y0, 1, 1)
    if (x0 === x1 && y0 === y1) break
    const e2 = 2 * err
    if (e2 >= dy) { err += dy; x0 += sx }
    if (e2 <= dx) { err += dx; y0 += sy }
  }
}

function hash(n: number) {
  let x = Math.imul(n ^ 0x9e3779b9, 0x85ebca6b)
  x ^= x >>> 13
  x = Math.imul(x, 0xc2b2ae35)
  x ^= x >>> 16
  return (x >>> 0) / 4294967296
}

function glow(c: C, x: number, y: number, r: number, rgb: string, a: number) {
  if (a <= 0.003) return
  const g = c.createRadialGradient(x, y, 0, x, y, r)
  g.addColorStop(0, `rgba(${rgb},${a})`)
  g.addColorStop(1, `rgba(${rgb},0)`)
  c.fillStyle = g
  c.fillRect(x - r, y - r, r * 2, r * 2)
}

function hexRgb(hex: string) {
  const n = parseInt(hex.slice(1), 16)
  return `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`
}

// ---------- sky ----------

type Sky = { top: string; bottom: string; kind: 'night' | 'dawn' | 'day' | 'dusk' }

function skyFor(hour: number): Sky {
  if (hour < 5.5 || hour >= 20.5) return { top: '#060a22', bottom: '#1c2352', kind: 'night' }
  if (hour < 7.5) return { top: '#2b2f6b', bottom: '#f39a76', kind: 'dawn' }
  if (hour < 17) return { top: '#4f93dc', bottom: '#bfe0f5', kind: 'day' }
  return { top: '#33296a', bottom: '#ff8c5a', kind: 'dusk' }
}

export function darkness(env: Env) {
  const k = skyFor(env.hour).kind
  const base = k === 'day' ? 0.02 : k === 'night' ? 0.14 : 0.08
  return env.lampOn ? base : Math.min(0.6, base + 0.32)
}

// ---------- the room ----------

const WOOD = '#6b4a35'
const WOOD_HI = '#8a6446'
const WOOD_DK = '#4e3426'

function drawWallAndFloor(c: C, L: Layout) {
  const { W, H, floorY } = L
  px(c, 0, 0, W, floorY, '#7a5a5c')
  for (let x = 2; x < W; x += 8) px(c, x, 0, 2, floorY, '#80605f')
  for (let x = 6; x < W; x += 8) for (let y = 6; y < floorY; y += 8) {
    px(c, x, y, 1, 1, '#9a7670')
    px(c, x - 4, y + 4, 1, 1, '#8d6b67')
  }
  px(c, 0, 0, W, 2, '#5a4044')
  // wood panelling on the lower wall
  const wy = floorY - 22
  px(c, 0, wy, W, floorY - wy, '#56604a')
  px(c, 0, wy, W, 2, '#76805f')
  px(c, 0, wy + 2, W, 1, '#3e4636')
  for (let x = 4; x < W; x += 14) {
    px(c, x, wy + 5, 10, floorY - wy - 10, '#4d5642')
    px(c, x, wy + 5, 10, 1, '#424a38')
  }
  px(c, 0, floorY - 3, W, 3, '#3e4636')
  // floor planks
  px(c, 0, floorY, W, H - floorY, '#6a4530')
  let row = 0
  for (let y = floorY; y < H; y += 5, row++) {
    px(c, 0, y, W, 1, '#553624')
    px(c, 0, y + 1, W, 1, row % 2 ? '#74503a' : '#6e4a35')
    const off = Math.floor(hash(row * 7 + 3) * 40)
    for (let x = off; x < W; x += 40) px(c, x, y, 1, 5, '#553624')
  }
  // rug under the stereo
  const rx = L.spkL.x - 6
  const rw = L.spkR.x + L.spkR.w - L.spkL.x + 12
  const ry = L.spkL.y + L.spkL.h - 4
  px(c, rx + 2, ry, rw - 4, 9, '#a8483a')
  px(c, rx, ry + 1, rw, 7, '#a8483a')
  px(c, rx + 2, ry + 2, rw - 4, 1, '#e0a85a')
  px(c, rx + 2, ry + 6, rw - 4, 1, '#e0a85a')
  for (let x = rx + 4; x < rx + rw - 4; x += 4) px(c, x, ry + 4, 2, 1, '#f3d9a4')
}

function drawFairyLights(c: C, L: Layout, env: Env, emissive: boolean) {
  const span = 36
  const n = Math.ceil(L.W / 7)
  for (let i = 0; i < n; i++) {
    const x = i * 7 + 3
    const ph = (x % span) / span
    const y = 3 + Math.round(Math.sin(Math.PI * ph) * 4)
    if (!emissive) {
      px(c, x - 3, y - 1, 7, 1, '#4a3530')
      continue
    }
    const cols = ['#ffd27a', '#ffb35c', '#fff0c2', '#ffc46b']
    const col = cols[i % cols.length]
    const lvl = env.playing
      ? 0.35 + 0.65 * (env.bands[i % 8] ?? 0)
      : 0.55 + 0.45 * Math.sin(env.t * (env.reduced ? 0.4 : 1.6) + i * 1.3)
    c.globalAlpha = 0.35 + 0.65 * lvl
    px(c, x, y, 1, 2, col)
    c.globalAlpha = 1
    glow(c, x + 0.5, y + 1, 9, hexRgb(col), 0.2 * lvl)
  }
}

function drawWindowFrame(c: C, r: Rect) {
  // curtains hang beside the frame, rod above
  px(c, r.x - 10, r.y - 4, r.w + 20, 1, '#3a2a22')
  px(c, r.x - 11, r.y - 5, 2, 3, '#c9a24a')
  px(c, r.x + r.w + 9, r.y - 5, 2, 3, '#c9a24a')
  for (const side of [0, 1]) {
    const cx = side === 0 ? r.x - 9 : r.x + r.w + 2
    px(c, cx, r.y - 3, 7, r.h + 9, '#c98a3e')
    for (let k = 1; k < 7; k += 2) px(c, cx + k, r.y - 3, 1, r.h + 9, '#a96f2f')
    px(c, cx, r.y + Math.round(r.h * 0.55), 7, 2, '#c9a24a')
  }
  px(c, r.x, r.y, r.w, r.h, WOOD)
  px(c, r.x, r.y, r.w, 1, WOOD_HI)
  px(c, r.x + 2, r.y + 2, r.w - 4, r.h - 4, '#0a0d1e')
  px(c, r.x - 3, r.y + r.h, r.w + 6, 2, '#7a5238')
  px(c, r.x - 3, r.y + r.h, r.w + 6, 1, '#93664a')
  px(c, r.x - 2, r.y + r.h + 2, r.w + 4, 1, WOOD_DK)
}

function drawWindowGlass(c: C, r: Rect, env: Env) {
  const g = { x: r.x + 2, y: r.y + 2, w: r.w - 4, h: r.h - 4 }
  const sky = skyFor(env.hour)
  // nothing outside the glass: clouds drift in from beyond the frame
  c.save()
  c.beginPath()
  c.rect(g.x, g.y, g.w, g.h)
  c.clip()
  const grad = c.createLinearGradient(0, g.y, 0, g.y + g.h)
  grad.addColorStop(0, sky.top)
  grad.addColorStop(1, sky.bottom)
  c.fillStyle = grad
  c.fillRect(g.x, g.y, g.w, g.h)
  const t = env.t
  if (sky.kind === 'night' || sky.kind === 'dusk') {
    for (let i = 0; i < 26; i++) {
      const sx = g.x + Math.floor(hash(i * 13 + 1) * g.w)
      const sy = g.y + Math.floor(hash(i * 29 + 5) * g.h * 0.55)
      const a = 0.35 + 0.65 * Math.abs(Math.sin(t * 0.7 + i * 2.1))
      c.globalAlpha = sky.kind === 'dusk' ? a * 0.4 : a
      px(c, sx, sy, 1, 1, '#ffffff')
    }
    c.globalAlpha = 1
  }
  if (sky.kind === 'night') {
    const mx = g.x + Math.round(g.w * 0.76), my = g.y + 7
    disc(c, mx, my, 3, '#f4efd6')
    px(c, mx - 1, my - 1, 1, 1, '#d8d2b4')
    px(c, mx + 1, my + 1, 1, 1, '#d8d2b4')
    glow(c, mx, my, 10, '244,239,214', 0.18)
  } else if (sky.kind === 'day') {
    disc(c, g.x + Math.round(g.w * 0.78), g.y + 7, 3, '#ffe27a')
    for (let k = 0; k < 3; k++) {
      const cxp = g.x + ((Math.floor(hash(k + 40) * g.w) + Math.floor(t * (1 + k * 0.4))) % (g.w + 20)) - 10
      const cyp = g.y + 5 + k * 6
      c.globalAlpha = 0.85
      px(c, cxp, cyp, 9, 2, '#ffffff')
      px(c, cxp + 2, cyp - 1, 5, 1, '#ffffff')
      c.globalAlpha = 1
    }
  }
  // skyline, with the CN Tower
  const bcol = sky.kind === 'day' ? '#5a6a92' : sky.kind === 'night' ? '#0b0e25' : '#2a2140'
  const towerX = g.x + Math.round(g.w * 0.66)
  const towerTop = g.y + Math.round(g.h * 0.16)
  const base = g.y + g.h
  px(c, towerX, towerTop, 1, base - towerTop, bcol)
  px(c, towerX - 1, towerTop + Math.round(g.h * 0.32), 3, 3, bcol)
  px(c, towerX - 2, towerTop + Math.round(g.h * 0.33), 5, 1, bcol)
  if (sky.kind !== 'day' && Math.sin(t * 2.2) > 0) px(c, towerX, towerTop - 1, 1, 1, '#ff4040')
  let x = g.x, i = 0
  while (x < g.x + g.w) {
    const bw = 4 + Math.floor(hash(i * 17 + 2) * 6)
    const bh = 5 + Math.floor(hash(i * 31 + 9) * g.h * 0.36)
    px(c, x, base - bh, Math.min(bw, g.x + g.w - x), bh, bcol)
    if (sky.kind !== 'day') {
      for (let wy = base - bh + 2; wy < base - 1; wy += 2) {
        for (let wx = x + 1; wx < Math.min(x + bw - 1, g.x + g.w); wx += 2) {
          const id = wx * 131 + wy * 7
          const on = hash(id) < 0.32 !== (hash(id + Math.floor(t / 9 + hash(id) * 9)) < 0.04)
          if (on) px(c, wx, wy, 1, 1, hash(id + 3) < 0.7 ? '#ffd98a' : '#bcd8ff')
        }
      }
    }
    x += bw + (hash(i * 7) < 0.3 ? 1 : 0)
    i++
  }
  // weather
  if (env.weather === 'snow') {
    for (let k = 0; k < 22; k++) {
      const sp = 4 + hash(k * 3) * 5
      const fy = (hash(k * 11) * g.h + t * sp) % g.h
      const fx = (hash(k * 5) * g.w + Math.sin(t * 0.9 + k) * 1.5 + g.w) % g.w
      px(c, g.x + fx, g.y + fy, 1, 1, '#f4f6ff')
    }
  } else if (env.weather === 'rain') {
    c.globalAlpha = 0.6
    for (let k = 0; k < 18; k++) {
      const fy = (hash(k * 11) * g.h + t * 40) % g.h
      const fx = (hash(k * 5) * g.w + fy * 0.3) % g.w
      px(c, g.x + fx, g.y + fy, 1, 2, '#9fc0ff')
    }
    c.globalAlpha = 1
  }
  c.restore()
  // mullions
  px(c, r.x + Math.floor(r.w / 2), r.y, 1, r.h, WOOD)
  px(c, r.x, r.y + Math.round(r.h * 0.45), r.w, 1, WOOD)
}

function drawPoster(c: C, r: Rect, img: HTMLCanvasElement | null) {
  px(c, r.x + 1, r.y + 1, r.w, r.h, 'rgba(0,0,0,0.35)')
  px(c, r.x, r.y, r.w, r.h, '#0f0f14')
  px(c, r.x + 1, r.y + 1, r.w - 2, r.h - 2, '#f1e9d6')
  px(c, r.x + 1, r.y + 1, r.w - 2, 2, '#c6ff3d')
  if (img) c.drawImage(img, r.x + 2, r.y + 4, r.w - 4, r.h - 9)
  px(c, r.x + 3, r.y + r.h - 4, 12, 1, '#3a3550')
  px(c, r.x + 3, r.y + r.h - 2, 8, 1, '#8a84a0')
  px(c, r.x + r.w - 7, r.y + r.h - 4, 4, 2, '#ff6b4a')
  c.globalAlpha = 0.7
  px(c, r.x - 1, r.y - 1, 4, 2, '#e8dca0')
  px(c, r.x + r.w - 3, r.y - 1, 4, 2, '#e8dca0')
  c.globalAlpha = 1
}

// Builds the poster's picture: a head-and-shoulders pixel portrait from the profile photo.
// The face fills the frame, the colours come from the photo itself (a few clean tones,
// no dithering noise), the plain wall becomes a warm poster colour and the figure gets
// a dark outline so it reads at this tiny size.
export function makePosterImage(src: HTMLImageElement, w: number, h: number) {
  const sw = src.naturalWidth, sh = src.naturalHeight
  // head and shoulders: the face sits in the middle of the photo
  const cropW = sw * 0.74
  const cropH = Math.min(sh * 0.9, (cropW * h) / w)
  const sx = (sw - cropW) / 2, sy = sh * 0.03
  // shrink in steps so small details average out cleanly
  let step: HTMLCanvasElement | HTMLImageElement = src
  let sW = cropW, sH = cropH, ox = sx, oy = sy
  let cw = w * 8, ch = h * 8
  while (true) {
    const t = document.createElement('canvas')
    t.width = cw
    t.height = ch
    const tc = t.getContext('2d')!
    tc.imageSmoothingQuality = 'high'
    tc.drawImage(step, ox, oy, sW, sH, 0, 0, cw, ch)
    step = t; ox = 0; oy = 0; sW = cw; sH = ch
    if (cw === w) break
    cw = Math.max(w, cw / 2); ch = Math.max(h, ch / 2)
  }
  const cv = step as HTMLCanvasElement
  const c = cv.getContext('2d')!
  const d = c.getImageData(0, 0, w, h)
  const px4 = (i: number) => [d.data[i * 4], d.data[i * 4 + 1], d.data[i * 4 + 2]]
  const dist = (a: number[], b: number[]) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2

  // background: grow over the plain wall from the top row and the upper sides; the wall's
  // shade drifts across the photo, so each step compares with its neighbour as well
  const bg = new Uint8Array(w * h)
  const wall = px4(0).map((v, k) => (v + px4(w - 1)[k]) / 2)
  const stack: [number, number][] = []
  for (let x = 0; x < w; x++) stack.push([x, -1])
  for (let y = 0; y < h * 0.5; y++) stack.push([y * w, -1], [y * w + w - 1, -1])  // above the shoulders
  while (stack.length) {
    const [i, from] = stack.pop()!
    if (bg[i]) continue
    const p = px4(i)
    // the wall is a warm grey; the shirt is a cool blue-grey of similar brightness
    const cool = p[2] > p[0] + 3
    if (cool || dist(p, wall) > 2500 || (from >= 0 && dist(p, px4(from)) > 400)) continue
    bg[i] = 1
    const x = i % w, y = (i / w) | 0
    if (x > 0) stack.push([i - 1, i])
    if (x < w - 1) stack.push([i + 1, i])
    if (y > 0) stack.push([i - w, i])
    if (y < h * 0.66) stack.push([i + w, i])  // the shoulders fill the frame below this
  }

  // a small palette from the person's own colours (k-means, seeded from dark to light)
  const people: number[][] = []
  for (let i = 0; i < w * h; i++) if (!bg[i]) people.push(px4(i))
  const K = Math.min(12, Math.max(1, people.length))
  const lum = (p: number[]) => 0.3 * p[0] + 0.59 * p[1] + 0.11 * p[2]
  const sorted = [...people].sort((a, b) => lum(a) - lum(b))
  let cent = Array.from({ length: K }, (_, k) => [...sorted[Math.floor(((k + 0.5) / K) * sorted.length)]])
  for (let it = 0; it < 10; it++) {
    const sum = cent.map(() => [0, 0, 0, 0])
    for (const p of people) {
      let best = 0
      for (let k = 1; k < K; k++) if (dist(p, cent[k]) < dist(p, cent[best])) best = k
      sum[best][0] += p[0]; sum[best][1] += p[1]; sum[best][2] += p[2]; sum[best][3]++
    }
    cent = cent.map((cc, k) => (sum[k][3] ? [sum[k][0] / sum[k][3], sum[k][1] / sum[k][3], sum[k][2] / sum[k][3]] : cc))
  }
  // a touch more contrast and colour, like printed ink
  const ink = cent.map((p) => {
    const l = lum(p)
    return p.map((v) => Math.max(0, Math.min(255, (l + (v - l) * 1.3 - 128) * 1.12 + 128)))
  })

  const BACK = [255, 179, 92]
  const LINE = [42, 22, 30]
  for (let i = 0; i < w * h; i++) {
    let out: number[]
    if (bg[i]) {
      out = BACK
    } else {
      const x = i % w, y = (i / w) | 0
      const edge = (x > 0 && bg[i - 1]) || (x < w - 1 && bg[i + 1]) || (y > 0 && bg[i - w]) || (y < h - 1 && bg[i + w])
      if (edge) {
        out = LINE
      } else {
        const p = px4(i)
        let best = 0
        for (let k = 1; k < K; k++) if (dist(p, cent[k]) < dist(p, cent[best])) best = k
        out = ink[best]
      }
    }
    d.data[i * 4] = out[0]
    d.data[i * 4 + 1] = out[1]
    d.data[i * 4 + 2] = out[2]
    d.data[i * 4 + 3] = 255
  }
  c.putImageData(d, 0, 0)
  return cv
}

function drawShelf(c: C, L: Layout, env: Env) {
  const s = L.shelf
  for (const py of [s.y, s.y + 18, s.y + 36]) {
    px(c, s.x, py, s.w, 2, WOOD)
    px(c, s.x, py, s.w, 1, WOOD_HI)
    px(c, s.x + 3, py + 2, 2, 2, WOOD_DK)
    px(c, s.x + s.w - 5, py + 2, 2, 2, WOOD_DK)
  }
  // a tiny robot and a plant on top
  const rx = s.x + 4, ry = s.y - 7
  px(c, rx, ry + 2, 6, 5, '#8d93a8')
  px(c, rx + 1, ry + 3, 4, 2, '#2a2d3a')
  px(c, rx + 2, ry, 1, 2, '#8d93a8')
  px(c, rx + 1, ry + 7, 1, 0, '#8d93a8')
  const px0 = s.x + s.w - 12, py0 = s.y - 6
  px(c, px0, py0, 8, 6, '#a35a3c')
  px(c, px0 - 1, py0, 10, 1, '#b96a4a')
  const sw = env.reduced ? 0 : Math.round(Math.sin(env.t * 0.8))
  px(c, px0 + 1 + sw, py0 - 3, 2, 3, '#3f8f4a')
  px(c, px0 + 4, py0 - 5, 2, 5, '#58b05f')
  px(c, px0 + 6 - sw, py0 - 3, 2, 3, '#3f8f4a')
  px(c, px0 + 2 + sw, py0 - 6, 2, 2, '#58b05f')
  // books
  const cols = ['#c6ff3d', '#ff6b4a', '#7aa7ff']
  cols.forEach((col, k) => px(c, s.x + 46 + k * 2, s.y + 36 - 10 + (k === 1 ? 1 : 0), 2, 10 - (k === 1 ? 1 : 0), col))
  // jar glass
  for (const j of L.jars) {
    px(c, j.x + 2, j.y, 5, 2, '#b08a5a')
    px(c, j.x + 1, j.y + 2, 7, 1, '#6f87a6')
    px(c, j.x, j.y + 3, 9, 9, '#6f87a6')
    px(c, j.x + 1, j.y + 3, 7, 8, '#141a2c')
  }
}

function drawJarLiquid(c: C, L: Layout, env: Env) {
  L.jars.forEach((j, i) => {
    const col = env.jarColors[i] ?? '#c6ff3d'
    const lvl = 5 + (i % 3)
    const top = j.y + 11 - lvl
    px(c, j.x + 1, top, 7, lvl, col)
    c.globalAlpha = 0.45
    px(c, j.x + 1, top, 7, 1, '#ffffff')
    c.globalAlpha = 1
    for (let k = 0; k < 2; k++) {
      const by = top + lvl - 1 - (((env.t * (2 + k) + i * 1.7 + k * 3) % lvl) | 0)
      c.globalAlpha = 0.7
      px(c, j.x + 2 + ((i * 3 + k * 2) % 5), by, 1, 1, '#ffffff')
      c.globalAlpha = 1
    }
    px(c, j.x + 1, j.y + 4, 1, 6, 'rgba(255,255,255,0.35)')
    px(c, j.x + 2, j.y + 7, 5, 2, '#d8cfb6')
    const pulse = 0.7 + 0.3 * Math.sin(env.t * 1.5 + i)
    glow(c, j.x + 4.5, j.y + 7, 11, hexRgb(col), 0.2 * pulse)
  })
}

function drawDoor(c: C, d: Rect) {
  px(c, d.x - 2, d.y - 2, d.w + 4, d.h + 2, '#2e211b')
  px(c, d.x, d.y, d.w, d.h, '#5a3f2e')
  px(c, d.x + 3, d.y + 4, d.w - 6, 22, '#4e3627')
  px(c, d.x + 3, d.y + 30, d.w - 6, 27, '#4e3627')
  px(c, d.x + 3, d.y + 4, d.w - 6, 1, '#3e2a1e')
  px(c, d.x + 3, d.y + 30, d.w - 6, 1, '#3e2a1e')
  px(c, d.x + d.w - 5, d.y + 33, 2, 2, '#e0c070')
  // the sign
  px(c, d.x + 10, d.y + 8, 1, 3, '#2a2a2a')
  px(c, d.x + 3, d.y + 11, 16, 8, '#2a2a2a')
  px(c, d.x + 4, d.y + 12, 14, 6, '#efe6cf')
  px(c, d.x + 6, d.y + 13, 10, 1, '#3a3a3a')
  px(c, d.x + 6, d.y + 15, 7, 1, '#ff6b4a')
}

function drawDesk(c: C, L: Layout) {
  const d = L.desk
  const y = d.y
  px(c, d.x + 2, y + 3, 3, L.floorY + 8 - y - 3, '#5a3b28')
  px(c, d.x + d.w - 5, y + 3, 3, L.floorY + 8 - y - 3, '#5a3b28')
  px(c, d.x + 5, L.floorY + 2, d.w - 10, 1, WOOD_DK)
  px(c, d.x + d.w - 27, y + 3, 22, 9, '#6a4630')
  px(c, d.x + d.w - 27, y + 3, 22, 1, '#5a3b28')
  px(c, d.x + d.w - 18, y + 7, 4, 1, '#d9c08a')
  px(c, d.x, y, d.w, 3, '#7a5238')
  px(c, d.x, y, d.w, 1, '#93664a')
  px(c, d.x, y + 3, d.w, 1, WOOD_DK)
  c.globalAlpha = 0.35
  ell(c, d.x + 3, L.floorY + 8, 4, 1, '#000')
  ell(c, d.x + d.w - 4, L.floorY + 8, 4, 1, '#000')
  c.globalAlpha = 1
}

function drawMonitor(c: C, m: Rect) {
  const bh = m.h - 4
  px(c, m.x, m.y, m.w, bh, '#22252d')
  px(c, m.x, m.y, m.w, 1, '#343844')
  px(c, m.x + 2, m.y + 2, m.w - 4, bh - 5, '#050a06')
  px(c, m.x + m.w / 2 - 1, m.y + bh, 3, 3, '#1a1c22')
  px(c, m.x + m.w / 2 - 6, m.y + m.h - 1, 12, 1, '#2a2d36')
  // keyboard
  px(c, m.x + 6, m.y + m.h + 1, 24, 2, '#2f323c')
  for (let k = 0; k < 11; k++) px(c, m.x + 7 + k * 2, m.y + m.h + 1, 1, 1, '#4a4e5c')
}

function drawScreen(c: C, m: Rect, env: Env) {
  const s = { x: m.x + 2, y: m.y + 2, w: m.w - 4, h: m.h - 4 - 5 }
  const speed = env.reduced ? 0.25 : 0.9
  const scroll = Math.floor(env.t * speed)
  const frac = (env.t * speed) % 1
  const rows = Math.floor((s.h - 2) / 3)
  for (let k = 0; k < rows; k++) {
    const id = k + scroll
    let w = 3 + Math.floor(hash(id * 3 + 1) * (s.w - 7))
    if (k === rows - 1) w = Math.max(1, Math.floor(w * frac))
    const y = s.y + 1 + k * 3
    px(c, s.x + 1, y, 2, 1, '#4f7a25')
    px(c, s.x + 4, y, w, 1, id % 5 === 0 ? '#c6ff3d' : '#7fbf3a')
    if (k === rows - 1 && Math.sin(env.t * 6) > 0) px(c, s.x + 5 + w, y - 1, 2, 2, '#c6ff3d')
  }
  c.globalAlpha = 0.25
  for (let y = s.y; y < s.y + s.h; y += 2) px(c, s.x, y, s.w, 1, '#000')
  c.globalAlpha = 1
  px(c, m.x + m.w - 4, m.y + m.h - 6, 1, 1, '#c6ff3d')
  glow(c, s.x + s.w / 2, s.y + s.h / 2, 28, '150,255,90', 0.1)
}

function drawLamp(c: C, l: Rect, env: Env, emissive: boolean) {
  if (!emissive) {
    px(c, l.x + 1, l.y + l.h - 2, 8, 2, '#2b2b33')
    line(c, l.x + 5, l.y + l.h - 2, l.x + 3, l.y + 11, '#3a3a44')
    line(c, l.x + 3, l.y + 11, l.x + 8, l.y + 5, '#3a3a44')
    for (let k = 0; k < 6; k++) px(c, l.x + 8 - Math.floor(k / 2), l.y + 2 + k, 5 + k, 1, k === 0 ? '#f0b856' : '#e1a23f')
    return
  }
  if (!env.lampOn) return
  px(c, l.x + 5, l.y + 8, 9, 1, '#fff0b8')
  glow(c, l.x + 10, l.y + 10, 110, '255,180,100', 0.2 + env.bass * 0.05)
  glow(c, l.x + 10, l.y + 14, 26, '255,220,160', 0.25)
}

function drawRadio(c: C, r: Rect, env: Env, emissive: boolean) {
  if (!emissive) {
    line(c, r.x + 14, r.y, r.x + 19, r.y - 8, '#9a9aa8')
    px(c, r.x, r.y, r.w, r.h, '#b5523b')
    px(c, r.x, r.y, r.w, 1, '#c9644a')
    for (let y = r.y + 2; y < r.y + r.h - 1; y += 2) for (let x = r.x + 2; x < r.x + 9; x += 2) px(c, x, y, 1, 1, '#5c2a1f')
    px(c, r.x + 11, r.y + r.h - 3, 2, 2, '#2a1a14')
    px(c, r.x + 14, r.y + r.h - 3, 2, 2, '#2a1a14')
    return
  }
  const on = env.radioOn
  px(c, r.x + 10, r.y + 2, 6, 3, on ? '#fff3c4' : '#a89a70')
  const needle = r.x + 10 + Math.floor(on ? (Math.sin(env.t * 3) + 1) * 2.5 : 2)
  px(c, needle, r.y + 2, 1, 3, '#e23b2b')
  if (on) {
    glow(c, r.x + 13, r.y + 3, 10, '255,230,160', 0.25)
    for (let k = 0; k < 3; k++) {
      const ph = (env.t * 1.6 + k / 3) % 1
      c.globalAlpha = 1 - ph
      px(c, r.x - 3 - Math.round(ph * 8), r.y + 2 + k * 3, 2, 1, '#ffe08a')
      c.globalAlpha = 1
    }
  }
}

function drawSpeaker(c: C, s: Rect, env: Env) {
  c.globalAlpha = 0.35
  ell(c, s.x + s.w / 2, s.y + s.h, 7, 1, '#000')
  c.globalAlpha = 1
  px(c, s.x, s.y, s.w, s.h, '#3a3342')
  px(c, s.x + 1, s.y + 1, s.w - 2, s.h - 2, '#221d29')
  px(c, s.x, s.y, s.w, 1, '#4a4254')
  const cx = s.x + Math.floor(s.w / 2)
  disc(c, cx, s.y + 5, 2, '#0f0d12')
  px(c, cx, s.y + 5, 1, 1, '#6a6475')
  const r = 4 + Math.round(env.bass * 1.4)
  disc(c, cx, s.y + s.h - 9, r, '#0e0c11')
  disc(c, cx, s.y + s.h - 9, Math.max(1, r - 2), '#2b2733')
  disc(c, cx, s.y + s.h - 9, 1, '#6a6475')
}

function drawCabinet(c: C, L: Layout) {
  const b = L.cab
  c.globalAlpha = 0.35
  ell(c, b.x + b.w / 2, b.y + b.h, b.w / 2 + 2, 1, '#000')
  c.globalAlpha = 1
  px(c, b.x, b.y, b.w, b.h, '#4a3328')
  px(c, b.x - 1, b.y, b.w + 2, 2, '#5d4232')
  px(c, b.x - 1, b.y, b.w + 2, 1, '#74543f')
  px(c, b.x + 2, b.y + 4, 19, b.h - 6, '#2c1e18')
  const cols = ['#c6ff3d', '#ff6b4a', '#7aa7ff', '#ffd35a', '#e9e3d3', '#b38cff', '#5ee0d0']
  for (let k = 0; k < 9; k++) {
    const h = b.h - 8 - (hash(k + 90) < 0.3 ? 2 : 0)
    px(c, b.x + 3 + k * 2, b.y + b.h - 3 - h, 1, h, cols[Math.floor(hash(k * 3 + 77) * cols.length)])
  }
  px(c, b.x + 24, b.y + 4, 17, 12, '#121016')
  px(c, b.x + 2, b.y + b.h, 2, 1, '#2a1c16')
  px(c, b.x + b.w - 4, b.y + b.h, 2, 1, '#2a1c16')
}

// a little arcade cabinet: the games live here
function drawArcade(c: C, a: Rect, env: Env, emissive: boolean) {
  const { x, y, w, h } = a
  if (!emissive) {
    c.globalAlpha = 0.35
    ell(c, x + w / 2, y + h, w / 2 + 2, 1, '#000')
    c.globalAlpha = 1
    px(c, x + 1, y + 7, w - 2, h - 7, '#3b1f5e') // body
    px(c, x, y, w, 8, '#4a2877') // marquee box
    px(c, x, y, w, 1, '#6a3fa8')
    px(c, x + 1, y + 9, w - 2, 1, '#2a1444')
    px(c, x + 2, y + 10, w - 4, 15, '#1a0f2a') // screen bezel
    px(c, x + 3, y + 11, w - 6, 13, '#05040a') // screen
    px(c, x, y + 26, w, 5, '#5a3290') // control deck
    px(c, x, y + 26, w, 1, '#7a52b8')
    px(c, x + 4, y + 27, 1, 3, '#2a1a1a') // joystick
    px(c, x + 3, y + 26, 3, 2, '#ff5a6e')
    px(c, x + 10, y + 28, 2, 2, '#ffd35a')
    px(c, x + 13, y + 28, 2, 2, '#5ee0d0')
    px(c, x + 7, y + 34, 4, 5, '#2a1444') // coin door
    px(c, x + 8, y + 35, 2, 1, '#e0c070')
    px(c, x + 1, y + h - 2, w - 2, 2, '#2a1444')
    px(c, x + 1, y + 7, 1, h - 7, '#4b2a75')
    return
  }
  // marquee glow and a tiny game on the screen
  const hue = ['#ff5a6e', '#ffd35a', '#5ee0d0', '#b38cff']
  for (let k = 0; k < 4; k++) px(c, x + 2 + k * 4, y + 2, 3, 3, hue[(k + Math.floor(env.t * 2)) % 4])
  const sx = x + 3
  const sy = y + 11
  const sw = w - 6
  const sh = 13
  const t = env.reduced ? 0 : env.t
  px(c, sx, sy, sw, sh, '#0d0a24')
  for (let k = 0; k < 6; k++) px(c, sx + ((k * 5 + Math.floor(t * 8)) % sw), sy + 1 + ((k * 7) % (sh - 2)), 1, 1, '#4a4a8a') // stars
  const bx = sx + Math.floor((Math.sin(t * 1.3) + 1) / 2 * (sw - 3))
  px(c, bx, sy + sh - 3, 3, 2, '#5ee0d0') // player
  const ey = sy + 1 + Math.floor((t * 6) % (sh - 5))
  px(c, sx + 2 + Math.floor(hash(Math.floor(t * 6 / (sh - 5))) * (sw - 4)), ey, 2, 2, '#ff5a6e') // falling thing
  c.globalAlpha = 0.25
  for (let yy = sy; yy < sy + sh; yy += 2) px(c, sx, yy, sw, 1, '#000')
  c.globalAlpha = 1
  glow(c, x + w / 2, y + 17, 22, '150,120,255', 0.12)
  glow(c, x + w / 2, y + 3, 14, '255,180,120', 0.1)
}

function drawEq(c: C, L: Layout, env: Env) {
  const b = L.cab
  for (let i = 0; i < 8; i++) {
    const v = env.playing ? env.bands[i] ?? 0 : 0.06 + 0.04 * Math.sin(env.t * 0.8 + i)
    const n = Math.max(1, Math.round(v * 10))
    for (let k = 0; k < n; k++) {
      const col = k >= 8 ? '#ff4a3a' : k >= 6 ? '#ffd35a' : '#c6ff3d'
      px(c, b.x + 25 + i * 2, b.y + 14 - k, 1, 1, col)
    }
  }
}

function drawTurntable(c: C, tt: Rect, env: Env) {
  px(c, tt.x, tt.y + 2, tt.w, 5, '#2a2630')
  px(c, tt.x, tt.y + 2, tt.w, 1, '#3c3744')
  px(c, tt.x, tt.y + 6, tt.w, 1, '#1c1a21')
  const cx = tt.x + 14, cy = tt.y + 3
  ell(c, cx, cy, 12, 3, '#16161c')
  ell(c, cx, cy, 10, 2, '#0b0b0e')
  ell(c, cx, cy, 3, 1, '#ff6b4a')
  px(c, cx, cy, 1, 1, '#ddd')
  const a = env.playing ? env.t * 3.4 : 0.6
  px(c, cx + Math.round(Math.cos(a) * 8), cy + Math.round(Math.sin(a) * 2), 1, 1, '#555566')
  px(c, cx + Math.round(Math.cos(a + 3.1) * 6), cy + Math.round(Math.sin(a + 3.1) * 1), 1, 1, '#3b3b48')
  const pvx = tt.x + 30, pvy = tt.y + 2
  disc(c, pvx, pvy, 1, '#b9b9c4')
  const ex = env.playing ? cx + 7 : tt.x + 33
  const ey = env.playing ? cy - 1 : tt.y + 5
  line(c, pvx, pvy, ex, ey, '#cfcfd8')
  px(c, ex - 1, ey, 2, 1, '#e8e8f0')
}

function drawGuitar(c: C, g: Rect, env: Env) {
  c.globalAlpha = 0.35
  ell(c, g.x + 8, g.y + g.h, 7, 1, '#000')
  c.globalAlpha = 1
  line(c, g.x + 2, g.y + g.h, g.x + 8, g.y + g.h - 14, '#1d1b22')
  line(c, g.x + 14, g.y + g.h, g.x + 8, g.y + g.h - 14, '#1d1b22')
  const cx = g.x + 8
  const lo = g.y + g.h - 12, up = g.y + g.h - 23
  disc(c, cx, lo, 7, '#5a1d12')
  disc(c, cx, up, 5, '#5a1d12')
  disc(c, cx, lo, 6, '#8a2f1c')
  disc(c, cx, up, 4, '#8a2f1c')
  disc(c, cx, lo, 4, '#c8582a')
  disc(c, cx, up, 2, '#c8582a')
  disc(c, cx, lo, 2, '#e8964a')
  disc(c, cx, g.y + g.h - 17, 2, '#1a0f0a')
  px(c, cx - 2, lo + 3, 5, 1, '#2a160e')
  px(c, cx - 1, g.y + 6, 2, g.h - 32, '#4e3426')
  for (let y = g.y + 9; y < g.y + g.h - 27; y += 3) px(c, cx - 1, y, 2, 1, '#c9b48a')
  px(c, cx - 2, g.y, 4, 7, '#3a261c')
  for (let k = 0; k < 3; k++) {
    px(c, cx - 3, g.y + 1 + k * 2, 1, 1, '#d8d0b0')
    px(c, cx + 2, g.y + 1 + k * 2, 1, 1, '#d8d0b0')
  }
  const wob = env.playing && env.bass > 0.55 && Math.floor(env.t * 30) % 2 ? 1 : 0
  c.globalAlpha = 0.6
  px(c, cx + wob * 0, g.y + 6, 1, g.h - 26, '#efe9d6')
  c.globalAlpha = 1
}

function drawCandle(c: C, L: Layout, env: Env) {
  const x = L.shelf.x + 24, y = L.shelf.y - 5
  c.globalCompositeOperation = 'source-over'
  px(c, x, y, 3, 5, '#f3e6c8')
  px(c, x, y, 3, 1, '#fff6e0')
  const fl = env.reduced ? 0 : Math.sin(env.t * 9) * 0.5 + Math.sin(env.t * 23) * 0.3
  px(c, x + 1, y - 3 + (fl > 0.4 ? 1 : 0), 1, 3, '#ffb347')
  px(c, x + 1, y - 2, 1, 1, '#fff4c0')
  c.globalCompositeOperation = 'lighter'
  glow(c, x + 1.5, y - 2, 16, '255,170,80', 0.22 + fl * 0.05)
}

// ---------- notes floating out of the speakers ----------

export interface Note { x: number; y: number; life: number; vx: number; col: string }
const NOTE = ['..##', '..#.', '..#.', '###.', '##..']

function drawNotes(c: C, notes: Note[]) {
  for (const n of notes) {
    c.globalAlpha = Math.max(0, Math.min(1, n.life))
    NOTE.forEach((row, ry) => {
      for (let rx = 0; rx < 4; rx++) if (row[rx] === '#') px(c, n.x + rx, n.y + ry, 1, 1, n.col)
    })
  }
  c.globalAlpha = 1
}

export function stepNotes(notes: Note[], L: Layout, env: Env, dt: number, spawn: boolean) {
  if (spawn && notes.length < 14) {
    const s = Math.random() < 0.5 ? L.spkL : L.spkR
    const cols = ['#c6ff3d', '#ffe2b8', '#ff8fd0', '#7aa7ff']
    notes.push({ x: s.x + 3, y: s.y - 6, life: 1.6, vx: (Math.random() - 0.5) * 6, col: cols[Math.floor(Math.random() * cols.length)] })
  }
  for (const n of notes) {
    n.y -= dt * 9
    n.x += Math.sin(env.t * 3 + n.vx) * dt * 4 + n.vx * dt
    n.life -= dt * 0.6
  }
  for (let i = notes.length - 1; i >= 0; i--) if (notes[i].life <= 0) notes.splice(i, 1)
}

// ---------- hover outline ----------

function drawOutline(c: C, r: Rect, t: number) {
  const x0 = r.x - 2, y0 = r.y - 2, x1 = r.x + r.w + 1, y1 = r.y + r.h + 1
  const phase = Math.floor(t * 10)
  let i = 0
  const dot = (x: number, y: number) => {
    if ((i + phase) % 4 < 2) px(c, x, y, 1, 1, '#fff0c2')
    i++
  }
  for (let x = x0; x <= x1; x++) dot(x, y0)
  for (let y = y0 + 1; y <= y1; y++) dot(x1, y)
  for (let x = x1 - 1; x >= x0; x--) dot(x, y1)
  for (let y = y1 - 1; y > y0; y--) dot(x0, y)
}

// ---------- one frame ----------

export function drawFrame(c: C, L: Layout, env: Env, poster: HTMLCanvasElement | null, notes: Note[]) {
  const h = L.hot
  c.globalCompositeOperation = 'source-over'
  c.globalAlpha = 1
  drawWallAndFloor(c, L)
  drawFairyLights(c, L, env, false)
  drawWindowFrame(c, h.window)
  drawPoster(c, h.poster, poster)
  drawShelf(c, L, env)
  drawDoor(c, h.door)
  drawArcade(c, h.arcade, env, false)
  drawDesk(c, L)
  drawMonitor(c, h.monitor)
  drawLamp(c, h.lamp, env, false)
  drawRadio(c, h.radio, env, false)
  drawSpeaker(c, L.spkL, env)
  drawCabinet(c, L)
  drawSpeaker(c, L.spkR, env)
  drawTurntable(c, L.tt, env)
  drawGuitar(c, h.guitar, env)

  // night falls over everything, then the things that give off light
  px(c, 0, 0, L.W, L.H, `rgba(20,8,10,${darkness(env)})`)
  drawWindowGlass(c, h.window, env)
  c.globalCompositeOperation = 'lighter'
  const sky = skyFor(env.hour)
  glow(c, h.window.x + h.window.w / 2, h.window.y + h.window.h, 60, sky.kind === 'day' ? '190,220,255' : '110,130,255', sky.kind === 'day' ? 0.16 : 0.07)
  c.globalCompositeOperation = 'source-over'
  drawScreen(c, h.monitor, env)
  drawArcade(c, h.arcade, env, true)
  drawJarLiquid(c, L, env)
  drawEq(c, L, env)
  drawRadio(c, h.radio, env, true)
  px(c, h.door.x, h.door.y + h.door.h - 1, h.door.w, 1, '#ffcf8a')
  if (env.playing) px(c, L.tt.x + 2, L.tt.y + 5, 1, 1, '#c6ff3d')
  c.globalCompositeOperation = 'lighter'
  drawLamp(c, h.lamp, env, true)
  drawFairyLights(c, L, env, true)
  if (env.lampOn) glow(c, L.W / 2, L.floorY * 0.45, Math.max(L.W, L.H) * 0.7, '255,170,90', 0.08)
  drawCandle(c, L, env)
  c.globalCompositeOperation = 'source-over'
  drawNotes(c, notes)
  if (env.hover) {
    const r = env.hover.startsWith('jar:') ? L.jars[Number(env.hover.slice(4))] : h[env.hover]
    if (r) drawOutline(c, r, env.t)
  }
}
