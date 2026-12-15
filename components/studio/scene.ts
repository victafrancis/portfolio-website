// The studio, drawn as pixel art on a tiny canvas that is scaled up by a whole number.
// Everything is code: no picture files, so it stays sharp and re-arranges itself for
// landscape (PC) and portrait (phone) screens.

export type Rect = { x: number; y: number; w: number; h: number }

export interface Layout {
  W: number
  H: number
  scale: number
  ceilY: number
  floorY: number
  portrait: boolean
  hot: Record<string, Rect> // clickable things (the window ones depend on the curtains)
  win: Rect // window frame
  desk: Rect
  shelf: Rect
  jars: Rect[]
  rug: Rect
}

export interface Env {
  t: number
  hour: number // Toronto, 0-24
  month: number // 0-11
  day: number // 1-31
  weather: 'clear' | 'snow' | 'rain'
  lampOn: boolean
  playing: boolean
  bass: number // 0-1
  bands: number[] // 8 values 0-1
  hover: string | null
  radioOn: boolean
  jarColors: string[]
  curtain: number // 0 closed, 1 open
  waterAge: number // seconds since the plant was watered, -1 when not
  bunnyAge: number // seconds since the bunny was woken, -1 when asleep
  reduced: boolean
}

export interface Art {
  poster: HTMLCanvasElement | null
  photo: HTMLCanvasElement | null
}

// ---------- sizing ----------

export function computeLayout(vw: number, vh: number): Layout {
  const portrait = vw / vh < 0.72
  let scale: number
  if (portrait) scale = Math.max(2, Math.min(Math.round(vw / 130), Math.floor(vh / 230)))
  else scale = Math.max(2, Math.min(Math.round(vh / 150), Math.floor(vw / 240)))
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

const WALL_H = 92 // floor to ceiling: a door is 72, a desk 26
const WIN_GROUP = 60 // window with its curtains, and the jar shelf above it

// the window, its curtains, the jar shelf above, all hung from one left edge
function windowGroup(gx: number, ceilY: number) {
  const win = R(gx + 10, ceilY + 28, 40, 32)
  const shelf = R(gx, win.y - 8, WIN_GROUP, 2)
  const jars: Rect[] = []
  for (let i = 0; i < 6; i++) jars.push(R(gx + 1 + i * 10, shelf.y - 12, 8, 12))
  const hot = {
    window: R(win.x, win.y, win.w, win.h),
    curtains: R(win.x - 10, win.y - 4, win.w + 20, win.h + 10),
    curtainL: R(win.x - 10, win.y - 3, 7, win.h + 9),
    curtainR: R(win.x + win.w + 3, win.y - 3, 7, win.h + 9)
  }
  return { win, shelf, jars, hot }
}

function deskGroup(x: number, floorY: number, w = 78, monW = 36) {
  const desk = R(x, floorY - 18, w, 26)
  const monitor = R(desk.x + Math.round((w - monW) / 2), desk.y - 30, monW, 30)
  const lamp = R(desk.x + 2, desk.y - 24, 14, 24)
  const radio = R(desk.x + desk.w - 19, desk.y - 11, 17, 11)
  return { desk, monitor, lamp, radio }
}

function landscapeLayout(W: number, H: number, scale: number): Layout {
  const ceilY = Math.max(12, Math.min(28, Math.round(H * 0.12)))
  const floorY = Math.min(H - 34, ceilY + WALL_H)
  // left to right: door, guitar, window, desk, arcade; spare width goes into the gaps
  const sum = 30 + 18 + WIN_GROUP + 78 + 18
  const gap = Math.max(3, (W - sum) / 6)
  let x = gap
  const door = R(x, floorY - 72, 30, 72)
  x += 30 + gap
  const guitar = R(x, floorY - 40, 18, 48)
  const photo = R(x - 1, ceilY + 26, 20, 16)
  x += 18 + gap
  const wg = windowGroup(x, ceilY)
  const plant = R(x + WIN_GROUP / 2 - 17, floorY + 8 - 42, 34, 42)
  x += WIN_GROUP + gap
  const dg = deskGroup(x, floorY)
  const poster = R(dg.monitor.x + 5, ceilY + 7, 26, 33)
  const calendar = R(poster.x + poster.w + 6, ceilY + 12, 17, 20)
  x += 78 + gap
  const arcade = R(x, floorY - 34, 18, 42)
  const piggy = R(arcade.x + 1, arcade.y - 9, 16, 9)
  const banner = R(arcade.x + 1, ceilY + 14, 16, 22)
  const rug = R(guitar.x - 6, floorY + 3, arcade.x + arcade.w - guitar.x + 12, Math.max(10, Math.min(26, H - floorY - 9)))
  const bunny = R(dg.desk.x + 8, floorY - 5, 23, 14) // curled up at the foot of the desk
  return {
    W, H, scale, ceilY, floorY, portrait: false,
    hot: { ...wg.hot, poster, monitor: dg.monitor, lamp: dg.lamp, radio: dg.radio, guitar, door, arcade, plant, calendar, photo, piggy, banner, bunny },
    win: wg.win, desk: dg.desk, shelf: wg.shelf, jars: wg.jars, rug
  }
}

function portraitLayout(W: number, H: number, scale: number): Layout {
  // keep the bottom ~72 css px free for the music bar, the top ~58 for the title
  const reserve = Math.ceil(72 / scale)
  const topOff = Math.max(14, Math.ceil(58 / scale))
  const baseY = H - reserve // where the things in front stand
  const wall = 112 // a bit taller than on PC: the desk sits under the window here
  const need = 6 + wall + 8 + 14 + 48
  const extra = Math.max(0, baseY - topOff - need)
  const ceilY = topOff + 6 + Math.round(extra * 0.5)
  const floorY = ceilY + wall
  const gx = Math.round(W / 2 - WIN_GROUP / 2)
  const wg = windowGroup(gx, ceilY)
  // left: the calendar over the door; right: a smaller poster above the photo
  const door = R(5, floorY - 72, 30, 72)
  const calendar = R(door.x + 6, door.y - 26, 17, 20)
  const poster = R(W - 25, ceilY + 7, 20, 26)
  const photo = R(W - 25, ceilY + 40, 20, 16)
  // a smaller desk beside the door, the monstera standing at its end
  const deskW = Math.min(72, W - 66)
  const dg = deskGroup(door.x + door.w + 3, floorY, deskW, 30)
  const plant = R(Math.min(dg.desk.x + dg.desk.w - 4, W - 34), floorY + 8 - 42, 34, 42)
  // the guitar and the arcade stand on a rug out on the floor, well clear of the music bar
  const front = Math.min(baseY - 6, floorY + 8 + 58)
  const guitar = R(16, front - 48, 18, 48)
  const arcade = R(W - 34, front - 42, 18, 42)
  const rug = R(3, front - 30, W - 6, 38) // a wide rug under the guitar and the arcade
  const piggy = R(arcade.x + 1, arcade.y - 9, 16, 9)
  const banner = R(W - 23, ceilY + 60, 16, 17)
  const bunny = R(dg.desk.x + 6, floorY - 5, 23, 14) // curled up at the foot of the desk
  return {
    W, H, scale, ceilY, floorY, portrait: true,
    hot: { ...wg.hot, poster, monitor: dg.monitor, lamp: dg.lamp, radio: dg.radio, guitar, door, arcade, plant, calendar, photo, piggy, banner, bunny },
    win: wg.win, desk: dg.desk, shelf: wg.shelf, jars: wg.jars, rug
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

// draws a little picture given as rows of characters; each character maps to a colour
function sprite(c: C, x: number, y: number, rows: string[], pal: Record<string, string>) {
  rows.forEach((row, ry) => {
    for (let rx = 0; rx < row.length; rx++) {
      const col = pal[row[rx]]
      if (col) px(c, x + rx, y + ry, 1, 1, col)
    }
  })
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

const ease = (p: number) => p * p * (3 - 2 * p)

// ---------- a tiny 3x5 font for the calendar ----------

const GLYPHS: Record<string, string> = {
  '0': '###|#.#|#.#|#.#|###', '1': '.#.|##.|.#.|.#.|###', '2': '###|..#|###|#..|###', '3': '###|..#|.##|..#|###',
  '4': '#.#|#.#|###|..#|..#', '5': '###|#..|###|..#|###', '6': '###|#..|###|#.#|###', '7': '###|..#|..#|.#.|.#.',
  '8': '###|#.#|###|#.#|###', '9': '###|#.#|###|..#|###',
  A: '.#.|#.#|###|#.#|#.#', B: '##.|#.#|##.|#.#|##.', C: '.##|#..|#..|#..|.##', D: '##.|#.#|#.#|#.#|##.',
  E: '###|#..|##.|#..|###', F: '###|#..|##.|#..|#..', G: '.##|#..|#.#|#.#|.##', J: '..#|..#|..#|#.#|.#.',
  L: '#..|#..|#..|#..|###', M: '#.#|###|###|#.#|#.#', N: '##.|#.#|#.#|#.#|#.#', O: '.#.|#.#|#.#|#.#|.#.',
  P: '##.|#.#|##.|#..|#..', R: '##.|#.#|##.|#.#|#.#', S: '.##|#..|.#.|..#|##.', T: '###|.#.|.#.|.#.|.#.',
  U: '#.#|#.#|#.#|#.#|###', V: '#.#|#.#|#.#|#.#|.#.', Y: '#.#|#.#|.#.|.#.|.#.'
}

function text3x5(c: C, x: number, y: number, s: string, col: string, k = 1) {
  let cx = x
  for (const ch of s) {
    const g = GLYPHS[ch]
    if (g) g.split('|').forEach((row, ry) => {
      for (let rx = 0; rx < 3; rx++) if (row[rx] === '#') px(c, cx + rx * k, y + ry * k, k, k, col)
    })
    cx += 4 * k
  }
}

const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']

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
  const base = k === 'day' ? 0.02 : k === 'night' ? 0.16 : 0.09
  return env.lampOn ? base : Math.min(0.62, base + 0.34)
}

// ---------- the room ----------

const WOOD = '#6b4a35'
const WOOD_HI = '#8a6446'
const WOOD_DK = '#4e3426'

function drawCeiling(c: C, L: Layout) {
  const { W, ceilY } = L
  // wooden ceiling boards, then a cream crown moulding where it meets the wall
  px(c, 0, 0, W, ceilY, '#8a5a3e')
  for (let y = ceilY - 4; y > 0; y -= 4) {
    px(c, 0, y, W, 1, '#74482f')
    const off = Math.floor(hash(y * 5 + 1) * 50)
    for (let x = off; x < W; x += 50) px(c, x, y - 3, 1, 3, '#74482f')
  }
  for (let x = 18; x < W; x += 64) {
    px(c, x, 0, 5, ceilY - 2, '#5e3a27')
    px(c, x, 0, 1, ceilY - 2, '#7a4f36')
  }
  px(c, 0, ceilY - 3, W, 1, '#c99c72')
  px(c, 0, ceilY - 2, W, 2, '#f3dcb8')
  px(c, 0, ceilY, W, 1, '#c29a74')
}

function drawWallAndFloor(c: C, L: Layout) {
  const { W, H, floorY, ceilY } = L
  // warm cream wallpaper with soft stripes and little flowers
  px(c, 0, ceilY, W, floorY - ceilY, '#ecc79c')
  for (let x = 3; x < W; x += 10) px(c, x, ceilY + 1, 3, floorY - ceilY, '#f1d0a8')
  for (let x = 8; x < W; x += 10) for (let y = ceilY + 6; y < floorY; y += 10) {
    const yy = y + ((x / 10) % 2 ? 5 : 0)
    px(c, x, yy, 1, 1, '#dca77c')
    px(c, x - 1, yy + 1, 3, 1, '#e3b48a')
    px(c, x, yy + 2, 1, 1, '#dca77c')
  }
  px(c, 0, ceilY + 1, W, 1, 'rgba(120,70,40,0.18)')
  // sage-green panelling on the lower wall
  const wy = floorY - 24
  px(c, 0, wy, W, floorY - wy, '#8aa883')
  px(c, 0, wy, W, 2, '#b3cca8')
  px(c, 0, wy + 2, W, 1, '#6d8a68')
  for (let x = 4; x < W; x += 14) {
    px(c, x, wy + 6, 10, floorY - wy - 11, '#7f9d78')
    px(c, x, wy + 6, 10, 1, '#6d8a68')
    px(c, x, floorY - 6, 10, 1, '#a3bf99')
  }
  px(c, 0, floorY - 3, W, 3, '#5f7a5a')
  px(c, 0, floorY - 3, W, 1, '#4f6a4b')
  // warm wooden floor
  px(c, 0, floorY, W, H - floorY, '#9a6644')
  let row = 0
  for (let y = floorY; y < H; y += 5, row++) {
    px(c, 0, y, W, 1, '#7a4c31')
    px(c, 0, y + 1, W, 1, row % 2 ? '#a66f4a' : '#a06a47')
    const off = Math.floor(hash(row * 7 + 3) * 40)
    for (let x = off; x < W; x += 40) px(c, x, y, 1, 5, '#7a4c31')
  }
  // a soft braided rug: rounded, a few warm bands, a cream stitch, nothing busy
  const r = L.rug
  const band = (i: number, col: string) => {
    const x = r.x + i, y = r.y + i, w = r.w - 2 * i, h = r.h - 2 * i
    if (w <= 4 || h <= 2) return
    const k = Math.min(3, Math.floor(h / 2) - 1)
    for (let j = 0; j < k; j++) {
      const inset = k - j
      px(c, x + inset, y + j, w - 2 * inset, 1, col)
      px(c, x + inset, y + h - 1 - j, w - 2 * inset, 1, col)
    }
    px(c, x, y + k, w, h - 2 * k, col)
  }
  band(0, '#9a4a3a')
  band(1, '#d08a5c')
  band(3, '#b8604a')
  band(4, '#e9c48e')
  band(5, '#c9765a')
  // the braid: little stitches along the outer band
  for (let x = r.x + 5; x < r.x + r.w - 5; x += 3) {
    px(c, x, r.y + 2, 1, 1, '#e7a877')
    px(c, x + 1, r.y + r.h - 3, 1, 1, '#e7a877')
  }
  // a faint soft sheen in the middle
  c.globalAlpha = 0.18
  band(Math.floor(r.h / 2) - 2, '#ffe2b8')
  c.globalAlpha = 1
  // doormat
  const d = L.hot.door
  px(c, d.x + 2, L.floorY + 2, d.w - 4, 3, '#7a6a4a')
  px(c, d.x + 3, L.floorY + 3, d.w - 6, 1, '#958560')
}

function drawFairyLights(c: C, L: Layout, env: Env, emissive: boolean) {
  const span = 36
  const n = Math.ceil(L.W / 7)
  for (let i = 0; i < n; i++) {
    const x = i * 7 + 3
    const ph = (x % span) / span
    const y = L.ceilY + 1 + Math.round(Math.sin(Math.PI * ph) * 4)
    if (!emissive) {
      px(c, x - 3, y - 1, 7, 1, '#6a4a38')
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

// the frame, the sky and the city behind the glass; the curtains are drawn on top later
function drawWindow(c: C, r: Rect, env: Env) {
  px(c, r.x - 1, r.y - 1, r.w + 2, r.h + 2, '#c99a72')
  px(c, r.x, r.y, r.w, r.h, '#f4e3c8')
  px(c, r.x + 2, r.y + 2, r.w - 4, r.h - 4, '#0a0d1e')
  const g = { x: r.x + 2, y: r.y + 2, w: r.w - 4, h: r.h - 4 }
  const sky = skyFor(env.hour)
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
    const mx = g.x + Math.round(g.w * 0.76), my = g.y + 6
    disc(c, mx, my, 3, '#f4efd6')
    px(c, mx - 1, my - 1, 1, 1, '#d8d2b4')
    px(c, mx + 1, my + 1, 1, 1, '#d8d2b4')
    glow(c, mx, my, 10, '244,239,214', 0.18)
  } else if (sky.kind === 'day') {
    disc(c, g.x + Math.round(g.w * 0.78), g.y + 6, 3, '#ffe27a')
    for (let k = 0; k < 3; k++) {
      const cxp = g.x + ((Math.floor(hash(k + 40) * g.w) + Math.floor(t * (1 + k * 0.4))) % (g.w + 20)) - 10
      const cyp = g.y + 4 + k * 5
      c.globalAlpha = 0.85
      px(c, cxp, cyp, 9, 2, '#ffffff')
      px(c, cxp + 2, cyp - 1, 5, 1, '#ffffff')
      c.globalAlpha = 1
    }
  }
  // skyline, with the CN Tower
  const bcol = sky.kind === 'day' ? '#5a6a92' : sky.kind === 'night' ? '#0b0e25' : '#2a2140'
  const towerX = g.x + Math.round(g.w * 0.66)
  const towerTop = g.y + Math.round(g.h * 0.12)
  const base = g.y + g.h
  px(c, towerX, towerTop, 1, base - towerTop, bcol)
  px(c, towerX - 1, towerTop + Math.round(g.h * 0.32), 3, 3, bcol)
  px(c, towerX - 2, towerTop + Math.round(g.h * 0.33), 5, 1, bcol)
  if (sky.kind !== 'day' && Math.sin(t * 2.2) > 0) px(c, towerX, towerTop - 1, 1, 1, '#ff4040')
  let x = g.x, i = 0
  while (x < g.x + g.w) {
    const bw = 4 + Math.floor(hash(i * 17 + 2) * 6)
    const bh = 4 + Math.floor(hash(i * 31 + 9) * g.h * 0.36)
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
  // cross bars and the sill
  px(c, r.x + Math.floor(r.w / 2), r.y, 1, r.h, '#f4e3c8')
  px(c, r.x, r.y + Math.round(r.h * 0.45), r.w, 1, '#f4e3c8')
  px(c, r.x - 4, r.y + r.h, r.w + 8, 2, '#f4e3c8')
  px(c, r.x - 4, r.y + r.h + 2, r.w + 8, 1, '#b8916a')
}

// how wide each curtain is right now: wide and touching when closed, a narrow bunch when open
function curtainWidth(r: Rect, open: number) {
  const closed = r.w / 2 + 10
  return Math.round(closed + (7 - closed) * ease(Math.max(0, Math.min(1, open))))
}

// the part of the glass that the curtains leave uncovered
function openGlass(r: Rect, open: number): Rect | null {
  const lw = curtainWidth(r, open)
  const x0 = Math.max(r.x + 2, r.x - 10 + lw)
  const x1 = Math.min(r.x + r.w - 2, r.x + r.w + 10 - lw)
  return x1 - x0 >= 1 ? { x: x0, y: r.y + 2, w: x1 - x0, h: r.h - 4 } : null
}

function drawCurtains(c: C, r: Rect, env: Env) {
  const lw = curtainWidth(r, env.curtain)
  const top = r.y - 3
  const h = r.h + 9
  // rod with gold ends
  px(c, r.x - 13, r.y - 5, r.w + 26, 1, '#4a3226')
  px(c, r.x - 14, r.y - 6, 2, 3, '#d9b25a')
  px(c, r.x + r.w + 12, r.y - 6, 2, 3, '#d9b25a')
  for (const side of [0, 1]) {
    const x0 = side === 0 ? r.x - 10 : r.x + r.w + 10 - lw
    px(c, x0, top, lw, h, '#d9853f')
    // folds: closer together when bunched up
    const step = lw > 12 ? 4 : 2
    for (let k = 1; k < lw; k += step) px(c, x0 + k, top, 1, h, '#b4652b')
    for (let k = 2; k < lw; k += step * 2) px(c, x0 + k, top, 1, h, '#eaa35c')
    px(c, x0, top + h - 1, lw, 1, '#9c5522')
    // rings on the rod
    for (let k = 0; k < lw; k += 4) px(c, x0 + k, top - 1, 2, 1, '#d9b25a')
    if (env.curtain > 0.85) px(c, x0, r.y + Math.round(r.h * 0.55), lw, 2, '#e6c06a')
  }
}

function drawShelf(c: C, L: Layout) {
  const s = L.shelf
  px(c, s.x, s.y, s.w, 2, WOOD)
  px(c, s.x, s.y, s.w, 1, WOOD_HI)
  px(c, s.x + 4, s.y + 2, 2, 3, WOOD_DK)
  px(c, s.x + s.w - 6, s.y + 2, 2, 3, WOOD_DK)
  for (const j of L.jars) {
    px(c, j.x + 2, j.y, 4, 2, '#b08a5a')
    px(c, j.x + 1, j.y + 2, 6, 1, '#6f87a6')
    px(c, j.x, j.y + 3, 8, 9, '#6f87a6')
    px(c, j.x + 1, j.y + 3, 6, 8, '#141a2c')
  }
}

function drawJarLiquid(c: C, L: Layout, env: Env) {
  L.jars.forEach((j, i) => {
    const col = env.jarColors[i] ?? '#c6ff3d'
    const lvl = 5 + (i % 3)
    const top = j.y + 11 - lvl
    px(c, j.x + 1, top, 6, lvl, col)
    c.globalAlpha = 0.45
    px(c, j.x + 1, top, 6, 1, '#ffffff')
    c.globalAlpha = 1
    for (let k = 0; k < 2; k++) {
      const by = top + lvl - 1 - (((env.t * (2 + k) + i * 1.7 + k * 3) % lvl) | 0)
      c.globalAlpha = 0.7
      px(c, j.x + 2 + ((i * 3 + k * 2) % 4), by, 1, 1, '#ffffff')
      c.globalAlpha = 1
    }
    px(c, j.x + 1, j.y + 4, 1, 6, 'rgba(255,255,255,0.35)')
    px(c, j.x + 2, j.y + 7, 4, 2, '#d8cfb6')
    const pulse = 0.7 + 0.3 * Math.sin(env.t * 1.5 + i)
    glow(c, j.x + 4, j.y + 7, 10, hexRgb(col), 0.18 * pulse)
  })
}

function drawDoor(c: C, d: Rect) {
  const { x, y, w, h } = d
  // casing, door, two sunken panels, a brass knob and the "contact" sign
  px(c, x - 3, y - 3, w + 6, h + 3, '#f0dcbc')
  px(c, x - 3, y - 3, w + 6, 1, '#fff1d8')
  px(c, x - 1, y - 1, w + 2, h + 1, '#9c7452')
  px(c, x, y, w, h, '#8a5636')
  px(c, x, y, 1, h, '#a06a46')
  const upH = Math.round(h * 0.34)
  const loY = y + upH + 10
  for (const [py, ph] of [[y + 5, upH], [loY, h - (loY - y) - 5]] as const) {
    px(c, x + 4, py, w - 8, ph, '#76472b')
    px(c, x + 4, py, w - 8, 1, '#5e3820')
    px(c, x + 4, py, 1, ph, '#5e3820')
    px(c, x + 4, py + ph - 1, w - 8, 1, '#a06a46')
  }
  const ky = y + Math.round(h * 0.52)
  px(c, x + w - 6, ky, 3, 3, '#e8c46a')
  px(c, x + w - 6, ky, 1, 1, '#fff0b0')
  px(c, x + w - 6, ky + 4, 3, 1, '#5e3820')
  // the sign on a string
  const sx = x + Math.round(w / 2) - 8
  line(c, sx + 3, y + 12, x + Math.round(w / 2), y + 8, '#3a2a22')
  line(c, sx + 13, y + 12, x + Math.round(w / 2), y + 8, '#3a2a22')
  px(c, sx, y + 12, 17, 9, '#3a2a22')
  px(c, sx + 1, y + 13, 15, 7, '#fbf1dc')
  px(c, sx + 3, y + 15, 11, 1, '#3a3a3a')
  px(c, sx + 3, y + 17, 7, 1, '#e8553a')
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

// a small photo of a flower for the frame on the wall, cut from the Little Bloom picture
export function makePhotoImage(src: HTMLImageElement, w: number, h: number) {
  const sw = src.naturalWidth, sh = src.naturalHeight
  // the big daisy, lower middle of the picture
  const cx = sw * 0.5, cy = sh * 0.64
  const cropH = sh * 0.26
  const cropW = (cropH * w) / h
  let step: HTMLCanvasElement | HTMLImageElement = src
  let sx = cx - cropW / 2, sy = cy - cropH / 2, sW = cropW, sH = cropH
  let cw = w * 8, ch = h * 8
  while (true) {
    const t = document.createElement('canvas')
    t.width = cw
    t.height = ch
    const tc = t.getContext('2d')!
    tc.imageSmoothingQuality = 'high'
    tc.drawImage(step, sx, sy, sW, sH, 0, 0, cw, ch)
    step = t; sx = 0; sy = 0; sW = cw; sH = ch
    if (cw === w) break
    cw = Math.max(w, cw / 2); ch = Math.max(h, ch / 2)
  }
  return step as HTMLCanvasElement
}

function drawPhoto(c: C, r: Rect, img: HTMLCanvasElement | null) {
  px(c, r.x + 1, r.y + 1, r.w, r.h, 'rgba(60,30,10,0.25)')
  px(c, r.x, r.y, r.w, r.h, '#5a3b28')
  px(c, r.x, r.y, r.w, 1, '#7a5238')
  px(c, r.x + 1, r.y + 1, r.w - 2, r.h - 2, '#fbf6ec')
  if (img) c.drawImage(img, r.x + 3, r.y + 3, r.w - 6, r.h - 6)
  else px(c, r.x + 3, r.y + 3, r.w - 6, r.h - 6, '#c9a690')
  // the nail and string
  line(c, r.x + 3, r.y, r.x + Math.floor(r.w / 2), r.y - 4, '#3a2a22')
  line(c, r.x + r.w - 4, r.y, r.x + Math.floor(r.w / 2), r.y - 4, '#3a2a22')
  px(c, r.x + Math.floor(r.w / 2), r.y - 5, 1, 1, '#8a8a8a')
}

function drawCalendar(c: C, r: Rect, env: Env) {
  px(c, r.x + 1, r.y + 1, r.w, r.h, 'rgba(60,30,10,0.25)')
  px(c, r.x, r.y, r.w, r.h, '#fffaf0')
  px(c, r.x, r.y, r.w, 7, '#d9453a')
  px(c, r.x, r.y + r.h - 1, r.w, 1, '#d8cbb4')
  const mon = MONTHS[env.month] ?? 'DEC'
  text3x5(c, r.x + Math.round((r.w - 11) / 2), r.y + 1, mon, '#ffffff')
  const day = String(env.day || 1)
  const dw = day.length * 8 - 2
  text3x5(c, r.x + Math.round((r.w - dw) / 2), r.y + 8, day, '#2a2a30', 2)
  // binding rings
  px(c, r.x + 4, r.y - 1, 1, 2, '#3a3a40')
  px(c, r.x + r.w - 5, r.y - 1, 1, 2, '#3a3a40')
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
  c.globalAlpha = 0.3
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

// a little arcade cabinet: the games live here
function drawArcade(c: C, a: Rect, env: Env, emissive: boolean) {
  const { x, y, w, h } = a
  if (!emissive) {
    c.globalAlpha = 0.3
    ell(c, x + w / 2, y + h, w / 2 + 2, 1, '#000')
    c.globalAlpha = 1
    px(c, x + 1, y + 7, w - 2, h - 7, '#3b1f5e')
    px(c, x, y, w, 8, '#4a2877')
    px(c, x, y, w, 1, '#6a3fa8')
    px(c, x + 1, y + 9, w - 2, 1, '#2a1444')
    px(c, x + 2, y + 10, w - 4, 15, '#1a0f2a')
    px(c, x + 3, y + 11, w - 6, 13, '#05040a')
    px(c, x, y + 26, w, 5, '#5a3290')
    px(c, x, y + 26, w, 1, '#7a52b8')
    px(c, x + 4, y + 27, 1, 3, '#2a1a1a')
    px(c, x + 3, y + 26, 3, 2, '#ff5a6e')
    px(c, x + 10, y + 28, 2, 2, '#ffd35a')
    px(c, x + 13, y + 28, 2, 2, '#5ee0d0')
    px(c, x + 7, y + 34, 4, 5, '#2a1444')
    px(c, x + 8, y + 35, 2, 1, '#e0c070')
    px(c, x + 1, y + h - 2, w - 2, 2, '#2a1444')
    px(c, x + 1, y + 7, 1, h - 7, '#4b2a75')
    return
  }
  const hue = ['#ff5a6e', '#ffd35a', '#5ee0d0', '#b38cff']
  for (let k = 0; k < 4; k++) px(c, x + 2 + k * 4, y + 2, 3, 3, hue[(k + Math.floor(env.t * 2)) % 4])
  const sx = x + 3
  const sy = y + 11
  const sw = w - 6
  const sh = 13
  const t = env.reduced ? 0 : env.t
  px(c, sx, sy, sw, sh, '#0d0a24')
  for (let k = 0; k < 6; k++) px(c, sx + ((k * 5 + Math.floor(t * 8)) % sw), sy + 1 + ((k * 7) % (sh - 2)), 1, 1, '#4a4a8a')
  const bx = sx + Math.floor((Math.sin(t * 1.3) + 1) / 2 * (sw - 3))
  px(c, bx, sy + sh - 3, 3, 2, '#5ee0d0')
  const ey = sy + 1 + Math.floor((t * 6) % (sh - 5))
  px(c, sx + 2 + Math.floor(hash(Math.floor(t * 6 / (sh - 5))) * (sw - 4)), ey, 2, 2, '#ff5a6e')
  c.globalAlpha = 0.25
  for (let yy = sy; yy < sy + sh; yy += 2) px(c, sx, yy, sw, 1, '#000')
  c.globalAlpha = 1
  glow(c, x + w / 2, y + 17, 22, '150,120,255', 0.12)
  glow(c, x + w / 2, y + 3, 14, '255,180,120', 0.1)
}

// the acoustic guitar on its stand: the band's songs play from here
function drawGuitar(c: C, g: Rect, env: Env) {
  const b = g.y + g.h
  const cx = g.x + 9
  c.globalAlpha = 0.3
  ell(c, cx, b, 8, 1, '#000')
  c.globalAlpha = 1
  line(c, g.x + 2, b, cx, b - 12, '#1d1b22')
  line(c, g.x + 16, b, cx, b - 12, '#1d1b22')
  const lo = b - 11, up = b - 21
  disc(c, cx, lo, 7, '#5a1d12')
  disc(c, cx, up, 5, '#5a1d12')
  disc(c, cx, lo, 6, '#8a2f1c')
  disc(c, cx, up, 4, '#8a2f1c')
  disc(c, cx, lo, 4, '#c8582a')
  disc(c, cx, up, 2, '#c8582a')
  disc(c, cx, lo, 2, '#e8964a')
  disc(c, cx, b - 16, 2, '#1a0f0a')
  px(c, cx - 2, lo + 3, 5, 1, '#2a160e')
  px(c, cx - 1, g.y + 6, 2, up - 4 - (g.y + 6), '#4e3426')
  for (let y = g.y + 9; y < up - 4; y += 3) px(c, cx - 1, y, 2, 1, '#c9b48a')
  px(c, cx - 2, g.y, 4, 7, '#3a261c')
  for (let k = 0; k < 3; k++) {
    px(c, cx - 3, g.y + 1 + k * 2, 1, 1, '#d8d0b0')
    px(c, cx + 2, g.y + 1 + k * 2, 1, 1, '#d8d0b0')
  }
  const wob = env.playing && env.bass > 0.55 && Math.floor(env.t * 30) % 2 ? 1 : 0
  c.globalAlpha = 0.6
  px(c, cx + wob, g.y + 6, 1, g.h - 15, '#efe9d6')
  c.globalAlpha = 1
}

// ---------- the monstera ----------

const LEAVES = [
  { dx: -1, dy: -26, rx: 6, ry: 4, tilt: 0 },
  { dx: 9, dy: -22, rx: 7, ry: 5, tilt: 1 },
  { dx: -9, dy: -19, rx: 7, ry: 5, tilt: -1 },
  { dx: 1, dy: -14, rx: 6, ry: 4, tilt: 0 },
  { dx: -11, dy: -8, rx: 6, ry: 4, tilt: -1 },
  { dx: 11, dy: -10, rx: 6, ry: 4, tilt: 1 }
]

function leaf(c: C, cx: number, cy: number, rx: number, ry: number, tilt: number) {
  for (let dy = -ry; dy <= ry; dy++) {
    const w = Math.floor(rx * Math.sqrt(Math.max(0, 1 - (dy / (ry + 0.5)) ** 2)) + 0.3)
    const sx = Math.round(-tilt * dy * 0.5)
    const x0 = cx + sx - w
    px(c, x0, cy + dy, w * 2 + 1, 1, dy < 0 ? '#58b860' : '#43a052')
    px(c, x0, cy + dy, 1, 1, '#2c7a3c')
    px(c, x0 + w * 2, cy + dy, 1, 1, '#2c7a3c')
  }
  // midrib and the splits that make it a monstera leaf
  if (tilt === 0) {
    px(c, cx, cy - ry + 1, 1, ry * 2 - 1, '#7fd27e')
    for (const dy of [-2, 0, 2]) {
      const w = Math.floor(rx * Math.sqrt(Math.max(0, 1 - (dy / (ry + 0.5)) ** 2)))
      px(c, cx - w, cy + dy, 3, 1, '#1f5a2c')
      px(c, cx + w - 2, cy + dy, 3, 1, '#1f5a2c')
    }
  } else {
    line(c, cx - tilt * (rx - 1), cy + 1, cx + tilt * (rx - 1), cy - 1, '#7fd27e')
    for (const k of [-3, 0, 3]) {
      const xx = cx + tilt * k
      px(c, xx, cy - ry + (tilt * k > 0 ? 0 : 1), 1, 3, '#1f5a2c')
      px(c, xx, cy + ry - 2 - (tilt * k > 0 ? 1 : 0), 1, 3, '#1f5a2c')
    }
  }
}

// a classic watering can: handle over the top, long spout, sprinkler head
const CAN = {
  rows: [
    '...ooooooo...........',
    '..obbbbbbbo..........',
    '.obooooooobo.....ooo.',
    '.obo.....obo....oyyyo',
    '.ooooooooooo...oyhyyo',
    '.obbbbbbbbbo...oyyyho',
    '.obbbbbbbbbo..obyhyyo',
    '.odddddddddo.obbooyo.',
    '.obbbbbbbbboobbbo.oo.',
    'obllbbbbbbbbbbbo.....',
    'obllbbbbbbbbbbo......',
    'obllbbbbbbbbbo.......',
    'obllbbbbbbbbbo.......',
    'obbbbbbbbbbbbo.......',
    '.ooooooooooooo.......'
  ],
  pal: { o: '#24384a', b: '#5aa6d6', d: '#3f80ad', l: '#c9ecff', y: '#9ccbe6', h: '#2f6f99' }
}
const HEART = ['.#.#.', '#####', '#####', '.###.', '..#..']

function drawPlant(c: C, p: Rect, env: Env) {
  const bottom = p.y + p.h
  const cx = p.x + Math.floor(p.w / 2)
  const potTop = bottom - 11
  // sway: a gentle breath, and a happy wiggle after watering
  const a = env.waterAge
  let sway = env.reduced ? 0 : Math.sin(env.t * 0.7) * 0.45
  if (a > 0.9 && a < 5) sway += Math.sin((a - 0.9) * 8) * 1.7 * Math.exp(-(a - 0.9) * 0.9)
  c.globalAlpha = 0.3
  ell(c, cx, bottom, 11, 1, '#000')
  c.globalAlpha = 1
  // stems first, leaves over them
  for (const l of LEAVES) {
    const lift = -l.dy / 26
    const lx = cx + l.dx + Math.round(sway * lift * 2)
    line(c, cx + Math.sign(l.dx), potTop, lx - l.tilt * 2, potTop + l.dy + l.ry - 1, '#2f7a3c')
  }
  for (const l of LEAVES) {
    const lift = -l.dy / 26
    leaf(c, cx + l.dx + Math.round(sway * lift * 2), potTop + l.dy, l.rx, l.ry, l.tilt)
  }
  // a woven basket pot
  for (let k = 0; k < 11; k++) {
    const inset = Math.floor(k / 4)
    px(c, cx - 9 + inset, potTop + k, 19 - inset * 2, 1, k % 3 === 1 ? '#a87a46' : '#c49558')
  }
  for (let k = 0; k < 19; k += 3) px(c, cx - 9 + k, potTop + 1, 1, 9, 'rgba(110,70,30,0.35)')
  px(c, cx - 10, potTop - 1, 21, 2, '#d8ae6e')
  px(c, cx - 10, potTop - 1, 21, 1, '#e8c487')

  if (a < 0) return
  // the watering can comes in, tips, and leaves again
  const inA = Math.min(1, a / 0.4)
  const outA = a > 2.6 ? Math.max(0, 1 - (a - 2.6) / 0.4) : 1
  const alpha = Math.min(inA, outA)
  if (alpha > 0) {
    const pouring = a > 0.45 && a < 2.5
    const bob = pouring && !env.reduced ? Math.round(Math.sin(a * 9) * 0.6) : 0
    const cxCan = p.x - 2 + Math.round((1 - inA) * -8)
    const cyCan = p.y - 19 + bob
    c.globalAlpha = alpha
    sprite(c, cxCan, cyCan, CAN.rows, CAN.pal)
    c.globalAlpha = 1
    if (pouring) {
      // drops sprinkle out of the head and fall onto the leaves
      for (let k = 0; k < 9; k++) {
        const ph = (a * 2.2 + k / 9) % 1
        const spread = (k % 3) - 1
        c.globalAlpha = 0.95 - ph * 0.45
        px(c, cxCan + 20 + Math.round(ph * (2 + spread * 2)), cyCan + 6 + Math.round(ph * ph * 18 + ph * 4), 1, 2, '#8fd8ff')
      }
      c.globalAlpha = 1
    }
  }
  // hearts float up once the plant has had its drink
  for (const [ts, ox] of [[1.3, -7], [1.7, 5], [2.1, -1], [2.5, 8], [2.9, -10]] as const) {
    const age = a - ts
    if (age < 0 || age > 1.8) continue
    c.globalAlpha = Math.max(0, 1 - age / 1.8)
    sprite(c, cx + ox - 2 + Math.round(Math.sin(age * 5 + ox) * 1), p.y - 2 - Math.round(age * 11), HEART, { '#': '#ff6b8a' })
    c.globalAlpha = 1
  }
}


// ---------- the bunny, the piggy bank and the banner ----------

const BUN = { o: '#6e5a55', w: '#fbf7f0', s: '#e6dacb', p: '#f5a3b7', k: '#3a2a2a', c: '#ffb3c4', n: '#f07f9a', e: '#ffffff' }
const ZZ = ['####', '..#.', '.#..', '####']
// asleep: a round loaf, one ear laid back, eye shut, pink cheeks
const BUN_SLEEP = [
  '........oooo...........',
  '.....ooowwwwooo........',
  '....owppppppppwoo......',
  '....owwwwwwwwwwwwooo...',
  '...oooooooooooowwwwwo..',
  '..owwwwwwwwwwwwwwwwwwo.',
  '.owwwwwwwwwwwwwkkkwwwwo',
  'owwwwwwwwwwwwwwwwwwwwwo',
  'owwwwwwwwwwwwwwwwwccwwn',
  'owwwwwwwwwwwwwwwwwwwwwo',
  '.owwwwwwwwwwwwwwwwwwwo.',
  '..owwwwwwwwwwwwowwwwo..',
  '...ossssssssssoswwso...',
  '....oooooooooooooooo...'
]
// awake: sitting up, ears high
const BUN_SIT = [
  '.......oo.oo....',
  '......owpowpo...',
  '......owpowpo...',
  '......owpowpo...',
  '......owpowpo...',
  '......owwowwo...',
  '.....oowwwwwoo..',
  '....owwwwwwwwwo.',
  '....owwwwwwkkwo.',
  '....owwwwwwkewwo',
  '....owwwwwwccwno',
  '..oooowwwwwwwwo.',
  '.owwwwwwwwwwwo..',
  'owwwwwwwwwwwwwo.',
  'owwwwwwwwwwwwwo.',
  '.owwwwwwwwwwwwwo',
  '.owwwwwwwwwwwwwo',
  '..owwwwwwwwwwwo.',
  '...osssssowwso..',
  '....ooooooooo...'
]
// mid-hop: stretched out, ears swept back
const BUN_HOP = [
  '..........oo.oo...',
  '.........owpowpo..',
  '........owpowpo...',
  '.......owpowpo....',
  '.......owwowwoo...',
  '......oowwwwwwwo..',
  '.....owwwwwwwwwwo.',
  '..oooowwwwwwwkkwo.',
  '.owwwwwwwwwwwkewwo',
  'owwwwwwwwwwwwwccno',
  'owwwwwwwwwwwwwwwo.',
  '.owwwwwwwwwwwwwo..',
  '..owwwossowwwso...',
  '..oo...oo..oo.....'
]
const flip = (rows: string[]) => rows.map((r) => r.split('').reverse().join(''))
const BUN_SIT_L = flip(BUN_SIT)
const BUN_HOP_L = flip(BUN_HOP)

// a white bunny asleep by the desk; tapped, it wakes, hops out and back, and dozes off again
function drawBunny(c: C, home: Rect, env: Env) {
  const a = env.bunnyAge
  const floor = home.y + home.h
  c.globalAlpha = 0.25
  if (a < 0 || a >= 5.2) {
    ell(c, home.x + 11, floor - 1, 11, 1, '#000')
    c.globalAlpha = 1
    // a slow breath: the back rises by a pixel now and then
    const breath = !env.reduced && Math.sin(env.t * 1.6) > 0.3 ? 1 : 0
    sprite(c, home.x, floor - BUN_SLEEP.length - breath, BUN_SLEEP.slice(0, 5), BUN)
    sprite(c, home.x, floor - BUN_SLEEP.length + 5, BUN_SLEEP.slice(5), BUN)
    if (breath) sprite(c, home.x, floor - BUN_SLEEP.length + 4, [BUN_SLEEP[5]], BUN)
    if (!env.reduced) {
      for (let k = 0; k < 2; k++) {
        const ph = (env.t / 2.4 + k * 0.5) % 1
        c.globalAlpha = 1 - ph
        sprite(c, home.x + 18 + Math.round(ph * 5), floor - 18 - Math.round(ph * 10), ZZ, { '#': '#c9d6ff' })
      }
      c.globalAlpha = 1
    }
    return
  }
  let dx = 0, lift = 0, dir = 1, air = false
  if (a >= 0.4 && a < 4.4) {
    const i = Math.floor((a - 0.4) / 0.5)
    const f = ((a - 0.4) % 0.5) / 0.5
    dir = i < 4 ? 1 : -1
    dx = i < 4 ? (i + f) * 5 : (8 - i - f) * 5
    air = f < 0.8
    lift = air ? Math.sin((Math.PI * f) / 0.8) * 6 : 0
  }
  const x = home.x + 4 + Math.round(dx)
  ell(c, x + 8, floor - 1, air ? 5 : 8, 1, '#000')
  c.globalAlpha = 1
  if (air) {
    sprite(c, x, floor - BUN_HOP.length - Math.round(lift), dir > 0 ? BUN_HOP : BUN_HOP_L, BUN)
  } else {
    sprite(c, x, floor - BUN_SIT.length, dir > 0 ? BUN_SIT : BUN_SIT_L, BUN)
  }
  // a little "!" as it wakes
  if (a < 0.4) sprite(c, x + 16, floor - 26, ['#', '#', '#', '.', '#'], { '#': '#ffe08a' })
}

// a pink piggy bank on the arcade, with a gold bitcoin beside it
function drawPiggy(c: C, r: Rect, env: Env, emissive: boolean) {
  const b = r.y + r.h
  if (emissive) {
    if (Math.sin(env.t * 1.3) > 0.85) px(c, r.x + 11, b - 7, 1, 1, '#fffbe0')
    return
  }
  const cx = r.x + 6
  ell(c, cx, b - 4, 6, 4, '#9c4a62')
  ell(c, cx, b - 4, 5, 3, '#f4a6b8')
  px(c, cx - 3, b - 7, 4, 1, '#f9c6d2')
  px(c, cx - 7, b - 6, 2, 3, '#9c4a62')
  px(c, cx - 7, b - 5, 1, 1, '#f9c6d2')
  px(c, cx - 3, b - 9, 2, 2, '#9c4a62')
  px(c, cx - 4, b - 5, 1, 1, '#3a2a2a')
  px(c, cx - 1, b - 8, 3, 1, '#5a2030')
  px(c, cx - 3, b - 1, 2, 1, '#9c4a62')
  px(c, cx + 2, b - 1, 2, 1, '#9c4a62')
  px(c, cx + 6, b - 5, 1, 1, '#9c4a62')
  // the coin, standing on its edge
  const kx = r.x + r.w - 4, ky = b - 4
  disc(c, kx, ky, 4, '#8a5a10')
  disc(c, kx, ky, 3, '#f0b52c')
  px(c, kx - 2, ky - 3, 1, 2, '#ffe08a')
  text3x5(c, kx - 1, ky - 2, 'B', '#8a5a10')
  px(c, kx - 1, ky - 3, 1, 1, '#8a5a10')
  px(c, kx - 1, ky + 3, 1, 1, '#8a5a10')
}

// a felt banner with a heart: the charities I help
function drawBanner(c: C, r: Rect) {
  const { x, y, w, h } = r
  px(c, x - 1, y, w + 2, 1, '#6a4a2a')
  px(c, x - 2, y - 1, 2, 2, '#d9b25a')
  px(c, x + w, y - 1, 2, 2, '#d9b25a')
  line(c, x + 2, y, x + Math.floor(w / 2), y - 4, '#3a2a22')
  line(c, x + w - 3, y, x + Math.floor(w / 2), y - 4, '#3a2a22')
  const notch = 4
  for (let k = 0; k < h; k++) {
    const left = k >= h - notch ? Math.round(((k - (h - notch)) / notch) * (w / 2)) : 0
    px(c, x, y + 1 + k, Math.max(0, w / 2 - left), 1, '#2f7a6a')
    px(c, x + w / 2 + left, y + 1 + k, Math.max(0, w / 2 - left), 1, '#2f7a6a')
  }
  px(c, x + 1, y + 2, w - 2, 1, '#4c9c88')
  px(c, x + 1, y + h - notch - 1, w - 2, 1, '#f0d29a')
  sprite(c, x + Math.round(w / 2) - 4, y + 6, ['.##.##.', '#######', '#######', '.#####.', '..###..', '...#...'], { '#': '#ff6b8a' })
  px(c, x + Math.round(w / 2) - 3, y + 7, 1, 1, '#ffd0dc')
}

// ---------- notes floating out of the guitar ----------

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
  if (spawn && notes.length < 12) {
    const g = L.hot.guitar
    const cols = ['#c6ff3d', '#ffe2b8', '#ff8fd0', '#7aa7ff']
    notes.push({ x: g.x + 6, y: g.y + 14, life: 1.6, vx: 2 + Math.random() * 5, col: cols[Math.floor(Math.random() * cols.length)] })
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
    px(c, x, y, 1, 1, (i + phase) % 4 < 2 ? '#fff6dc' : '#3a2418')
    i++
  }
  for (let x = x0; x <= x1; x++) dot(x, y0)
  for (let y = y0 + 1; y <= y1; y++) dot(x1, y)
  for (let x = x1 - 1; x >= x0; x--) dot(x, y1)
  for (let y = y1 - 1; y > y0; y--) dot(x0, y)
}

// ---------- one frame ----------

export function drawFrame(c: C, L: Layout, env: Env, art: Art, notes: Note[]) {
  const h = L.hot
  c.globalCompositeOperation = 'source-over'
  c.globalAlpha = 1
  drawCeiling(c, L)
  drawWallAndFloor(c, L)
  drawFairyLights(c, L, env, false)
  drawShelf(c, L)
  drawWindow(c, L.win, env)
  drawCurtains(c, L.win, env)
  drawPoster(c, h.poster, art.poster)
  drawCalendar(c, h.calendar, env)
  drawPhoto(c, h.photo, art.photo)
  drawBanner(c, h.banner)
  drawDoor(c, h.door)
  drawArcade(c, h.arcade, env, false)
  drawDesk(c, L)
  drawMonitor(c, h.monitor)
  drawLamp(c, h.lamp, env, false)
  drawRadio(c, h.radio, env, false)
  drawGuitar(c, h.guitar, env)
  drawPlant(c, h.plant, env)
  drawPiggy(c, h.piggy, env, false)
  drawBunny(c, h.bunny, env)

  // night falls over everything but the open part of the window, then the things that give off light
  const glass = openGlass(L.win, env.curtain)
  c.fillStyle = `rgba(20,8,10,${darkness(env)})`
  c.beginPath()
  c.rect(0, 0, L.W, L.H)
  if (glass) {
    const plantTop = L.portrait ? Infinity : h.plant.y
    const gh = Math.min(glass.h, plantTop - glass.y)
    if (gh > 0) c.rect(glass.x, glass.y, glass.w, gh)
  }
  c.fill('evenodd')
  const sky = skyFor(env.hour)
  c.globalCompositeOperation = 'lighter'
  const wc = L.win
  const open = ease(env.curtain)
  glow(c, wc.x + wc.w / 2, wc.y + wc.h, 60, sky.kind === 'day' ? '190,220,255' : '110,130,255', (sky.kind === 'day' ? 0.16 : 0.07) * open)
  // light through closed curtains in the daytime, and a sliver between them
  if (sky.kind !== 'night') glow(c, wc.x + wc.w / 2, wc.y + wc.h / 2, 30, '255,210,140', 0.14 * (1 - open))
  c.globalCompositeOperation = 'source-over'
  if (env.curtain < 0.02) {
    c.globalAlpha = sky.kind === 'night' ? 0.35 : 0.6
    px(c, wc.x + wc.w / 2, wc.y + 1, 1, wc.h - 2, sky.kind === 'night' ? '#6a7ab8' : '#fff2cf')
    c.globalAlpha = 1
  }
  drawScreen(c, h.monitor, env)
  drawArcade(c, h.arcade, env, true)
  drawPiggy(c, h.piggy, env, true)
  drawJarLiquid(c, L, env)
  drawRadio(c, h.radio, env, true)
  px(c, h.door.x, h.door.y + h.door.h - 1, h.door.w, 1, '#ffcf8a')
  c.globalCompositeOperation = 'lighter'
  drawLamp(c, h.lamp, env, true)
  drawFairyLights(c, L, env, true)
  if (env.lampOn) glow(c, L.W / 2, L.floorY * 0.5, Math.max(L.W, L.H) * 0.7, '255,170,90', 0.07)
  if (env.playing) glow(c, h.guitar.x + 9, h.guitar.y + 30, 18, '255,190,120', 0.08 + env.bass * 0.12)
  c.globalCompositeOperation = 'source-over'
  drawNotes(c, notes)
  if (env.hover) {
    const r = env.hover.startsWith('jar:') ? L.jars[Number(env.hover.slice(4))] : h[env.hover]
    if (r) drawOutline(c, r, env.t)
  }
}
