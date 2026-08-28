import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'configuracion',
  title: 'Configuración General',
  type: 'document',
  fields: [
    defineField({
      name: 'imagenHero',
      title: 'Imagen de Fondo Hero',
      type: 'image',
      options: { hotspot: true }
    }),
    defineField({
      name: 'correoContacto',
      title: 'Correo Electrónico de Contacto',
      type: 'string',
      validation: (Rule) => Rule.email()
    }),
    defineField({
      name: 'instagramUrl',
      title: 'URL Instagram',
      type: 'url'
    }),
    defineField({
      name: 'facebookUrl',
      title: 'URL Facebook',
      type: 'url'
    }),
    defineField({
      name: 'xUrl',
      title: 'URL X (Twitter)',
      type: 'url'
    }),
    defineField({
      name: 'tiktokUrl',
      title: 'URL TikTok',
      type: 'url'
    }),
    defineField({
      name: 'linkedinUrl',
      title: 'URL LinkedIn',
      type: 'url'
    }),
    defineField({
      name: 'youtubeUrl',
      title: 'URL YouTube',
      type: 'url'
    }),
    defineField({
      name: 'periodoGestion',
      title: 'Período de Gestión (ej. 2026-2)',
      type: 'string',
      initialValue: '2026-2',
    }),
    defineField({
      name: 'quienesSomosParrafo1',
      title: 'Quiénes Somos - Párrafo 1',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'quienesSomosParrafo2',
      title: 'Quiénes Somos - Párrafo 2',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'mision',
      title: 'Misión',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'vision',
      title: 'Visión',
      type: 'text',
      rows: 3,
    }),
  ],
});