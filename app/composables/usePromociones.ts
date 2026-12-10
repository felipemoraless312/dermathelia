// Vigencia de la campaña de promociones. Se evalúa al generar el sitio y otra vez en el
// navegador al montar, para que la campaña desaparezca sola al terminar aunque el sitio
// estático no se haya vuelto a generar.
import { campana, campanaVigente, promoDe, promociones } from '~/data/promociones'

export function usePromociones() {
  const vigente = useState('promo-vigente', () => campanaVigente())
  onMounted(() => { vigente.value = campanaVigente() })
  const de = (proc?: string) => (vigente.value && proc ? promoDe(proc) : undefined)
  return { vigente, campana, promociones, de }
}
