/**
 * =============================================================================
 * DATOS EDITABLES — CARGADORES
 * =============================================================================
 * Silvio aún no ha enviado precios ni fichas de producto.
 * NO inventar importes, potencias ni características técnicas.
 *
 * Cómo actualizar cuando lleguen los datos reales:
 * 1. Precio: cambia `precio` (ahora mismo "PRECIO PENDIENTE").
 *    Ejemplo futuro: "890 €" — solo cuando Silvio lo confirme.
 * 2. Descripción: sustituye el texto provisional por la ficha real,
 *    sin añadir datos que no se hayan confirmado.
 * 3. Modelo de Autel: ahora figura solo como «Autel».
 * 4. Pon `precioPendiente` a `false` cuando el precio esté relleno.
 * =============================================================================
 */

import type { ImageMetadata } from 'astro';
import fotoOhme from '../assets/cargadores/ohme-home-pro.webp';
import fotoV2c from '../assets/cargadores/v2c-trydan.webp';
import fotoAutel from '../assets/cargadores/autel.webp';

export const PRECIO_PENDIENTE = 'PRECIO PENDIENTE';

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
    imagen: fotoOhme,
    imagenAlt: 'Cargador Ohme Home Pro',
    fotoPendiente: false,
  },
  {
    id: 'v2c-trydan',
    nombre: 'V2C Trydan',
    marca: 'V2C',
    descripcion:
      'Cargador V2C Trydan para vivienda o plaza de garaje. Descripción, precio y foto pendientes de confirmar.',
    precio: PRECIO_PENDIENTE, // PLACEHOLDER — rellenar cuando Silvio envíe el precio
    precioPendiente: true,
    imagen: fotoV2c,
    imagenAlt: 'Cargador V2C Trydan',
    fotoPendiente: false,
  },
  {
    id: 'autel',
    nombre: 'Autel',
    marca: 'Autel',
    descripcion:
      'Cargador doméstico Autel de última generación. Modelo exacto, descripción, precio y foto pendientes de confirmar.',
    precio: PRECIO_PENDIENTE, // PLACEHOLDER — rellenar cuando Silvio envíe el precio
    precioPendiente: true,
    imagen: fotoAutel,
    imagenAlt: 'Cargador doméstico Autel',
    fotoPendiente: false,
  },
];
