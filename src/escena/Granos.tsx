'use client';
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import { BufferAttribute, BufferGeometry, Points, RawShaderMaterial, Vector2, Vector3 } from 'three';
import { mez } from '@/movimiento/mates';
import { vista } from './camara';
import { cultivos, formas, FUENTE_LOGO, palabra } from './formas';
import { granosFrag, granosVert } from './shaders/granos';

function armar(N: number, aspecto: number) {
  const f = formas(N, aspecto);
  const g = new BufferGeometry();
  const poner = (nombre: string, datos: Float32Array, n = 3) => g.setAttribute(nombre, new BufferAttribute(datos, n));
  poner('position', f.a[0]); // trigo
  poner('a1', f.a[1]); // bolsa
  poner('a2', f.a[2]); // corte
  poner('a3', f.a[3]); // relieve
  poner('a4', palabra(N));
  poner('a5', f.c[1]); // maíz
  poner('a6', f.c[2]); // soja
  poner('r', f.r, 4);
  g.userData.aspecto = aspecto;
  return g;
}

function reemplazar(g: BufferGeometry, nombre: string, datos: Float32Array) {
  const a = g.getAttribute(nombre) as BufferAttribute;
  a.copyArray(datos);
  a.needsUpdate = true;
}

export function Granos({ cantidad, movil, densidad }: { cantidad: number; movil: boolean; densidad: number }) {
  const puntos = useRef<Points<BufferGeometry, RawShaderMaterial>>(null);
  const tamano = useThree((s) => s.size);
  const aspecto = tamano.width / tamano.height;
  const [primero] = useState(aspecto);
  const geometria = useMemo(() => armar(cantidad, primero), [cantidad, primero]);
  useEffect(() => () => geometria.dispose(), [geometria]);

  // El logotipo se vuelve a muestrear cuando llega la fuente.
  useEffect(() => {
    let vivo = true;
    document.fonts.load(FUENTE_LOGO, 'Hondo').then(() => vivo && reemplazar(geometria, 'a4', palabra(cantidad)));
    return () => void (vivo = false);
  }, [geometria, cantidad]);

  // Las plantas cubren el ancho de la pantalla: si cambia mucho la proporción, se replantan.
  useEffect(() => {
    const g = puntos.current?.geometry;
    if (!g || Math.abs(aspecto / g.userData.aspecto - 1) < 0.12) return;
    const [trigo, maiz, soja] = cultivos(cantidad, g.getAttribute('r').array as Float32Array, aspecto);
    reemplazar(g, 'position', trigo);
    reemplazar(g, 'a5', maiz);
    reemplazar(g, 'a6', soja);
    g.userData.aspecto = aspecto;
  }, [aspecto, cantidad]);

  const [uniforms] = useState(() => ({
    ...Object.fromEntries('S T F asp px wS hx hr zs zk ov yaw pit esc mf'.split(' ').map((n) => [n, { value: 0 }])),
    ...Object.fromEntries('g1 g2 g3 gp wg'.split(' ').map((n) => [n, { value: new Vector3() }])),
    off: { value: new Vector2() }, mou: { value: new Vector2() },
  }));

  useFrame(({ gl }) => {
    const p = puntos.current;
    if (!p) return;
    p.geometry.setDrawRange(0, Math.floor(cantidad * densidad));
    const u = p.material.uniforms;
    const { cam, grano, maquina, puntero } = vista;
    const poner = (n: string, x: number) => void (u[n].value = x);
    poner('S', vista.S); poner('T', vista.t); poner('F', vista.calor); poner('asp', vista.asp);
    poner('wS', Math.min(vista.asp * 0.9, 1.75));
    poner('px', (movil ? 0.021 : 0.0165) * gl.domElement.height * mez(1, cam[2], 0.45) * (densidad < 1 ? 1.2 : 1));
    poner('hx', maquina.x + maquina.ancho * 0.1); poner('hr', maquina.x + maquina.ancho * 0.91);
    poner('zk', movil ? 0.6 : 1); poner('zs', grano[13]); poner('ov', grano[9]);
    poner('yaw', cam[0] + vista.giro); poner('pit', cam[1]); poner('esc', cam[2]);
    poner('mf', vista.quieto ? 0 : puntero.f);
    u.off.value.set(cam[3], cam[4]);
    u.mou.value.set(puntero.x, puntero.y);
    u.g1.value.fromArray(grano, 0); u.g2.value.fromArray(grano, 3); u.g3.value.fromArray(grano, 6);
    u.gp.value.fromArray(grano, 10); u.wg.value.fromArray(vista.peso);
  });

  return (
    <points ref={puntos} geometry={geometria} frustumCulled={false} renderOrder={1}>
      <rawShaderMaterial vertexShader={granosVert} fragmentShader={granosFrag} uniforms={uniforms} />
    </points>
  );
}
