'use client';
import { cambiar, useHondo } from '@/estado/hondo';
import { foco } from '@/movimiento/lectura';
import { coma } from '@/movimiento/mates';
import estilos from './ControlDias.module.css';

export function ControlDias() {
  const { dia } = useHondo();
  const calor = foco(dia);
  const temp = Math.round(24 + 19 * calor);
  const co2 = coma(0.8 + 8 * calor);
  return (
    <div className={estilos.dias}>
      <div className={estilos.lecturas}>
        <div><b>Día {dia}</b><span>desde el embolsado</span></div>
        <div><b>{temp} °C</b><span>en el foco</span></div>
        <div><b>{co2} %</b><span>CO₂</span></div>
      </div>
      <input type="range" min={1} max={30} value={dia} aria-label="Días desde el embolsado" aria-valuetext={`Día ${dia}: ${temp} grados en el foco`} onChange={(e) => cambiar({ dia: Number(e.target.value) })} />
      <small>Producto ficticio, lecturas de muestra.</small>
    </div>
  );
}
