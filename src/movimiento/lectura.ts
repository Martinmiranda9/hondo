import { lim, suave } from './mates';

/** Posición real del scroll, medida una vez por cuadro. La escena y el DOM leen de acá. */
export const lectura = { S: 0, tops: [0, 1e4, 1e4, 1e4, 1e4], vh: 1, cosecha: 0, total: 0, tapada: false };

let tramos: HTMLElement[] = [];
let aviso: HTMLElement | null = null;
let lanza: HTMLElement | null = null;

export function buscarTramos() {
  tramos = [...document.querySelectorAll<HTMLElement>('[data-escena]')];
  aviso = document.getElementById('aviso');
  lanza = document.getElementById('lanza');
}

export function medir() {
  if (!tramos.length || !aviso || !lanza) return;
  const vh = window.innerHeight;
  const tops = tramos.map((t) => t.getBoundingClientRect().top);
  let S = 0;
  for (let i = 1; i < tops.length; i++) S += lim((vh * 0.85 - tops[i]) / (vh * 1.02));
  lectura.S = S;
  lectura.tops = tops;
  lectura.vh = vh;
  lectura.cosecha = lim(-tops[0] / (tramos[0].offsetHeight - vh));
  lectura.total = lim(window.scrollY / (document.documentElement.scrollHeight - vh));
  // Las dos bandas opacas (aviso y lanza) pueden cubrir toda la pantalla: ahí no hace falta dibujar.
  // El canvas mide 100lvh y puede ser más alto que vh.
  lectura.tapada = aviso.getBoundingClientRect().top <= -2 && lanza.getBoundingClientRect().bottom >= vh * 1.15;
}

/** Cuánto calor hay en el foco según el día (0 a 1). */
export const foco = (dia: number) => suave(lim((dia - 3) / 27));
export const quiereQuietud = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
