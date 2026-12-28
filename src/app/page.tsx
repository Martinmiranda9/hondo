import { Cabecera } from '@/componentes/Cabecera';
import { Escena } from '@/escena/Escena';
import { Motor } from '@/movimiento/Motor';
import { Adentro } from '@/tramos/Adentro';
import { Afuera } from '@/tramos/Afuera';
import { Aviso } from '@/tramos/Aviso';
import { Calor } from '@/tramos/Calor';
import { Cierre, Pie } from '@/tramos/Cierre';
import { Inicio } from '@/tramos/Inicio';
import { Lanza } from '@/tramos/Lanza';

export default function Pagina() {
  return (
    <>
      <Escena />
      <Cabecera />
      <main>
        <Inicio />
        <Afuera />
        <Adentro />
        <Calor />
        <Aviso />
        <Lanza />
        <Cierre />
      </main>
      <Pie />
      <Motor />
    </>
  );
}
