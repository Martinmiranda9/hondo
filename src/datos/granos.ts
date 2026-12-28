type RGB = [number, number, number];

export type Grano = {
  id: 'trigo' | 'maiz' | 'soja';
  nombre: string;
  /** Humedad base de comercialización, en %. La de trigo está sin confirmar: ver CLAUDE.md. */
  base: number;
  /** Tres tonos del grano, de oscuro a claro. */
  tonos: [RGB, RGB, RGB];
  /** Cuánto más largo que ancho es el grano. */
  largo: number;
  planta: RGB;
  hoja: number;
};

export const GRANOS: Grano[] = [
  { id: 'trigo', nombre: 'Trigo', base: 14, tonos: [[0.7, 0.52, 0.22], [0.89, 0.73, 0.36], [0.98, 0.89, 0.62]], largo: 1.9, planta: [0.82, 0.69, 0.36], hoja: 0.42 },
  { id: 'maiz', nombre: 'Maíz', base: 14.5, tonos: [[0.84, 0.53, 0.05], [0.97, 0.74, 0.15], [1, 0.9, 0.52]], largo: 1.25, planta: [0.27, 0.48, 0.16], hoja: 0.62 },
  { id: 'soja', nombre: 'Soja', base: 13.5, tonos: [[0.55, 0.46, 0.2], [0.82, 0.71, 0.4], [0.95, 0.89, 0.67]], largo: 1.06, planta: [0.3, 0.53, 0.17], hoja: 1 },
];

export const css = (c: RGB) => `rgb(${c.map((v) => Math.round(v * 255)).join(' ')})`;
