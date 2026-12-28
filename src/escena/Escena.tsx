'use client';
import dynamic from 'next/dynamic';
import { Component, type ReactNode, useSyncExternalStore } from 'react';

const Lienzo = dynamic(() => import('./Lienzo'), { ssr: false });

let soporta: boolean | undefined;
function hayWebGL() {
  if (soporta === undefined) {
    const gl = document.createElement('canvas').getContext('webgl2');
    soporta = Boolean(gl);
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
  }
  return soporta;
}

/** Si la escena falla, la página sigue con los fondos de CSS. */
class Red extends Component<{ children: ReactNode }, { roto: boolean }> {
  state = { roto: false };
  static getDerivedStateFromError() {
    return { roto: true };
  }
  render() {
    return this.state.roto ? null : this.props.children;
  }
}

export function Escena() {
  const lista = useSyncExternalStore(() => () => {}, hayWebGL, () => false);
  return lista ? <Red><Lienzo /></Red> : null;
}
