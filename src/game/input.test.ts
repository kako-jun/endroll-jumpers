import { describe, expect, it } from 'vitest'
import { computeJustPressed } from './input'

describe('computeJustPressed (tick の立ち上がり判定)', () => {
  it('押していない → 押していない: false', () => {
    expect(computeJustPressed(false, false)).toBe(false)
  })

  it('押していない → 押した (立ち上がり): true', () => {
    expect(computeJustPressed(true, false)).toBe(true)
  })

  it('押している → 押し続け: false (連続発火しない)', () => {
    expect(computeJustPressed(true, true)).toBe(false)
  })

  it('押している → 離した: false', () => {
    expect(computeJustPressed(false, true)).toBe(false)
  })
})
