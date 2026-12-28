import { Titulo } from '@/componentes/Titulo';
import { Tramo } from '@/componentes/Tramo';
import { SelectorGrano } from './SelectorGrano';
import estilos from './Inicio.module.css';

export function Inicio() {
  return (
    <Tramo id="inicio" escena="lote" tinta="oscura" arriba>
      <Titulo principal lineas={['Del lote', 'a la bolsa']} />
      <p>Hondo es una lanza con sensores que se clava en el silobolsa y te avisa cuando el grano empieza a calentarse.</p>
      <div className={estilos.acciones}>
        <SelectorGrano />
        <a className="boton" href="#afuera">Seguir la cosecha</a>
      </div>
    </Tramo>
  );
}
