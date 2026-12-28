'use client';
import { type CSSProperties, useRef, useState } from 'react';
import { Titulo } from '@/componentes/Titulo';
import { css, GRANOS } from '@/datos/granos';
import { SENSORES } from '@/datos/sensores';
import { useHondo } from '@/estado/hondo';
import { CON_MOVIMIENTO, gsap, useGSAP } from '@/movimiento/gsap';
import { coma } from '@/movimiento/mates';
import estilos from './Lanza.module.css';

/** Granos del corte: grilla con giros fijos, para que servidor y navegador dibujen lo mismo. */
const FILAS = Array.from({ length: 5 }, (_, j) => Array.from({ length: 6 }, (_, i) => {
  const n = (j * 37 + i * 53) % 101;
  const x = i * 22 + (j % 2) * 11;
  return { x, y: j * 17 + 8, giro: (n * 13) % 121 - 60, claro: n % 4 === 0 };
})).flat().flatMap((g) => (g.x < 14 ? [g, { ...g, x: g.x + 132 }] : [g]));

export function Lanza() {
  const [elegido, setElegido] = useState(2);
  const { grano } = useHondo();
  const g = GRANOS[grano];
  const s = SENSORES[elegido];
  const vara = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(CON_MOVIMIENTO, () => {
      gsap.from(vara.current, { x: () => -window.innerWidth * 0.8, ease: 'sine.inOut', scrollTrigger: { trigger: '#lanza [data-tajo]', start: 'top bottom', end: 'top 66%', scrub: true, invalidateOnRefresh: true } });
    });
  });

  return (
    <section id="lanza" data-tinta="oscura" className={estilos.lanza}>
      <div className={estilos.dentro}>
        <Titulo lineas={['1,60 metros', 'de lanza']} />
        <p>Tocá una altura para ver qué está leyendo.</p>
      </div>
      <div data-tajo className={estilos.tajo} style={{ '--a': css(g.tonos[0]), '--b': css(g.tonos[1]), '--c': css(g.tonos[2]) } as CSSProperties}>
        <svg aria-hidden>
          <defs>
            <pattern id="granos" width="132" height="85" patternUnits="userSpaceOnUse">
              {FILAS.map((f, i) => <ellipse key={i} cx={f.x} cy={f.y} rx="12" ry="7.5" transform={`rotate(${f.giro} ${f.x} ${f.y})`} fill={f.claro ? 'var(--c)' : 'var(--b)'} />)}
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#granos)" />
        </svg>
        <div ref={vara} className={estilos.vara} role="group" aria-label="Sensores de la lanza">
          <svg viewBox="0 0 1000 150" preserveAspectRatio="none" aria-hidden>
            <path d="M0 60H955L1000 75L955 90H0Z" fill="#eef2ee" /><path d="M0 60H955L970 65H0Z" fill="#fff" /><path d="M0 82H978L955 90H0Z" fill="#a9b5ab" />
          </svg>
          {SENSORES.map((x, i) => (
            <button key={x.altura} type="button" style={{ left: `${12 + i * 18.5}%` }} aria-pressed={i === elegido} aria-label={`Sensor a ${coma(x.altura)} metros`} onClick={() => setElegido(i)}>{coma(x.altura)}</button>
          ))}
        </div>
      </div>
      <div className={`${estilos.dentro} ${estilos.ficha}`} aria-live="polite">
        <div><h3>{s.titulo}</h3><p>{s.texto}</p></div>
        <div><b>{s.temp}°</b>temperatura</div>
        <div><b>{coma(s.humedad)}</b>% humedad, {s.humedad > g.base ? 'arriba' : 'abajo'} de la base ({coma(g.base)})</div>
        <div><b>{coma(s.co2)}</b>% CO₂</div>
      </div>
    </section>
  );
}
