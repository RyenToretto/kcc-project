/**
 * [主题]: 本地存档 Store（可迁到 sys.localStorage / tt.setStorage）
 * [难度]: Easy
 * [前置]: JSON 序列化；真机换平台存储 API
 */
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'

export type SaveData = {
  level: number
  bestScore: number
  updatedAt: number
}

export class LocalSaveStore {
  private raw = new Map<string, string>()

  save(key: string, data: SaveData): void {
    this.raw.set(key, JSON.stringify(data))
  }

  load(key: string): SaveData | null {
    const s = this.raw.get(key)
    if (!s) return null
    return JSON.parse(s) as SaveData
  }

  updateBest(key: string, score: number, now = Date.now()): SaveData {
    const prev = this.load(key) ?? { level: 1, bestScore: 0, updatedAt: 0 }
    const bestScore = Math.max(prev.bestScore, score)
    const next = { ...prev, bestScore, updatedAt: now }
    this.save(key, next)
    return next
  }
}

export function runTests(): void {
  const store = new LocalSaveStore()
  assert.equal(store.load('u1'), null)
  store.save('u1', { level: 2, bestScore: 10, updatedAt: 1 })
  assert.equal(store.load('u1')?.bestScore, 10)
  const n = store.updateBest('u1', 7, 2)
  assert.equal(n.bestScore, 10)
  const m = store.updateBest('u1', 20, 3)
  assert.equal(m.bestScore, 20)
  console.log('✅ LocalSaveStore 所有测试用例通过！')
}

export function bootstrap(): void {
  console.log('\n************ 本地存档 ************\n')
  runTests()
}

const isDirect =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href
if (isDirect) bootstrap()
