import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'evento',
  title: 'Próximos Eventos (Agenda)',
  type: 'document',
  fields: [
    defineField({ name: 'titulo', title: 'Título del Evento', type: 'string', validation: (R) => R.required() }),
    defineField({ name: 'fechaTexto', title: 'Fecha (ej. 15 OCTUBRE 2024)', type: 'string', validation: (R) => R.required() }),
    defineField({ name: 'descripcion', title: 'Descripción detallada', type: 'text', rows: 3 }),
  ],
})