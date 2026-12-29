import { describe, expect, it } from 'vitest'
import {
  RESPAWN_MARGIN,
  RESPAWN_Y,
  applyAutoScroll,
  autoScrollDelta,
  clampPlayerX,
  computeCameraY,
  computeRespawn,
  shouldRespawn,
} from './endroll'
import { ENDROLL, PLAYER, STAGE_HEIGHT, STAGE_WIDTH } from './constants'

const WORLD_HEIGHT = ENDROLL.imageHeight // 2400
const MIN_X = PLAYER.width / 2 // 15
const MAX_X = STAGE_WIDTH - PLAYER.width / 2 // 785
const MAX_CAM_Y = WORLD_HEIGHT - STAGE_HEIGHT // 1800

describe('autoScrollDelta / applyAutoScroll (自動下スクロール)', () => {
  it('deltaMs=0 では進まない', () => {
    expect(autoScrollDelta(0)).toBe(0)
    expect(applyAutoScroll(123, 0)).toBe(123)
  })

  it('1000ms で scrollSpeed (30px) ちょうど進む', () => {
    expect(autoScrollDelta(1000)).toBe(ENDROLL.scrollSpeed)
    expect(applyAutoScroll(60, 1000)).toBe(60 + ENDROLL.scrollSpeed)
  })

  it('1 フレーム (約16.67ms) では scrollSpeed * deltaMs / 1000 進む', () => {
    expect(autoScrollDelta(16.6667)).toBeCloseTo(
      (ENDROLL.scrollSpeed * 16.6667) / 1000
    )
  })

  it('scrollSpeed を差し替えられる (0 では進まない)', () => {
    expect(autoScrollDelta(1000, 0)).toBe(0)
    expect(autoScrollDelta(1000, 60)).toBe(60)
  })
})

describe('shouldRespawn / computeRespawn (リスポーン)', () => {
  it('境界ちょうど (worldHeight + 100) ではリスポーンしない', () => {
    expect(shouldRespawn(WORLD_HEIGHT + RESPAWN_MARGIN, WORLD_HEIGHT)).toBe(
      false
    )
    expect(computeRespawn(WORLD_HEIGHT + RESPAWN_MARGIN, WORLD_HEIGHT)).toBe(
      null
    )
  })

  it('境界を 1px 超えたらリスポーンする', () => {
    expect(shouldRespawn(WORLD_HEIGHT + RESPAWN_MARGIN + 1, WORLD_HEIGHT)).toBe(
      true
    )
  })

  it('世界の中ではリスポーンしない', () => {
    expect(shouldRespawn(0, WORLD_HEIGHT)).toBe(false)
    expect(shouldRespawn(WORLD_HEIGHT, WORLD_HEIGHT)).toBe(false)
    expect(computeRespawn(WORLD_HEIGHT, WORLD_HEIGHT)).toBe(null)
  })

  it('リスポーン先はステージ中央・RESPAWN_Y で速度ゼロ', () => {
    expect(
      computeRespawn(WORLD_HEIGHT + RESPAWN_MARGIN + 1, WORLD_HEIGHT)
    ).toEqual({
      x: STAGE_WIDTH / 2,
      y: RESPAWN_Y,
      velocityX: 0,
      velocityY: 0,
    })
    expect(RESPAWN_Y).toBe(60)
  })

  it('stageWidth を差し替えるとリスポーン先の x も追従する', () => {
    expect(
      computeRespawn(WORLD_HEIGHT + RESPAWN_MARGIN + 1, WORLD_HEIGHT, 400)?.x
    ).toBe(200)
  })
})

describe('clampPlayerX (左右クランプ)', () => {
  it('左端ちょうど (minX) ではそのまま、速度も保持する', () => {
    expect(clampPlayerX(MIN_X, -50)).toEqual({ x: MIN_X, velocityX: -50 })
  })

  it('左端を 1px はみ出すと minX に戻し速度をゼロにする', () => {
    expect(clampPlayerX(MIN_X - 1, -50)).toEqual({ x: MIN_X, velocityX: 0 })
  })

  it('右端ちょうど (maxX) ではそのまま、速度も保持する', () => {
    expect(clampPlayerX(MAX_X, 50)).toEqual({ x: MAX_X, velocityX: 50 })
  })

  it('右端を 1px はみ出すと maxX に戻し速度をゼロにする', () => {
    expect(clampPlayerX(MAX_X + 1, 50)).toEqual({ x: MAX_X, velocityX: 0 })
  })

  it('範囲の中央では x / 速度ともにそのまま', () => {
    expect(clampPlayerX(STAGE_WIDTH / 2, 120)).toEqual({
      x: STAGE_WIDTH / 2,
      velocityX: 120,
    })
  })

  it('大きくはみ出しても端に張り付く', () => {
    expect(clampPlayerX(-10000, -180).x).toBe(MIN_X)
    expect(clampPlayerX(10000, 180).x).toBe(MAX_X)
  })
})

describe('computeCameraY (カメラ追従)', () => {
  it('プレイヤーが画面中央より上では 0 にクランプ (境界ちょうども 0)', () => {
    expect(computeCameraY(0, WORLD_HEIGHT)).toBe(0)
    expect(computeCameraY(STAGE_HEIGHT / 2, WORLD_HEIGHT)).toBe(0)
  })

  it('追従範囲内では playerY - STAGE_HEIGHT/2 を返す', () => {
    expect(computeCameraY(STAGE_HEIGHT / 2 + 1, WORLD_HEIGHT)).toBe(1)
    expect(computeCameraY(1200, WORLD_HEIGHT)).toBe(1200 - STAGE_HEIGHT / 2)
  })

  it('下限ちょうど (playerY = worldHeight - STAGE_HEIGHT/2) で最大値になる', () => {
    expect(computeCameraY(WORLD_HEIGHT - STAGE_HEIGHT / 2, WORLD_HEIGHT)).toBe(
      MAX_CAM_Y
    )
  })

  it('世界の下端を超えても worldHeight - STAGE_HEIGHT でクランプ', () => {
    expect(computeCameraY(WORLD_HEIGHT, WORLD_HEIGHT)).toBe(MAX_CAM_Y)
    expect(computeCameraY(WORLD_HEIGHT + 10000, WORLD_HEIGHT)).toBe(MAX_CAM_Y)
  })

  it('stageHeight を差し替えられる', () => {
    expect(computeCameraY(500, WORLD_HEIGHT, 200)).toBe(400)
    expect(computeCameraY(5000, WORLD_HEIGHT, 200)).toBe(WORLD_HEIGHT - 200)
  })
})
