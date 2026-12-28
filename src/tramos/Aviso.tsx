'use client';
import { useRef } from 'react';
import { Titulo } from '@/componentes/Titulo';
import { PRONOSTICO } from '@/datos/sensores';
import { CON_MOVIMIENTO, gsap, useGSAP } from '@/movimiento/gsap';
import { Chat } from './Chat';
import estilos from './Aviso.module.css';

const CURVAS = Array.from({ length: 32 }, (_, i) => -60 + i * 34);
const Sol = () => (
  <svg viewBox="0 0 34 34" aria-label="sol" role="img"><circle cx="17" cy="17" r="8" fill="#f0c34e" /><path d="M17 2v4M17 28v4M2 17h4M28 17h4M6.4 6.4l2.8 2.8M24.8 24.8l2.8 2.8M27.6 6.4l-2.8 2.8M9.2 24.8l-2.8 2.8" stroke="#f0c34e" strokeWidth="2.6" strokeLinecap="round" /></svg>
);
const Lluvia = () => (
  <svg viewBox="0 0 34 34" aria-label="lluvia" role="img"><path d="M9 21a6 6 0 0 1 1-12 8 8 0 0 1 15 2 5 5 0 0 1 0 10z" fill="#dfeaf0" /><path d="M11 25l-2 5M18 25l-2 5M25 25l-2 5" stroke="#a9d3e4" strokeWidth="2.6" strokeLinecap="round" /></svg>
);

export function Aviso() {
  const ref = useRef<HTMLElement>(null);
  const telefono = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(CON_MOVIMIENTO, () => {
      gsap.fromTo(ref.current, { '--margen': () => `${Math.min(90, window.innerWidth * 0.09)}px` }, { '--margen': '0px', ease: 'sine.inOut', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'top 20%', scrub: true, invalidateOnRefresh: true } });
      gsap.fromTo(telefono.current, { rotationY: -20, rotationX: 12 }, { rotationY: 20, rotationX: -12, transformPerspective: 1200, ease: 'none', scrollTrigger: { trigger: telefono.current, start: 'center 150%', end: 'center -50%', scrub: true } });
    });
  }, { scope: ref });

  return (
    <section ref={ref} id="aviso" data-tinta="clara" className={estilos.aviso}>
      <svg className={estilos.curvas} viewBox="0 0 1200 900" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <g fill="none" stroke="#285c2b" strokeWidth="13">
          {CURVAS.map((y) => <path key={y} d={`M-20 ${y}C220 ${y - 150} 380 ${y + 130} 640 ${y - 10}S1020 ${y - 130} 1240 ${y + 30}`} />)}
        </g>
      </svg>
      <div className={estilos.dos}>
        <div>
          <Titulo lineas={['El aviso llega', 'con un plan']} />
          <p>Un agente cruza las lecturas con el pronóstico y te escribe cuando hay algo para decidir. Le podés preguntar como a cualquiera del equipo.</p>
          <p>Probalo en el teléfono: respondé con los botones.</p>
          <ul className={estilos.clima} aria-label="Pronóstico de muestra">
            {PRONOSTICO.map((d) => (
              <li key={d.dia} className={'elegido' in d ? estilos.elegido : undefined}>
                <span>{d.dia}</span>{d.cielo === 'sol' ? <Sol /> : <Lluvia />}<span>{d.dato}</span>
              </li>
            ))}
          </ul>
        </div>
        <div ref={telefono} className={estilos.telefono}><Chat /></div>
      </div>
    </section>
  );
}
