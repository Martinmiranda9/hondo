import { GRANOS } from '@/datos/granos';
import { leer } from '@/estado/hondo';
import { foco, lectura, quiereQuietud } from '@/movimiento/lectura';
import { lim, mez, suave } from '@/movimiento/mates';

/** Encuadre por escena: giro, cabeceo, escala, x, y. */
const ANCHAS = [[0, 0, 1, 0, -0.3], [0.95, 0.2, 0.74, 0.34, -0.42], [-0.32, 0.08, 0.86, 0.43, -0.06], [0.5, 0.5, 0.92, 0.4, -0.1], [0, 0, 1, 0, 0.2]];
const ALTAS = [[0, 0, 1, 0, -0.4], [1.02, 0.26, 0.5, 0, -0.46], [-0.25, 0.08, 0.44, 0, -0.3], [0.5, 0.6, 0.36, 0, -0.12], [0, 0, 1, 0, 0.16]];

const plano = (i: number) => {
  const g = GRANOS[i];
  return [...g.tonos.flat(), g.largo, ...g.planta, g.hoja];
};

/** Estado suavizado que comparten fondo, granos y cosechadora. */
export const vista = {
  S: 0, t: 0, asp: 1, ancha: true, quieto: false,
  calor: foco(12), dia: 12, avance: 0,
  cam: [...ANCHAS[0]], giro: 0, suelo: ANCHAS[0][4],
  grano: plano(0), peso: [1, 0, 0],
  puntero: { x: 9, y: 9, f: 0 },
  maquina: { x: 0.3, ancho: 1, alto: 0.86 },
};

const destino = { x: 9, y: 9, f: 0 };
export function moverPuntero(x: number, y: number) {
  destino.x = (x / window.innerWidth) * 2 - 1;
  destino.y = 1 - (y / window.innerHeight) * 2;
  destino.f = 1;
}

let arrancada = false;
export function avanzar(dt: number, ancho: number, alto: number) {
  const { grano, dia, pausa } = leer();
  const v = vista;
  v.quieto = quiereQuietud();
  const k = v.quieto || !arrancada ? 1 : 1 - Math.exp(-dt * 9);
  arrancada = true;
  if (!v.quieto && !pausa) v.t += dt;

  v.S += (lectura.S - v.S) * k;
  if (Math.abs(lectura.S - v.S) > 1.6) v.S = lectura.S;
  v.avance += (lectura.cosecha - v.avance) * k;
  v.dia += (dia - v.dia) * k;
  v.calor = foco(v.dia);

  v.asp = ancho / alto;
  v.ancha = v.asp > 0.95;
  const tabla = v.ancha ? ANCHAS : ALTAS;
  const i = Math.min(3, Math.floor(v.S));
  const f = suave(lim(v.S - i));
  for (let j = 0; j < 5; j++) v.cam[j] = mez(tabla[i][j], tabla[i + 1][j], f);
  v.suelo = tabla[0][4];
  v.giro = v.quieto ? 0 : Math.sin(v.t * 0.25) * 0.12 * (v.S < 3.5 ? lim(v.S) : 0.15);

  const p = v.puntero;
  p.x += (destino.x - p.x) * k;
  p.y += (destino.y - p.y) * k;
  p.f += (destino.f - p.f) * k;
  destino.f *= Math.exp(-dt * 0.9);

  const meta = plano(grano);
  for (let j = 0; j < 14; j++) v.grano[j] += (meta[j] - v.grano[j]) * (v.quieto ? 1 : k * 0.6);
  for (let j = 0; j < 3; j++) v.peso[j] += (Number(j === grano) - v.peso[j]) * (v.quieto ? 1 : k * 0.5);

  const m = v.maquina;
  m.alto = v.ancha ? 0.86 : 0.42;
  m.ancho = (2 * m.alto) / v.asp;
  m.x = mez(v.ancha ? 0.3 : -0.25, -1.15 - m.ancho, v.avance);
}
