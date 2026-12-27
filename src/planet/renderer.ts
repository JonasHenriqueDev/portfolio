import { buildWorld, FLOATS_PER_BOX, SIZE } from './world'

const RADIUS = SIZE / (2 * Math.PI)
const MIN_CURVATURE = 0.0015

// O mundo continua plano na memória. A curvatura só existe aqui, no vertex shader:
// cada ponto é dobrado em volta do centro da câmera e a altura cresce em exponencial.
const VERTEX = `#version 300 es
precision highp float;
layout(location=0) in vec3 corner;
layout(location=1) in vec3 normal;
layout(location=2) in vec2 place;
layout(location=3) in vec3 span;
layout(location=4) in vec3 tint;
uniform vec2 center, scale;
uniform float k, tilt, lift, size, dist;
out vec3 color;
void main() {
  vec2 cell = mod(place - center + size * .5, size) - size * .5;
  vec2 q = cell + corner.xz * span.z;
  float d = max(length(q), 1e-4);
  vec2 dir = q / d;
  float angle = min(d * k, 3.14159);
  float r = exp(mix(span.x, span.y, corner.y) * k) / k;
  float s = sin(angle), c = cos(angle);
  // r*c - 1/k perde precisão quando k tende a zero, então a conta é reagrupada
  float h = mix(span.x, span.y, corner.y);
  float up = k < .004 ? h - d * d * k * .5 : r * c - 1. / k;
  vec3 p = vec3(dir.x * s * r, up + lift, dir.y * s * r);

  float radial = dot(normal.xz, dir);
  vec2 side = vec2(-dir.y, dir.x);
  vec3 n = normal.y * vec3(dir.x * s, c, dir.y * s)
         + radial * vec3(dir.x * c, -s, dir.y * c)
         + dot(normal.xz, side) * vec3(side.x, 0., side.y);

  float ct = cos(tilt), st = sin(tilt);
  mat3 view = mat3(1, 0, 0,  0, ct, st,  0, -st, ct);
  vec3 v = view * p;
  vec3 vn = view * n;
  float light = clamp(dot(normalize(vn), normalize(vec3(-.5, .55, .9))), 0., 1.);
  color = mix(tint * vec3(.5, .56, .68), tint * 1.08, .15 + .85 * light);

  float depth = dist - v.z;
  gl_Position = length(cell) > size * .5
    ? vec4(2., 2., 2., 1.)
    : vec4(v.xy * scale, (depth - dist) / 60. * depth, depth);
}`

const FRAGMENT = `#version 300 es
precision mediump float;
in vec3 color;
out vec4 pixel;
void main() { pixel = vec4(min(color, 1.), 1.); }`

// Cinco faces: a de baixo nunca aparece.
function cubeVertices() {
  const out: number[] = []
  const face = (n: number[], a: number[], b: number[], c: number[], d: number[]) => {
    for (const p of [a, b, c, a, c, d]) out.push(...p, ...n)
  }
  face([0, 1, 0], [-1, 1, -1], [-1, 1, 1], [1, 1, 1], [1, 1, -1])
  face([1, 0, 0], [1, 0, -1], [1, 1, -1], [1, 1, 1], [1, 0, 1])
  face([-1, 0, 0], [-1, 0, -1], [-1, 0, 1], [-1, 1, 1], [-1, 1, -1])
  face([0, 0, 1], [-1, 0, 1], [1, 0, 1], [1, 1, 1], [-1, 1, 1])
  face([0, 0, -1], [-1, 0, -1], [-1, 1, -1], [1, 1, -1], [1, 0, -1])
  return new Float32Array(out)
}

export type PlanetView = { x: number; z: number; roundness: number }

export function createPlanet(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: true })
  if (!gl) return null

  const program = gl.createProgram()
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type)
    if (!shader) return null
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null
  gl.useProgram(program)

  const attribute = (index: number, count: number, stride: number, offset: number, divisor: number) => {
    gl.enableVertexAttribArray(index)
    gl.vertexAttribPointer(index, count, gl.FLOAT, false, stride * 4, offset * 4)
    gl.vertexAttribDivisor(index, divisor)
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, cubeVertices(), gl.STATIC_DRAW)
  attribute(0, 3, 6, 0, 0)
  attribute(1, 3, 6, 3, 0)

  const world = buildWorld()
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, world, gl.STATIC_DRAW)
  attribute(2, 2, FLOATS_PER_BOX, 0, 1)
  attribute(3, 3, FLOATS_PER_BOX, 2, 1)
  attribute(4, 3, FLOATS_PER_BOX, 5, 1)

  const uniform = (name: string) => gl.getUniformLocation(program, name)
  const u = {
    center: uniform('center'),
    scale: uniform('scale'),
    k: uniform('k'),
    tilt: uniform('tilt'),
    lift: uniform('lift'),
    size: uniform('size'),
    dist: uniform('dist'),
  }
  gl.enable(gl.DEPTH_TEST)
  gl.clearColor(0, 0, 0, 0)

  return {
    draw({ x, z, roundness }: PlanetView) {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      const width = Math.round(canvas.clientWidth * ratio)
      const height = Math.round(canvas.clientHeight * ratio)
      if (!width || !height) return
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width
        canvas.height = height
      }
      gl.viewport(0, 0, width, height)
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)

      const k = MIN_CURVATURE + (1 / RADIUS - MIN_CURVATURE) * roundness
      const dist = 62
      // o mapa aberto é bem mais largo que o planeta, então a câmera afasta
      const edge = Math.min((SIZE / 2) * k, Math.PI)
      const outline = edge > Math.PI / 2 ? 1 / k : Math.sin(edge) / k
      const reach = outline + 3.5 + 2.6 * roundness
      const zoom = dist / reach
      gl.uniform2f(u.center, x, z)
      gl.uniform2f(u.scale, zoom * Math.min(1, height / width), zoom * Math.min(1, width / height))
      gl.uniform1f(u.k, k)
      gl.uniform1f(u.tilt, 0.72 + 0.55 * roundness)
      gl.uniform1f(u.lift, (1 - Math.cos(edge)) / k / 2)
      gl.uniform1f(u.size, SIZE)
      gl.uniform1f(u.dist, dist)
      gl.drawArraysInstanced(gl.TRIANGLES, 0, 30, world.length / FLOATS_PER_BOX)
    },
  }
}
