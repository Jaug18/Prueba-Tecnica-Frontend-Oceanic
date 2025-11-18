// Utilidades para formatear datos

/**
 * Formatea un número como moneda en dólares
 * @param value - El valor a formatear
 * @returns El valor formateado como string
 */
export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value)
}

/**
 * Formatea un número con separadores de miles
 * @param value - El valor a formatear
 * @returns El valor formateado como string
 */
export function formatNumber(value: number): string {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(value)
}

/**
 * Formatea un número como porcentaje
 * @param value - El valor a formatear (0-100)
 * @returns El valor formateado como string
 */
export function formatPercentage(value: number): string {
  return `${value}%`
}
