/**
 * [主题]: 通用对象池（子弹 / 敌人复用）
 * [难度]: Medium
 * [前置]: 03 状态机；小游戏性能入门
 *
 * 抖音主包与帧率敏感：频繁 instantiate/destroy 易卡顿，池化是基本功。
 * 迁到 Creator：createFn 里 instantiate(prefab)，release 时 active=false 收回。
 */
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'

export class ObjectPool<T> {
  private readonly free: T[] = []
  private created = 0

  constructor(
    private readonly createFn: () => T,
    private readonly resetFn: (item: T) => void,
    initial = 0,
  ) {
    for (let i = 0; i < initial; i++) {
      this.free.push(this.createFn())
      this.created += 1
    }
  }

  get sizeFree(): number {
    return this.free.length
  }

  get sizeCreated(): number {
    return this.created
  }

  acquire(): T {
    const item = this.free.pop()
    if (item) return item
    this.created += 1
    return this.createFn()
  }

  release(item: T): void {
    this.resetFn(item)
    this.free.push(item)
  }
}

type Bullet = { id: number; alive: boolean }

export function runTests(): void {
  let seq = 0
  const pool = new ObjectPool<Bullet>(
    () => ({ id: ++seq, alive: true }),
    (b) => {
      b.alive = false
    },
    2,
  )
  assert.equal(pool.sizeCreated, 2)
  assert.equal(pool.sizeFree, 2)

  const a = pool.acquire()
  const b = pool.acquire()
  assert.equal(pool.sizeFree, 0)
  assert.notEqual(a.id, b.id)
  a.alive = true
  pool.release(a)
  assert.equal(a.alive, false)
  assert.equal(pool.sizeFree, 1)

  const c = pool.acquire()
  assert.equal(c, a, '应复用已释放对象')
  pool.release(b)
  const d = pool.acquire()
  assert.equal(d, b, '再次释放后应复用 b')
  const e = pool.acquire()
  assert.equal(pool.sizeCreated, 3)
  assert.equal(e.alive, true)

  console.log('✅ ObjectPool 所有测试用例通过！')
}

export function bootstrap(): void {
  console.log('\n************ 对象池 ************\n')
  runTests()
}

const isDirect =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href
if (isDirect) bootstrap()
