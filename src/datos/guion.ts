export type Paso = 'inicio' | 'grave' | 'plan' | 'espero' | 'listo';

type Nodo = { dice: { texto: string; curva?: boolean }[]; opciones: { texto: string; va: Paso }[] };

/** Charla guionada. Para conectar un modelo real, reemplazar `guion[paso]` en Chat.tsx por una llamada a una route handler. */
export const guion: Record<Paso, Nodo> = {
  inicio: {
    dice: [{ texto: 'La bolsa 4 subió 9 °C en seis días, a 0,8 m de profundidad. El CO₂ también viene en alza.', curva: true }],
    opciones: [{ texto: '¿Qué hago?', va: 'plan' }, { texto: '¿Es grave?', va: 'grave' }],
  },
  grave: {
    dice: [{ texto: 'Todavía no. El foco ocupa un tramo corto y el resto de la bolsa está estable, pero sube todos los días.' }],
    opciones: [{ texto: '¿Qué hago?', va: 'plan' }],
  },
  plan: {
    dice: [
      { texto: 'Conviene revisar el tramo entre los 34 y los 40 m, y sacar primero ese grano.' },
      { texto: 'El jueves hay pronóstico de lluvia. Miércoles a la mañana es la mejor ventana.' },
    ],
    opciones: [{ texto: 'Agendalo', va: 'listo' }, { texto: '¿Y si espero?', va: 'espero' }],
  },
  espero: {
    dice: [{ texto: 'Con este ritmo, el foco llega a 40 °C en unos cinco días. Te sigo avisando si cambia.' }],
    opciones: [{ texto: 'Agendalo', va: 'listo' }],
  },
  listo: {
    dice: [{ texto: 'Agendado: miércoles, 8:00. Le paso el tramo exacto a quien vaya a la bolsa.' }],
    opciones: [{ texto: 'Empezar de nuevo', va: 'inicio' }],
  },
};
