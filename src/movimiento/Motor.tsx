'use client';
import Lenis from 'lenis';
import { useEffect } from 'react';
import { gsap, ScrollTrigger } from './gsap';
import { buscarTramos, medir, quiereQuietud } from './lectura';

/** Scroll suave con Lenis, movido por el mismo ticker que el resto. En celular queda el scroll nativo. */
export function Motor() {
  useEffect(() => {
    buscarTramos();
    medir();
    // Las bandas miden distinto cuando llegan las fuentes.
    document.fonts.ready.then(() => ScrollTrigger.refresh());
    if (quiereQuietud()) return;
    const lenis = new Lenis({ autoRaf: false, anchors: true, lerp: 0.11 });
    lenis.on('scroll', ScrollTrigger.update);
    const paso = (s: number) => lenis.raf(s * 1000);
    gsap.ticker.add(paso, false, true);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(paso);
      lenis.destroy();
    };
  }, []);
  return null;
}
