/**
 * Fuente única de la altura del nav fijo (en px). Cambiar solo este valor
 * actualiza el propio nav, los espaciadores de cada página y los cálculos
 * de scroll (DiaSection) que dependen de dónde termina el nav.
 */
export const NAV_HEIGHT = 56

/** Aire extra debajo del nav para páginas con contenido normal (no edge-to-edge). */
const PAGE_TOP_GAP = 40

export const PAGE_TOP_PADDING = NAV_HEIGHT + PAGE_TOP_GAP
