import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'lineaTrabajo',
  title: 'Líneas de Trabajo',
  type: 'document',
  fields: [
    defineField({ name: 'titulo', title: 'Nombre de la línea (ej. Visitas Técnicas)', type: 'string', validation: (R) => R.required() }),
    defineField({ name: 'descripcion', title: 'Descripción corta', type: 'text', rows: 3 }),
    defineField({ name: 'imagen', title: 'Imagen de cabecera', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'orden', title: 'Orden de aparición', type: 'number' }),
  ],
})