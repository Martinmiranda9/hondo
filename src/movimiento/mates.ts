export const lim = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const mez = (a: number, b: number, t: number) => a + (b - a) * t;
export const suave = (t: number) => t * t * (3 - 2 * t);
export const coma = (n: number, d = 1) => n.toFixed(d).replace('.', ',');
