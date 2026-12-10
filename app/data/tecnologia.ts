// Tecnología: equipos que la clínica dice utilizar, derivados de los servicios (campo
// `tecnologia` en servicios.ts) para no duplicar datos. Vigencia por confirmar con la clínica.
import { categorias } from './servicios'

export interface Tecnologia {
  equipo: string
  servicio: string
  descripcion: string
  categoria: string
  slug: string
}

// Un equipo puede usarse en varios servicios (p. ej. Toskani): se agrupan en una sola fila.
const todas = categorias.flatMap(c =>
  c.grupos.flatMap(g => g.servicios
    .filter(s => s.tecnologia)
    .map(s => ({ equipo: s.tecnologia!, servicio: s.nombre, descripcion: s.descripcion, categoria: c.titulo, slug: c.slug }))),
)
export const tecnologias: Tecnologia[] = todas.reduce<Tecnologia[]>((acc, t) => {
  const previa = acc.find(x => x.equipo === t.equipo)
  if (!previa) acc.push({ ...t })
  else if (!previa.servicio.includes(t.servicio)) {
    previa.servicio = `${previa.servicio} y ${t.servicio.toLowerCase()}`
    previa.descripcion = `${previa.descripcion} ${t.descripcion}`
  }
  return acc
}, [])
