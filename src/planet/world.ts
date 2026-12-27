// Mapa quadrado e periódico: quem sai por uma borda entra pela oposta.
export const SIZE = 64

type RGB = [number, number, number]

const hex = (value: string): RGB => {
  const n = parseInt(value.slice(1), 16)
  return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]
}

const GRASS = ['#2f7d4a', '#378a50', '#2a7345'].map(hex)
const HIGH_GRASS = ['#5aa552', '#66b058', '#519a4d'].map(hex)
const LEAVES = ['#14533a', '#1a6043', '#0f4732'].map(hex)
const FLOWERS = ['#ff7a59', '#fff4d6', '#f2568c'].map(hex)
const SOIL = hex('#9a4f2e')
const WATER = hex('#2f9fc4')
const SAND = hex('#f0d59a')
const WALL = hex('#fff8e8')
const ROOF = hex('#d9472b')
const TRUNK = hex('#6b3a22')
const CLOUD = hex('#ffffff')

// As sete colinas de Garanhuns: x, z, altura, raio.
const HILLS = [
  [10, 12, 2.6, 6],
  [28, 7, 2.1, 5],
  [47, 13, 3, 6.5],
  [57, 33, 2.3, 5.5],
  [40, 40, 2.8, 5],
  [20, 53, 2.4, 6],
  [6, 36, 2.2, 5],
]

const TOWN = { x: 31, z: 30 }
const LAKE = { x: 24, z: 39 }

const hash = (x: number, z: number, salt = 0) => {
  const s = Math.sin(x * 127.1 + z * 311.7 + salt * 74.7) * 43758.5453
  return s - Math.floor(s)
}

const wrapDelta = (a: number, b: number) => {
  const d = Math.abs(a - b)
  return Math.min(d, SIZE - d)
}

const distance = (x: number, z: number, p: { x: number; z: number }) =>
  Math.hypot(wrapDelta(x, p.x), wrapDelta(z, p.z))

const heightAt = (x: number, z: number) => {
  let h = 0
  for (const [hx, hz, top, radius] of HILLS) {
    const d = distance(x, z, { x: hx, z: hz })
    h += top * Math.exp(-(d * d) / (radius * radius))
  }
  return Math.round(h * 2) / 2
}

/** Cada caixa ocupa 8 floats: x, z, y0, y1, meia largura, r, g, b. */
export const FLOATS_PER_BOX = 8

export function buildWorld(): Float32Array {
  const data: number[] = []
  const box = (x: number, z: number, y0: number, y1: number, half: number, c: RGB) =>
    data.push(x, z, y0, y1, half, ...c)
  const pick = (colors: RGB[], x: number, z: number, salt = 0) =>
    colors[Math.floor(hash(x, z, salt) * colors.length)]

  for (let x = 0; x < SIZE; x++) {
    for (let z = 0; z < SIZE; z++) {
      const h = heightAt(x, z)
      const town = distance(x, z, TOWN)
      const lake = distance(x, z, LAKE) + hash(x, z, 9) * 0.8
      const wet = lake < 4.2 && h < 1

      box(x, z, -1.6, h - 0.4, 0.5, SOIL)
      if (wet) {
        box(x, z, h - 0.4, h - 0.2, 0.5, WATER)
        continue
      }
      const ground = lake < 5.2 && h < 1 ? SAND : pick(h >= 1.5 ? HIGH_GRASS : GRASS, x, z)
      box(x, z, h - 0.4, h, 0.5, ground)
      if (ground === SAND) continue

      const r = hash(x, z, 3)
      if (x === TOWN.x && z === TOWN.z) {
        box(x, z, h, h + 1.3, 0.4, WALL)
        box(x, z, h + 1.3, h + 1.9, 0.26, WALL)
        box(x, z, h + 1.9, h + 2.4, 0.14, ROOF)
      } else if (town < 8 && town > 1.5 && x % 2 === 1 && z % 2 === 0 && r < 0.8) {
        const tall = 0.45 + hash(x, z, 5) * 0.45
        box(x, z, h, h + tall, 0.4, WALL)
        box(x, z, h + tall, h + tall + 0.2, 0.47, ROOF)
        box(x, z, h + tall + 0.2, h + tall + 0.4, 0.27, ROOF)
      } else if (town >= 7 && r < 0.17) {
        const tall = 0.7 + hash(x, z, 6) * 0.6
        box(x, z, h, h + 0.4, 0.12, TRUNK)
        box(x, z, h + 0.35, h + 0.35 + tall, 0.42, pick(LEAVES, x, z, 2))
        box(x, z, h + 0.35 + tall, h + 0.6 + tall, 0.24, pick(LEAVES, x, z, 4))
      } else if (r > 0.95) {
        box(x, z, h, h + 0.22, 0.17, pick(FLOWERS, x, z, 7))
      }
    }
  }

  const clouds = [[17, 27], [41, 24], [50, 41], [27, 58], [60, 8], [2, 50]]
  for (const [cx, cz] of clouds) {
    for (let i = -2; i <= 2; i++) {
      for (let j = -1; j <= 1; j++) {
        if (Math.abs(i) + Math.abs(j) > 2 || hash(cx + i, cz + j, 8) < 0.15) continue
        box((cx + i + SIZE) % SIZE, (cz + j + SIZE) % SIZE, 3.3, 3.65 + hash(i, j, cx) * 0.25, 0.5, CLOUD)
      }
    }
  }
  return new Float32Array(data)
}
