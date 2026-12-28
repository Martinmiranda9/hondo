import { Titulo } from '@/componentes/Titulo';
import { Tramo } from '@/componentes/Tramo';
import { ControlDias } from './ControlDias';

export function Calor() {
  return (
    <Tramo id="calor" escena="mapa" tinta="clara">
      <div>
        <Titulo lineas={['Mirá crecer', 'el problema']} />
        <p>Se lee como un mapa del lote: verde está sano, rojo hay que ir. Arrastrá los días.</p>
      </div>
      <ControlDias />
    </Tramo>
  );
}
