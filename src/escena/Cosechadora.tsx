'use client';
import { useFrame } from '@react-three/fiber';
import { useEffect, useRef, useState } from 'react';
import { CanvasTexture, CustomBlending, LinearMipmapLinearFilter, Mesh, OneFactor, OneMinusSrcAlphaFactor, PlaneGeometry, RawShaderMaterial, Vector4 } from 'three';
import { lectura } from '@/movimiento/lectura';
import { dibujarAtlas } from './atlas';
import { vista } from './camara';
import { cosechadoraFrag, cosechadoraVert } from './shaders/cosechadora';

export function Cosechadora() {
  const ref = useRef<Mesh<PlaneGeometry, RawShaderMaterial>>(null);
  const [{ geometria, textura, uniforms }] = useState(() => {
    const textura = new CanvasTexture(dibujarAtlas());
    textura.flipY = false;
    textura.premultiplyAlpha = true;
    textura.minFilter = LinearMipmapLinearFilter;
    const geometria = new PlaneGeometry(1, 1).translate(0.5, 0.5, 0);
    const uniforms = { tx: { value: textura }, caja: { value: new Vector4() }, gm: { value: 0 }, gd: { value: 0 }, gt: { value: 0 }, cor: { value: 0 } };
    return { geometria, textura, uniforms };
  });
  useEffect(() => () => { geometria.dispose(); textura.dispose(); }, [geometria, textura]);

  useFrame(({ gl }) => {
    const malla = ref.current;
    if (!malla) return;
    const { x, ancho, alto } = vista.maquina;
    // Sale de cuadro por la izquierda o la tapa la escena que sube.
    malla.visible = lectura.tops[1] > 0 && x + ancho > -1;
    const u = malla.material.uniforms;
    u.caja.value.set(x, vista.suelo - 0.65 + Math.sin(vista.t * 11) * 0.0025, ancho, alto);
    u.gm.value = -vista.t * 2.2;
    u.gd.value = (x * vista.asp) / (0.2 * alto);
    u.gt.value = (x * vista.asp) / (0.125 * alto);
    u.cor.value = gl.domElement.height - lectura.tops[1] * gl.getPixelRatio();
  });

  return (
    <mesh ref={ref} geometry={geometria} frustumCulled={false} renderOrder={2}>
      <rawShaderMaterial vertexShader={cosechadoraVert} fragmentShader={cosechadoraFrag} uniforms={uniforms} transparent blending={CustomBlending} blendSrc={OneFactor} blendDst={OneMinusSrcAlphaFactor} />
    </mesh>
  );
}
