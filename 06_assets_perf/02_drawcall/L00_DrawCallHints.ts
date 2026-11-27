/**
 * [主题]: DrawCall / 合批打断直觉（离线规则）
 * [难度]: Medium
 * [前置]: UI Sprite/Label
 *
 * Sprite：https://docs.cocos.com/creator/3.8/manual/zh/ui-system/components/editor/sprite.html
 * SpriteFrame Packable：https://docs.cocos.com/creator/3.8/manual/zh/asset/sprite-frame.html
 *
 * 不是引擎级合批模拟；帮助建立「材质/纹理切换会增 DC」意识。
 */
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'

export type DrawItem = {
  textureId: string
  materialId: string
  /** 自定义 effect 常需关闭 Packable */
  packable: boolean
}

/** 相邻同纹理同材质可合为 1 批（极度简化） */
export function estimateBatches(items: readonly DrawItem[]): number {
  if (items.length === 0) return 0
  let batches = 1
  for (let i = 1; i < items.length; i++) {
    const prev = items[i - 1]
    const cur = items[i]
    if (prev.textureId !== cur.textureId || prev.materialId !== cur.materialId) {
      batches += 1
    }
  }
  return batches
}

export function shouldDisablePackable(usesCustomUvEffect: boolean): boolean {
  return usesCustomUvEffect
}

export function runTests(): void {
  assert.equal(
    estimateBatches([
      { textureId: 'ui', materialId: 'builtin', packable: true },
      { textureId: 'ui', materialId: 'builtin', packable: true },
      { textureId: 'hero', materialId: 'builtin', packable: true },
    ]),
    2,
  )
  assert.equal(shouldDisablePackable(true), true)
  assert.equal(shouldDisablePackable(false), false)
  console.log('✅ DrawCallHints 所有测试用例通过！')
}

export function bootstrap(): void {
  console.log('\n************ DrawCall 直觉 ************\n')
  runTests()
}

const isDirect =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href
if (isDirect) bootstrap()
