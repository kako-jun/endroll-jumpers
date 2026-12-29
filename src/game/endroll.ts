// EndrollScene の計算を切り出した純粋関数群。
// シーン (Pixi の Container / Graphics) から分離し、境界値テストで検証できるようにする。
// いずれも引数だけから結果が決まり、副作用はない。既定値は constants.ts の現行値で、
// 呼び出し側の挙動は切り出し前と変わらない。

import { ENDROLL, PLAYER, STAGE_HEIGHT, STAGE_WIDTH } from './constants'

/** リスポーン判定の余白: プレイヤーの y が worldHeight + この値 を超えたらリスポーン */
export const RESPAWN_MARGIN = 100

/** リスポーン先の y (x はステージ中央、速度はゼロにリセット) */
export const RESPAWN_Y = 60

/** 自動下スクロールで 1 フレームに進む距離 (px)。scrollSpeed は px/sec */
export const autoScrollDelta = (
  deltaMs: number,
  scrollSpeed: number = ENDROLL.scrollSpeed
): number => (scrollSpeed * deltaMs) / 1000

/** 自動下スクロールを適用したあとの y */
export const applyAutoScroll = (
  y: number,
  deltaMs: number,
  scrollSpeed: number = ENDROLL.scrollSpeed
): number => y + autoScrollDelta(deltaMs, scrollSpeed)

/** y がリスポーン境界を超えたか。境界ちょうど (worldHeight + RESPAWN_MARGIN) はまだ超えていない */
export const shouldRespawn = (y: number, worldHeight: number): boolean =>
  y > worldHeight + RESPAWN_MARGIN

export interface RespawnState {
  x: number
  y: number
  velocityX: number
  velocityY: number
}

/**
 * リスポーンが必要ならリスポーン先の状態を、不要なら null を返す。
 * リスポーン先はステージ中央・RESPAWN_Y、速度はゼロ。
 */
export const computeRespawn = (
  y: number,
  worldHeight: number,
  stageWidth: number = STAGE_WIDTH
): RespawnState | null =>
  shouldRespawn(y, worldHeight)
    ? { x: stageWidth / 2, y: RESPAWN_Y, velocityX: 0, velocityY: 0 }
    : null

export interface ClampedX {
  x: number
  velocityX: number
}

/**
 * プレイヤーの x をステージ左右端の内側にクランプする。
 * クランプされた側では velocityX をゼロにする。範囲内 (端ちょうどを含む) では
 * x / velocityX ともにそのまま返す。
 */
export const clampPlayerX = (
  x: number,
  velocityX: number,
  stageWidth: number = STAGE_WIDTH,
  playerWidth: number = PLAYER.width
): ClampedX => {
  const minX = playerWidth / 2
  const maxX = stageWidth - playerWidth / 2
  if (x < minX) return { x: minX, velocityX: 0 }
  if (x > maxX) return { x: maxX, velocityX: 0 }
  return { x, velocityX }
}

/**
 * プレイヤーを画面中央に保つカメラ y。
 * 0 (世界の上端) から worldHeight - stageHeight (世界の下端) の範囲にクランプする。
 */
export const computeCameraY = (
  playerY: number,
  worldHeight: number,
  stageHeight: number = STAGE_HEIGHT
): number => {
  const targetCamY = playerY - stageHeight / 2
  return Math.max(0, Math.min(worldHeight - stageHeight, targetCamY))
}
