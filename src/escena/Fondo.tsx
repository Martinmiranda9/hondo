'use client';
import { useFrame } from '@react-three/fiber';
import { useRef, useState } from 'react';
import { RawShaderMaterial, Vector2, Vector3 } from 'three';
import { lectura } from '@/movimiento/lectura';
import { vista } from './camara';
import { fondoFrag, fondoVert } from './shaders/fondo';

const TRIANGULO = new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]);

export function Fondo() {
  const ref = useRef<RawShaderMaterial>(null);
  const [uniforms] = useState(() => ({
    R: { value: new Vector2() }, T: { value: 0 }, D: { value: 1 }, B: { value: [0, 0, 0, 0, 0] },
    hz: { value: 0 }, hb: { value: 0 }, sue: { value: 0 }, hf: { value: 0 }, gp: { value: new Vector3() },
  }));

  useFrame(({ gl }) => {
    const u = ref.current?.uniforms;
    if (!u) return;
    const dpr = gl.getPixelRatio();
    gl.getDrawingBufferSize(u.R.value);
    u.D.value = dpr;
    u.T.value = vista.t;
    u.B.value = lectura.tops.map((y) => y * dpr);
    u.hz.value = vista.suelo;
    u.hb.value = vista.ancha ? -0.12 : -0.2;
    u.hf.value = vista.ancha ? -0.14 : 0.02;
    u.sue.value = vista.cam[4] - 0.6 * vista.cam[2];
    u.gp.value.fromArray(vista.grano, 10);
  });

  return (
    <mesh frustumCulled={false} renderOrder={0}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[TRIANGULO, 3]} />
      </bufferGeometry>
      <rawShaderMaterial ref={ref} vertexShader={fondoVert} fragmentShader={fondoFrag} uniforms={uniforms} depthTest={false} depthWrite={false} />
    </mesh>
  );
}
