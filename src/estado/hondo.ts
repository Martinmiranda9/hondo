'use client';
import { useSyncExternalStore } from 'react';

/** Lo que elige la persona. Vive fuera de React para que la escena lo lea en cada cuadro sin volver a renderizar. */
type Estado = { grano: number; dia: number; pausa: boolean };

const inicial: Estado = { grano: 0, dia: 12, pausa: false };
let actual = inicial;
const oyentes = new Set<() => void>();

export const leer = () => actual;
export function cambiar(parte: Partial<Estado>) {
  actual = { ...actual, ...parte };
  oyentes.forEach((f) => f());
}
const suscribir = (f: () => void) => {
  oyentes.add(f);
  return () => void oyentes.delete(f);
};
export const useHondo = () => useSyncExternalStore(suscribir, leer, () => inicial);
