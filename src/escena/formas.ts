const R = Math.random;
const TAU = Math.PI * 2;
/** Granos por planta. */
const K = 76;
export const FUENTE_LOGO = '900 250px "Anybody Variable", "Arial Black", sans-serif';

/** Muestrea el logotipo en un canvas 2D y reparte los granos adentro de las letras. */
export function palabra(N: number): Float32Array<ArrayBuffer> {
  const c = document.createElement('canvas');
  c.width = 1000;
  c.height = 300;
  const x = c.getContext('2d', { willReadFrequently: true })!;
  x.font = FUENTE_LOGO;
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  const k = Math.min(1, 960 / x.measureText('Hondo').width);
  x.setTransform(k, 0, 0, 1, 500, 160);
  x.fillText('Hondo', 0, 0);
  const d = x.getImageData(0, 0, 1000, 300).data,
    pts: number[] = [];
  for (let j = 0; j < 300; j += 2) for (let i = 0; i < 1000; i += 2) if (d[(j * 1000 + i) * 4 + 3] > 128) pts.push(i, j);
  const o = new Float32Array(N * 3);
  for (let n = 0; n < N; n++) {
    const q = (((R() * pts.length) / 2) | 0) * 2;
    o.set([(pts[q] + R() * 2 - 500) / 500, -(pts[q + 1] + R() * 2 - 150) / 500, (R() - 0.5) * 0.09], n * 3);
  }
  return o;
}

/** Trigo, maíz y soja comparten la posición de cada planta: por eso se puede pasar de uno a otro. */
export function cultivos(N: number, rr: Float32Array, aspF: number): Float32Array<ArrayBuffer>[] {
  const a = [0, 1, 2].map(() => new Float32Array(N * 3)),
    G = -0.62;
  let bx = 0,
    bz = 0,
    lean = 0,
    gi2 = 0,
    al = 1;
  for (let n = 0; n < N; n++) {
    if (n % K == 0) {
      const d = 0.42 + 0.9 * R();
      bz = 4.5 - 4.5 / d;
      bx = ((R() * 2 - 1) * 1.18 * aspF) / d;
      lean = (R() - 0.35) * 0.16;
      gi2 = R() * TAU;
      al = (aspF < 0.95 ? 0.78 : 1) * (0.92 + R() * 0.16);
    }
    const w = rr[n * 4 + 3],
      s = rr[n * 4] < 0.5 ? -1 : 1,
      u = R(),
      q = R();
    let x, y, z;
    // trigo: espiga de dos hileras, caña y hoja
    if (w < 0.45) {
      const t = w / 0.45;
      y = 0.5 + 0.23 * t;
      x = s * 0.015 * (1.1 - 0.7 * t);
      z = (q - 0.5) * 0.02;
    } else if (w < 0.86) {
      y = ((w - 0.45) / 0.41) * 0.5;
      x = z = 0;
    } else {
      const t = (w - 0.86) / 0.14;
      y = 0.2 + 0.2 * t - 0.16 * t * t;
      x = 0.13 * t * (gi2 > 3 ? 1 : -1);
      z = 0;
    }
    a[0].set([bx + x + lean * y * y * 2, G + y * al, bz + z], n * 3);
    // maíz: caña, cuatro hojas arqueadas, choclo y panoja
    if (w < 0.45) {
      const t = w / 0.45,
        g = u * TAU;
      y = 0.33 + 0.16 * t;
      x = 0.035 + 0.05 * t + Math.cos(g) * 0.024 * Math.sin(Math.min(1, 0.25 + (1 - t) * 1.6) * 1.57);
      z = Math.abs(Math.sin(g)) * 0.03;
      x *= gi2 > 3 ? 1 : -1;
    } else if (w < 0.6) {
      y = ((w - 0.45) / 0.15) * 0.8;
      x = (q - 0.5) * 0.008;
      z = 0;
    } else if (w < 0.95) {
      const c = ((w - 0.6) / 0.35) * 5,
        k = c | 0,
        t = c - k;
      y = 0.12 + k * 0.14 + 0.17 * t - 0.2 * t * t;
      x = (k % 2 ? 1 : -1) * (0.24 - 0.02 * k) * t;
      z = 0.06 * Math.sin(gi2 + k) * t + (q - 0.5) * 0.012;
      y += (u - 0.5) * 0.022 * (1 - t);
    } else {
      const t = (w - 0.95) / 0.05;
      y = 0.8 + 0.1 * t;
      x = (q - 0.5) * 0.12 * t;
      z = 0;
    }
    a[1].set([bx + x + lean * y * y * 0.6, G + y * al, bz + z], n * 3);
    // soja: mata redonda con chauchas
    const g = u * TAU,
      m = Math.sqrt(q);
    if (w < 0.45) {
      y = 0.08 + 0.34 * R();
      x = Math.cos(g) * 0.07 * m;
      z = 0.05 + Math.abs(Math.sin(g)) * 0.09;
    } else {
      y = 0.14 + 0.36 * R();
      const c = 0.15 * Math.sin(((y - 0.06) / 0.5) * 3.1);
      x = Math.cos(g) * c * m;
      z = Math.sin(g) * c * m;
    }
    a[2].set([bx + x, G + y * al, bz + z], n * 3);
  }
  return a;
}

export type Formas = { a: Float32Array<ArrayBuffer>[]; r: Float32Array<ArrayBuffer>; c: Float32Array<ArrayBuffer>[] };

/** Bolsa, corte y relieve, más un azar fijo por grano (r). */
export function formas(N: number, aspecto: number): Formas {
  const a = [0, 1, 2, 3].map(() => new Float32Array(N * 3)),
    r = new Float32Array(N * 4),
    lado = Math.ceil(Math.sqrt(N * 1.5));
  for (let n = 0; n < N; n++) {
    const w = ((n % K) + R()) / K;
    r.set([R(), R(), R(), w], n * 4);
    const t = R() * TAU;
    const x = (R() * 2 - 1) * 2.3,
      q = 0.52 * Math.pow(1 - Math.pow(Math.abs(x) / 2.32, 9), 0.6) + 0.012 * Math.sin(x * 46);
    a[1].set(
      w > 0.95
        ? [(R() * 2 - 1) * 2.35, -0.345, 0.25 + R() * 0.55]
        : [x, Math.max(-0.34, Math.sin(t) * q * 0.86), Math.cos(t) * q],
      n * 3,
    );
    if (w > 0.93) a[2].set([Math.cos(t) * 0.024, -0.5 + R() * 1.75, 0.1 + Math.sin(t) * 0.024], n * 3);
    else if (w > 0.86) {
      const yy = Math.sin(t) * 0.8;
      a[2].set([Math.cos(t) * 0.98, Math.max(-0.6, yy), (R() - 0.5) * 0.3], n * 3);
    } else {
      let X, Y;
      do {
        X = R() * 2 - 1;
        Y = R() * 2 - 1;
      } while (X * X + Y * Y > 0.96 || Y * 0.8 < -0.58);
      a[2].set([X * 0.96, Y * 0.8, -R() * 0.22 + (R() < 0.6 ? 0.04 : 0)], n * 3);
    }
    // Orden salteado: si se dibujan menos granos, el relieve pierde densidad y no un pedazo.
    const m = (n * 10007) % N;
    const gx = m % lado,
      gz = (m / lado) | 0,
      filas = N / lado;
    a[3].set([(gx / lado - 0.5) * 2.9, 0, (gz / filas - 0.5) * 1.95], n * 3);
  }
  const c = cultivos(N, r, aspecto);
  a[0] = c[0];
  return { a, r, c };
}
