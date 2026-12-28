# Hondo: guía para seguir el desarrollo

Landing de portfolio de Martín Miranda. Producto ficticio del agro (lanza con sensores para silobolsa). Lo que importa es la calidad del scroll, las transiciones y el detalle visual.

## Comandos

`npm run dev`, `npm run build`, `npm run lint`, `npm run tipos`, `npm run e2e`. Antes de dar algo por terminado, correr los cuatro últimos.

## Cómo funciona

- `src/movimiento/lectura.ts` mide el scroll una vez por cuadro. `S` va de 0 a 4 y dice entre qué dos formas está la nube de granos.
- `src/escena/Lienzo.tsx` tiene un solo reloj (ticker de GSAP): mide, mueve la cámara y dibuja. El canvas usa `frameloop="never"`: no dibuja si la pestaña está oculta o si las bandas de aviso y lanza tapan la pantalla.
- `src/escena/camara.ts` guarda los valores suavizados y los encuadres, uno para pantalla ancha y otro para vertical.
- `src/escena/formas.ts` genera las posiciones. Cada escena es un atributo (`position`, `a1` a `a6`) y el shader mezcla la actual con la siguiente. Hay 8 atributos: es el mínimo garantizado en WebGL 1, no sumar más.
- `src/escena/shaders/fondo.ts` dibuja un paisaje por escena. `B` son los bordes superiores reales de cada tramo, para que el texto quede siempre sobre su fondo.
- `src/estado/hondo.ts` guarda grano, día y pausa fuera de React.
- `src/tramos/` tiene el contenido y `src/datos/` los textos del chat y las lecturas.

## Reglas

- Textos en español rioplatense, frases cortas, sin promesas infladas.
- Paleta del campo: cielo, lote, monte, trigo, tierra y blanco de bolsa. El rojo es para la alerta. Nada de naranjas ni violetas.
- Evitar patrones genéricos: tarjetas con ícono, etiquetas en mayúsculas, todo apareciendo desde abajo, rebotes, testimonios inventados. Lista: https://antiwebslop.com/patrones-de-slop
- El contenido tiene que leerse sin JavaScript y sin WebGL. Respetar `prefers-reduced-motion`.
- No cambiar el orden de los tramos con `data-escena` sin ajustar `camara.ts` y `fondo.ts`.

## Pendiente

- [ ] Probar en teléfonos reales de gama media. Metas: 60 cuadros por segundo, piso de 30, LCP menor a 2,5 s.
- [ ] Confirmar dos datos: base de humedad del trigo (14 %) y unas 200 toneladas por bolsa.
- [ ] Definir si el chat queda guionado o usa un modelo real (route handler, límite de uso, clave solo en el servidor).
- [ ] Desplegar en Vercel, definir dominio y medir el Slop Score.
- [ ] Escribir el caso para el portfolio.

El aviso `THREE.Clock: This module has been deprecated` sale de React Three Fiber, no de este código.
