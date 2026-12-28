import { Titulo } from '@/componentes/Titulo';
import { Tramo } from '@/componentes/Tramo';

export function Afuera() {
  return (
    <Tramo id="afuera" escena="bolsa" tinta="oscura" arriba>
      <Titulo lineas={['Sesenta metros', 'que no se ven']} />
      <p style={{ maxWidth: '36ch' }}>El silobolsa queda meses en el lote, con unas 200 toneladas adentro. Desde el alambrado, el grano sano y el que se está calentando se ven iguales.</p>
    </Tramo>
  );
}
