import { describe, expect, it } from 'vitest'
import { buildOrderMessage, daysLabel, whatsappUrl } from '../src/js/site-utils.js'

describe('días del horario', () => {
  it('resume en un rango solo los días seguidos', () => {
    expect(daysLabel(['Mo', 'Tu', 'We', 'Th', 'Fr'])).toBe('Lunes a Viernes')
    expect(daysLabel(['Mo', 'We', 'Fr'])).toBe('Lunes, Miércoles y Viernes')
    expect(daysLabel(['Sa', 'Su'])).toBe('Sábado y Domingo')
    expect(daysLabel(['Su'])).toBe('Domingo')
  })
})

describe('pedido por WhatsApp', () => {
  it('lleva cada producto y el total', () => {
    const text = buildOrderMessage({ greeting: 'Hola' }, [{ name: 'Perro', qty: 2, price: 12000 }, { name: 'Gaseosa', qty: 1, price: 4000 }])
    expect(text).toMatch(/- 2 x Perro \(\$\s?24\.000\)/)
    expect(text).toMatch(/Total: \$\s?28\.000/)
  })

  it('no arma un enlace sin un número válido', () => {
    expect(whatsappUrl({ whatsapp: { number: '3001234567' } }, 'x')).toBeNull()
  })
})
