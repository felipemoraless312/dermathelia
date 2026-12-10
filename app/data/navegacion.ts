import { categorias } from './servicios'

export interface EnlaceNav {
  label: string
  to: string
  hijos?: { label: string, to: string, numero?: string }[]
}

export const navegacion: EnlaceNav[] = [
  {
    label: 'Servicios',
    to: '/servicios',
    hijos: [
      ...categorias.map(c => ({ label: c.titulo, to: `/servicios/${c.slug}`, numero: c.numero })),
      { label: 'Tecnología', to: '/tecnologia', numero: '05' },
      { label: 'Instalaciones', to: '/instalaciones', numero: '06' },
    ],
  },
  { label: 'Procedimientos', to: '/procedimientos' },
  { label: 'La doctora', to: '/la-doctora' },
  { label: 'Farmacia', to: '/servicios/farmacia-dermatologica' },
  { label: 'Contacto', to: '/contacto' },
]
