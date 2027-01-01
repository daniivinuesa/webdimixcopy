/**
 * =============================================================================
 * DATOS EDITABLES — CARGADORES
 * =============================================================================
 * Silvio aún no ha enviado precios ni fotos de producto.
 * NO inventar importes, potencias ni características técnicas.
 *
 * Cómo actualizar cuando lleguen los datos reales:
 * 1. Precio: cambia `precio` (ahora mismo "PRECIO PENDIENTE").
 *    Ejemplo futuro: "890 €" — solo cuando Silvio lo confirme.
 * 2. Foto: sustituye el archivo en `src/assets/cargadores/` por la foto real
 *    y actualiza el `import` de abajo, o deja el mismo nombre de archivo.
 * 3. Descripción: sustituye el texto provisional por la ficha real,
 *    sin añadir datos que no se hayan confirmado.
 * 4. Pon `precioPendiente` y `fotoPendiente` a `false` cuando estén rellenos.
 * =============================================================================
 */

import type { ImageMetadata } from 'astro';
import fotoOhme from '../assets/cargadores/ohme-home-pro-placeholder.webp';
import fotoV2c from '../assets/cargadores/v2c-trydan-placeholder.webp';
import fotoAutel from '../assets/cargadores/autel-placeholder.webp';

export const PRECIO_PENDIENTE = 'PRECIO PENDIENTE';
export const FOTO_PENDIENTE = 'FOTO PENDIENTE';

export interface Cargador {
  id: string;
  nombre: string;
  marca: string;
  /** Texto corto. Provisional hasta recibir la ficha real. */
  descripcion: string;
  /** PLACEHOLDER: no publicar un precio inventado. */
  precio: string;
  precioPendiente: boolean;
  imagen: ImageMetadata;
  imagenAlt: string;
  fotoPendiente: boolean;
}

export const cargadores: Cargador[] = [
  {
    id: 'ohme-home-pro',
    nombre: 'Ohme Home Pro',
    marca: 'Ohme',
    descripcion:
      'Cargador doméstico Ohme Home Pro. Descripción, precio y foto pendientes de confirmar.',
    precio: PRECIO_PENDIENTE, // PLACEHOLDER — rellenar cuando Silvio envíe el precio
    precioPendiente: true,
    imagen: fotoOhme, // PLACEHOLDER — sustituir por la foto real del producto
    imagenAlt: 'Ohme Home Pro — foto de producto pendiente',
    fotoPendiente: true,
  },
  {
    id: 'v2c-trydan',
    nombre: 'V2C Trydan',
    marca: 'V2C',
    descripcion:
      'Cargador V2C Trydan para vivienda o plaza de garaje. Descripción, precio y foto pendientes de confirmar.',
    precio: PRECIO_PENDIENTE, // PLACEHOLDER — rellenar cuando Silvio envíe el precio
    precioPendiente: true,
    imagen: fotoV2c, // PLACEHOLDER — sustituir por la foto real del producto
    imagenAlt: 'V2C Trydan — foto de producto pendiente',
    fotoPendiente: true,
  },
  {
    id: 'autel',
    nombre: 'Autel',
    marca: 'Autel',
    descripcion:
      'Cargador doméstico Autel de última generación. Modelo exacto, descripción, precio y foto pendientes de confirmar.',
    precio: PRECIO_PENDIENTE, // PLACEHOLDER — rellenar cuando Silvio envíe el precio
    precioPendiente: true,
    imagen: fotoAutel, // PLACEHOLDER — sustituir por la foto real del producto
    imagenAlt: 'Cargador doméstico Autel — foto de producto pendiente',
    fotoPendiente: true,
  },
];
