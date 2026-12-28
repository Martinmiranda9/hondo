'use client';
import { type ReactNode, useRef } from 'react';
import { CON_MOVIMIENTO, gsap, useGSAP } from '@/movimiento/gsap';
import estilos from './Tramo.module.css';

type Props = { id: string; escena: string; tinta: 'oscura' | 'clara'; arriba?: boolean; children: ReactNode };

/** Un tramo queda fijo mientras los granos cambian de forma. El título se ensancha al entrar y se afina al salir. */
export function Tramo({ id, escena, tinta, arriba, children }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(CON_MOVIMIENTO, () => {
      const seccion = ref.current!;
      const fijo = seccion.firstElementChild!;
      const titulo = seccion.querySelector('h1, h2');
      const parrafos = seccion.querySelectorAll('p');
      if (escena !== 'lote' && escena !== 'cierre') {
        gsap.fromTo(titulo, { '--ancho': 52, '--peso': 300 }, { '--ancho': 82, '--peso': 800, ease: 'none', scrollTrigger: { trigger: seccion, start: 'top bottom', end: 'top top', scrub: true } });
        gsap.fromTo(parrafos, { opacity: 0 }, { opacity: 1, ease: 'none', scrollTrigger: { trigger: seccion, start: 'top 40%', end: 'top 5%', scrub: true } });
      }
      if (escena !== 'cierre') {
        gsap.fromTo(fijo, { opacity: 1 }, { opacity: 0, ease: 'none', immediateRender: false, scrollTrigger: { trigger: seccion, start: 'bottom bottom', end: 'bottom 50%', scrub: true } });
      }
    });
  }, { scope: ref });

  return (
    <section ref={ref} id={id} data-escena={escena} data-tinta={tinta} className={estilos.tramo}>
      <div className={`${estilos.fijo} ${arriba ? estilos.arriba : ''}`}>{children}</div>
    </section>
  );
}
