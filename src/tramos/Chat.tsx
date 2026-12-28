'use client';
import { useEffect, useRef, useState } from 'react';
import { guion, type Paso } from '@/datos/guion';
import { quiereQuietud } from '@/movimiento/lectura';
import estilos from './Chat.module.css';

type Mensaje = { id: number; texto: string; mio?: boolean; curva?: boolean };
const arranque: Mensaje[] = guion.inicio.dice.map((d, id) => ({ id, ...d }));

const Curva = () => (
  <svg viewBox="0 0 240 90" role="img" aria-label="La temperatura sube de 24 a 33 grados en seis días">
    <path d="M4 74C60 72 90 70 120 58S190 22 236 12V86H4Z" fill="#b8321e2e" />
    <path d="M4 74C60 72 90 70 120 58S190 22 236 12" fill="none" stroke="#b8321e" strokeWidth="5" strokeLinecap="round" />
    <text x="4" y="62" fontSize="14" fill="#14301c">24 °C</text><text x="178" y="14" fontSize="14" fill="#14301c">33 °C</text>
  </svg>
);

export function Chat() {
  const [mensajes, setMensajes] = useState(arranque);
  const [paso, setPaso] = useState<Paso>('inicio');
  const [escribiendo, setEscribiendo] = useState(false);
  const charla = useRef<HTMLDivElement>(null);
  const esperas = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    const pendientes = esperas.current;
    return () => pendientes.forEach(clearTimeout);
  }, []);
  useEffect(() => {
    charla.current?.scrollTo({ top: charla.current.scrollHeight });
  }, [mensajes]);

  const sumar = (m: Omit<Mensaje, 'id'>) => setMensajes((v) => [...v, { id: v.length, ...m }]);

  function elegir(texto: string, va: Paso) {
    setPaso(va);
    if (va === 'inicio') return setMensajes(arranque);
    sumar({ texto, mio: true });
    const { dice } = guion[va];
    if (quiereQuietud()) return dice.forEach(sumar);
    setEscribiendo(true);
    esperas.current.length = 0;
    dice.forEach((d, i) => {
      esperas.current.push(setTimeout(() => {
        sumar(d);
        if (i === dice.length - 1) setEscribiendo(false);
      }, 450 + i * 900));
    });
  }

  return (
    <div className={estilos.pantalla}>
      <header>Hondo<small>Bolsa 4, lote La Juanita</small></header>
      <div ref={charla} className={estilos.charla} role="log" tabIndex={0} aria-label="Conversación con el agente" data-lenis-prevent>
        {mensajes.map((m) => <div key={m.id} className={m.mio ? estilos.mio : undefined}>{m.texto}{m.curva && <Curva />}</div>)}
      </div>
      <div className={estilos.opciones}>
        {!escribiendo && guion[paso].opciones.map((o) => <button key={o.va} type="button" onClick={() => elegir(o.texto, o.va)}>{o.texto}</button>)}
      </div>
    </div>
  );
}
