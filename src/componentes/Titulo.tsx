export function Titulo({ lineas, principal }: { lineas: string[]; principal?: boolean }) {
  const H = principal ? 'h1' : 'h2';
  return <H>{lineas.map((l, i) => <span key={l}>{l}{i < lineas.length - 1 ? ' ' : ''}</span>)}</H>;
}
