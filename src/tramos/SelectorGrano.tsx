'use client';
import { GRANOS } from '@/datos/granos';
import { cambiar, useHondo } from '@/estado/hondo';
import estilos from './Inicio.module.css';

export function SelectorGrano() {
  const { grano } = useHondo();
  return (
    <fieldset className={estilos.grano}>
      <legend>¿Qué cosechás?</legend>
      {GRANOS.map((g, i) => (
        <label key={g.id}>
          <input type="radio" name="grano" value={g.id} checked={grano === i} onChange={() => cambiar({ grano: i })} />
          <span>{g.nombre}</span>
        </label>
      ))}
    </fieldset>
  );
}
