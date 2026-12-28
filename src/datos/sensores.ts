/** Lecturas de muestra: Hondo es un producto ficticio. */
export const SENSORES = [
  { altura: 0.2, titulo: 'Cerca del lomo', texto: 'Sigue el clima: se calienta de día y se enfría de noche.', temp: 26, humedad: 13.1, co2: 1.2 },
  { altura: 0.5, titulo: 'Grano medio', texto: 'Zona estable. Un cambio acá ya es señal.', temp: 28, humedad: 13.4, co2: 2 },
  { altura: 0.8, titulo: 'El foco', texto: 'Acá aparece el problema de la muestra: sube todos los días.', temp: 33, humedad: 15.2, co2: 4.6 },
  { altura: 1.1, titulo: 'Medio bajo', texto: 'Recibe el calor del foco con unos días de demora.', temp: 27, humedad: 13.9, co2: 2.8 },
  { altura: 1.4, titulo: 'Contra el piso', texto: 'Detecta la humedad que entra por roturas de abajo.', temp: 22, humedad: 14.3, co2: 1.9 },
] as const;

export const PRONOSTICO = [
  { dia: 'Lun', cielo: 'sol', dato: '31°' },
  { dia: 'Mar', cielo: 'sol', dato: '33°' },
  { dia: 'Mié', cielo: 'sol', dato: '29°', elegido: true },
  { dia: 'Jue', cielo: 'lluvia', dato: '18 mm' },
  { dia: 'Vie', cielo: 'lluvia', dato: '6 mm' },
] as const;
