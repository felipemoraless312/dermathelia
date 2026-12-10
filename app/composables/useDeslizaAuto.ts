// Fila deslizable que avanza sola (pensada para celular): cada `intervalo` ms pasa al siguiente
// elemento y al final vuelve al primero. Sólo corre mientras la fila está a la vista; si la
// persona la toca o la desliza, espera unos segundos antes de seguir. No se detiene con el
// cursor. Con movimiento reducido no avanza sola. Devuelve el índice del elemento activo.
export function useDeslizaAuto(fila: Ref<HTMLElement | undefined>, opciones: { intervalo?: number, soloHasta?: number } = {}) {
  const intervalo = opciones.intervalo ?? 4000
  const activo = ref(0)
  let reloj: ReturnType<typeof setInterval> | undefined
  let visible = false
  let quietoHasta = 0
  let observador: IntersectionObserver | undefined
  let actual: HTMLElement | undefined

  const hijos = () => Array.from(fila.value?.children ?? []) as HTMLElement[]

  function medir() {
    const f = fila.value
    if (!f) return
    const centro = f.scrollLeft + f.clientWidth / 2
    let mejor = 0, dist = Infinity
    hijos().forEach((h, k) => {
      const d = Math.abs(h.offsetLeft + h.offsetWidth / 2 - centro)
      if (d < dist) { dist = d; mejor = k }
    })
    // Al llegar al tope derecho, el último cuenta como activo.
    if (f.scrollLeft + f.clientWidth >= f.scrollWidth - 4) mejor = hijos().length - 1
    activo.value = mejor
  }

  function ir(k: number) {
    const f = fila.value
    const h = hijos()[k]
    if (!f || !h) return
    f.scrollTo({ left: h.offsetLeft - (f.clientWidth - h.offsetWidth) / 2, behavior: 'smooth' })
  }

  function avanzar() {
    if (!visible || Date.now() < quietoHasta) return
    if (opciones.soloHasta && window.innerWidth >= opciones.soloHasta) return
    const n = hijos().length
    if (n < 2) return
    ir(activo.value >= n - 1 ? 0 : activo.value + 1)
  }

  const tocar = () => { quietoHasta = Date.now() + 6000 }

  function enlazar(f?: HTMLElement) {
    if (actual) {
      actual.removeEventListener('scroll', medir)
      actual.removeEventListener('touchstart', tocar)
      observador?.unobserve(actual)
    }
    actual = f
    if (!f) return
    f.addEventListener('scroll', medir, { passive: true })
    f.addEventListener('touchstart', tocar, { passive: true })
    observador?.observe(f)
    activo.value = 0
    nextTick(medir)
  }

  onMounted(() => {
    observador = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting }, { threshold: 0.5 })
    enlazar(fila.value)
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) reloj = setInterval(avanzar, intervalo)
  })
  watch(fila, f => enlazar(f))
  onBeforeUnmount(() => { clearInterval(reloj); enlazar(undefined); observador?.disconnect() })

  return { activo, ir }
}
