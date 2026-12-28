'use client';
import { useEffect, useRef } from 'react';
import { cambiar, useHondo } from '@/estado/hondo';
import { gsap } from '@/movimiento/gsap';
import { lectura, medir } from '@/movimiento/lectura';
import { coma } from '@/movimiento/mates';
import estilos from './Cabecera.module.css';

const TINTA = { oscura: '#14301c', clara: '#ffffff' };

/** Menú, sonda de profundidad y pausa. Toman el color del tramo que tienen detrás. */
export function Cabecera() {
  const menu = useRef<HTMLElement>(null);
  const sonda = useRef<HTMLDivElement>(null);
  const { pausa } = useHondo();

  useEffect(() => {
    const conTinta = [...document.querySelectorAll<HTMLElement>('[data-tinta]')];
    const [barra, metros] = sonda.current!.children as unknown as HTMLElement[];
    const tinta = (y: number) => {
      let t: keyof typeof TINTA = 'oscura';
      for (const e of conTinta) if (e.getBoundingClientRect().top < y) t = e.dataset.tinta as keyof typeof TINTA;
      return TINTA[t];
    };
    const paso = () => {
      medir();
      menu.current!.style.color = tinta(40);
      sonda.current!.style.color = tinta(lectura.vh / 2);
      barra.style.transform = `scaleY(${lectura.total})`;
      metros.style.top = `${lectura.total * 92}%`;
      metros.textContent = `${coma(lectura.total * 1.6)} m`;
    };
    gsap.ticker.add(paso);
    return () => void gsap.ticker.remove(paso);
  }, []);

  return (
    <>
      <header ref={menu} className={estilos.menu}>
        <a className={estilos.marca} href="#inicio">Hondo</a>
        <nav aria-label="Secciones">
          <a href="#adentro">Cómo mide</a>
          <a href="#aviso">El aviso</a>
          <a href="#lanza">La lanza</a>
        </nav>
      </header>
      <div ref={sonda} className={estilos.sonda} aria-hidden><i /><b>0,0 m</b></div>
      <button type="button" className={estilos.pausa} aria-label={pausa ? 'Reanudar la animación' : 'Pausar la animación'} onClick={() => cambiar({ pausa: !pausa })}>
        <svg viewBox="0 0 24 24" aria-hidden>{pausa ? <path d="M8 5v14l11-7z" /> : <path d="M7 5h4v14H7zM13 5h4v14h-4z" />}</svg>
      </button>
    </>
  );
}
