import type { ImageMetadata } from 'astro';
import foto01 from '../assets/galeria-recarga/01-wallbox-garaje-comunitario.webp';
import foto02 from '../assets/galeria-recarga/02-cuadro-protecciones.webp';
import foto03 from '../assets/galeria-recarga/03-cuadro-vivienda-protecciones.webp';
import foto04 from '../assets/galeria-recarga/04-centralizacion-contadores.webp';
import foto05 from '../assets/galeria-recarga/05-caja-conexiones-cableado.webp';
import foto06 from '../assets/galeria-recarga/06-contadores-centralizacion.webp';
import foto07 from '../assets/galeria-recarga/07-modulos-medida-protecciones.webp';
import foto08 from '../assets/galeria-recarga/08-canalizacion-cables.webp';

export interface FotoGaleria {
  src: ImageMetadata;
  alt: string;
  caption: string;
  destacada?: boolean;
}

export const galeriaRecarga: FotoGaleria[] = [
  {
    src: foto01,
    alt: 'Punto de recarga instalado en un garaje comunitario, con cuadro de protecciones y manguera conectada a un vehículo',
    caption: 'Punto de recarga en garaje comunitario',
    destacada: true,
  },
  {
    src: foto02,
    alt: 'Cuadro eléctrico con automáticos y diferenciales etiquetados tras una instalación',
    caption: 'Cuadro de protecciones etiquetado',
  },
  {
    src: foto03,
    alt: 'Cuadro de vivienda con protecciones, medidor de energía y circuitos identificados a mano',
    caption: 'Cuadro de vivienda con circuitos identificados',
  },
  {
    src: foto04,
    alt: 'Centralización de contadores y protecciones en un cuarto de instalaciones',
    caption: 'Centralización de contadores',
  },
  {
    src: foto05,
    alt: 'Caja de conexiones con embarrado y cableado ordenado durante una instalación eléctrica',
    caption: 'Caja de conexiones y cableado',
  },
  {
    src: foto06,
    alt: 'Contadores eléctricos en una centralización, con aviso de corte colocado en el módulo',
    caption: 'Contadores en centralización',
  },
  {
    src: foto07,
    alt: 'Módulos de medida y protecciones en una centralización de contadores',
    caption: 'Módulos de medida y protecciones',
  },
  {
    src: foto08,
    alt: 'Canalización de cables corrugados y tubo rígido sobre una centralización de contadores',
    caption: 'Canalización de cables',
  },
];
