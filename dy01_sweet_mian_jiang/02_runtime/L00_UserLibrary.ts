/**
 * [主题]: 用户已下载皮肤库（可迁 localStorage / 服务端）
 * [难度]: Easy
 * [前置]: SkinCatalog
 */
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'

export class UserLibrary {
  private readonly owned = new Set<string>()

  constructor(initial: readonly string[] = []) {
    for (const id of initial) this.owned.add(id)
  }

  has(assetId: string): boolean {
    return this.owned.has(assetId)
  }

  add(assetId: string): void {
    this.owned.add(assetId)
  }

  addMany(ids: readonly string[]): void {
    for (const id of ids) this.owned.add(id)
  }

  list(): string[] {
    return [...this.owned].sort()
  }

  toJSON(): string[] {
    return this.list()
  }

  static fromJSON(raw: unknown): UserLibrary {
    if (!Array.isArray(raw)) return new UserLibrary()
    return new UserLibrary(raw.filter((x) => typeof x === 'string'))
  }
}

export function runTests(): void {
  const lib = new UserLibrary(['ico_home'])
  assert.equal(lib.has('ico_home'), true)
  assert.equal(lib.has('frame_gold'), false)
  lib.add('frame_gold')
  lib.addMany(['bg_hall', 'frame_gold'])
  assert.deepEqual(lib.list(), ['bg_hall', 'frame_gold', 'ico_home'])
  const again = UserLibrary.fromJSON(lib.toJSON())
  assert.equal(again.has('bg_hall'), true)
  console.log('✅ UserLibrary 所有测试用例通过！')
}

export function bootstrap(): void {
  console.log('\n************ 用户皮肤库 ************\n')
  runTests()
}

const isDirect =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href
if (isDirect) bootstrap()
