import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'noticia',
  title: 'Memorias y Eventos Anteriores',
  type: 'document',
  fields: [
    defineField({ name: 'titulo', title: 'Título del Evento/Noticia', type: 'string', validation: (R) => R.required() }),
    defineField({ name: 'categoria', title: 'Etiqueta/Categoría (ej. Visita Técnica, Conferencia)', type: 'string' }),
    defineField({ name: 'fechaTexto', title: 'Fecha legible (ej. Octubre 2024)', type: 'string' }),
    defineField({ name: 'imagen', title: 'Imagen de Portada', type: 'image', options: { hotspot: true }, validation: (R) => R.required() }),
    defineField({ name: 'resumen', title: 'Descripción corta', type: 'text', rows: 3 }),
  ],
})