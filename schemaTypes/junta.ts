import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'junta',
  title: 'Junta Directiva',
  type: 'document',
  fields: [
    defineField({ name: 'nombre', title: 'Nombre Completo', type: 'string', validation: (R) => R.required() }),
    defineField({ name: 'cargo', title: 'Cargo (ej. PRESIDENTE)', type: 'string', validation: (R) => R.required() }),
    defineField({ name: 'foto', title: 'Foto de Perfil', type: 'image', options: { hotspot: true }, validation: (R) => R.required() }),
    defineField({ name: 'linkedin', title: 'Enlace a LinkedIn (Opcional)', type: 'url' }),
    defineField({ name: 'orden', title: 'Orden (1 para Presi, 2 para Vice, etc.)', type: 'number' }),
  ],
})