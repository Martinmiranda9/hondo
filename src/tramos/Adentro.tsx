import { Titulo } from '@/componentes/Titulo';
import { Tramo } from '@/componentes/Tramo';

export function Adentro() {
  return (
    <Tramo id="adentro" escena="corte" tinta="clara">
      <Titulo lineas={['Una lanza,', 'cinco alturas']} />
      <p>Mide temperatura, humedad y dióxido de carbono en cinco profundidades. El foco se ve donde está, sin perderse en un promedio.</p>
    </Tramo>
  );
}
