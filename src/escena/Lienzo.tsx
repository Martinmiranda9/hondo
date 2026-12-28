'use client';
import { Canvas, useThree } from '@react-three/fiber';
import gsap from 'gsap';
import { useEffect, useState } from 'react';
import { lectura, medir } from '@/movimiento/lectura';
import { avanzar, moverPuntero } from './camara';
import { Cosechadora } from './Cosechadora';
import { Fondo } from './Fondo';
import { Granos } from './Granos';

type Calidad = { densidad: number; dpr: number };

/** Un solo reloj para todo: el ticker de GSAP mide el scroll, mueve la cámara y recién ahí dibuja. */
function Reloj({ alBajar }: { alBajar: () => void }) {
  const advance = useThree((s) => s.advance);
  const size = useThree((s) => s.size);

  useEffect(() => {
    let lentos = 0;
    let cuadros = 0;
    const paso = (segundos: number, delta: number) => {
      medir();
      if (document.hidden || lectura.tapada) return;
      avanzar(Math.min(0.05, delta / 1000), size.width, size.height);
      advance(segundos);
      // Si en una tanda de 90 la mayoría de los cuadros baja de 30 por segundo, se aliviana la escena.
      cuadros++;
      if (delta > 34) lentos++;
      if (cuadros === 90) {
        if (lentos > 50) alBajar();
        cuadros = lentos = 0;
      }
    };
    gsap.ticker.add(paso);
    return () => void gsap.ticker.remove(paso);
  }, [advance, size, alBajar]);

  useEffect(() => {
    const mover = (e: PointerEvent) => moverPuntero(e.clientX, e.clientY);
    const tocar = (e: TouchEvent) => moverPuntero(e.touches[0].clientX, e.touches[0].clientY);
    window.addEventListener('pointermove', mover, { passive: true });
    window.addEventListener('touchmove', tocar, { passive: true });
    return () => {
      window.removeEventListener('pointermove', mover);
      window.removeEventListener('touchmove', tocar);
    };
  }, []);
  return null;
}

const marcar = (lista: boolean) => document.documentElement.toggleAttribute('data-escena-lista', lista);

export default function Lienzo() {
  const [movil] = useState(() => Math.min(window.innerWidth, window.innerHeight) < 700);
  const [calidad, setCalidad] = useState<Calidad>(() => ({ densidad: 1, dpr: Math.min(window.devicePixelRatio || 1, movil ? 1.75 : 1.5) }));
  const [bajar] = useState(() => () => setCalidad((c) => (c.dpr > 1 ? { ...c, dpr: 1 } : { ...c, densidad: 0.6 })));
  useEffect(() => () => void marcar(false), []);

  return (
    <Canvas
      aria-hidden
      className="lienzo"
      frameloop="never"
      flat
      linear
      dpr={calidad.dpr}
      gl={{ antialias: false, alpha: false, powerPreference: 'high-performance' }}
      resize={{ scroll: false }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener('webglcontextlost', () => marcar(false));
        gl.domElement.addEventListener('webglcontextrestored', () => marcar(true));
        marcar(true);
      }}
    >
      <Reloj alBajar={bajar} />
      <Fondo />
      <Granos cantidad={movil ? 14000 : 34000} movil={movil} densidad={calidad.densidad} />
      <Cosechadora />
    </Canvas>
  );
}
