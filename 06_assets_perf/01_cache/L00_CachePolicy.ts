/**
 * [主题]: 远程资源缓存策略模型
 * [难度]: Medium
 * [前置]: Bundle 划分
 *
 * https://docs.cocos.com/creator/3.8/manual/zh/asset/cache-manager.html
 *
 * 查找顺序直觉：包内 → 本地缓存 → 临时目录 → 远程下载。
 */
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'

export type ResolveSource = 'package' | 'cache' | 'temp' | 'download'

export function resolveSource(opts: {
  inPackage: boolean
  inCache: boolean
  inTemp: boolean
}): ResolveSource {
  if (opts.inPackage) return 'package'
  if (opts.inCache) return 'cache'
  if (opts.inTemp) return 'temp'
  return 'download'
}

export class FakeCacheManager {
  private cache = new Map<string, number>() // url -> lastAccess
  private clock = 0
  constructor(private readonly maxEntries: number) {}

  put(url: string): void {
    this.clock += 1
    this.cache.set(url, this.clock)
    if (this.cache.size > this.maxEntries) this.clearLRU()
  }

  has(url: string): boolean {
    return this.cache.has(url)
  }

  clearLRU(): void {
    let oldestUrl = ''
    let oldest = Infinity
    for (const [url, t] of this.cache) {
      if (t < oldest) {
        oldest = t
        oldestUrl = url
      }
    }
    if (oldestUrl) this.cache.delete(oldestUrl)
  }

  get size(): number {
    return this.cache.size
  }
}

export function runTests(): void {
  assert.equal(resolveSource({ inPackage: true, inCache: true, inTemp: true }), 'package')
  assert.equal(resolveSource({ inPackage: false, inCache: true, inTemp: true }), 'cache')
  assert.equal(resolveSource({ inPackage: false, inCache: false, inTemp: true }), 'temp')
  assert.equal(resolveSource({ inPackage: false, inCache: false, inTemp: false }), 'download')

  const cm = new FakeCacheManager(2)
  cm.put('a')
  cm.put('b')
  cm.put('c')
  assert.equal(cm.size, 2)
  assert.equal(cm.has('a'), false)
  assert.equal(cm.has('b'), true)
  assert.equal(cm.has('c'), true)

  console.log('✅ CachePolicy 所有测试用例通过！')
}

export function bootstrap(): void {
  console.log('\n************ 缓存策略 ************\n')
  runTests()
}

const isDirect =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href
if (isDirect) bootstrap()
