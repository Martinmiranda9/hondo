import { Tramo } from '@/componentes/Tramo';
import estilos from './Cierre.module.css';

export function Cierre() {
  return (
    <Tramo id="cierre" escena="cierre" tinta="oscura">
      <div className={estilos.cierre}>
        <h2>Lo que pasa adentro, se sabe afuera</h2>
        <a className="boton" href="#inicio">Volver al lote</a>
      </div>
    </Tramo>
  );
}

export function Pie() {
  return (
    <footer data-tinta="clara" className={estilos.pie}>
      <p>Hondo es un producto ficticio. Proyecto de portfolio.</p>
      <p>Diseño y desarrollo: <a href="https://martinmiranda.info/">Martín Miranda</a></p>
    </footer>
  );
}
