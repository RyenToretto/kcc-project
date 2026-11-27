/**
 * [主题]: @ccclass 注册表——类名唯一与「挂载到节点」概念
 * [难度]: Easy
 * [前置]: 00_editor_basics
 *
 * 官方：
 * https://docs.cocos.com/creator/3.8/manual/zh/scripting/setup.html
 * https://docs.cocos.com/creator/3.8/manual/zh/scripting/decorator.html
 *
 * 对比：普通 TS class 可同名分模块；Creator 的 cc 类名在整个项目必须独一无二。
 * 用途：解释为何「不同文件夹同名 @ccclass」会炸，以及组件必须挂节点才有生命周期。
 */
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'

export class CcclassRegistry {
  private readonly classes = new Map<string, string>()
  /** nodeId -> 已挂载的 cc 类名列表 */
  private readonly mounts = new Map<string, string[]>()

  register(ccclassName: string, fileHint: string): void {
    if (!ccclassName) throw new Error('cc 类名不能为空')
    if (ccclassName.startsWith('cc.') || ccclassName.startsWith('internal.')) {
      throw new Error('类名不能使用保留前缀 cc. / internal.')
    }
    if (this.classes.has(ccclassName)) {
      throw new Error(`类名重复: ${ccclassName}（已有 ${this.classes.get(ccclassName)}）`)
    }
    this.classes.set(ccclassName, fileHint)
  }

  attach(nodeId: string, ccclassName: string): void {
    if (!this.classes.has(ccclassName)) {
      throw new Error(`未注册的 cc 类: ${ccclassName}`)
    }
    const list = this.mounts.get(nodeId) ?? []
    list.push(ccclassName)
    this.mounts.set(nodeId, list)
  }

  componentsOn(nodeId: string): string[] {
    return [...(this.mounts.get(nodeId) ?? [])]
  }

  has(ccclassName: string): boolean {
    return this.classes.has(ccclassName)
  }
}

export function runTests(): void {
  const reg = new CcclassRegistry()
  reg.register('PlayerMover', 'assets/scripts/PlayerMover.ts')
  assert.equal(reg.has('PlayerMover'), true)

  let dup = false
  try {
    reg.register('PlayerMover', 'assets/other/PlayerMover.ts')
  } catch {
    dup = true
  }
  assert.equal(dup, true)

  let reserved = false
  try {
    reg.register('cc.Node', 'x.ts')
  } catch {
    reserved = true
  }
  assert.equal(reserved, true)

  let missing = false
  try {
    reg.attach('node-1', 'NotExist')
  } catch {
    missing = true
  }
  assert.equal(missing, true)

  reg.attach('node-1', 'PlayerMover')
  assert.deepEqual(reg.componentsOn('node-1'), ['PlayerMover'])
  assert.deepEqual(reg.componentsOn('empty'), [])

  console.log('✅ CcclassRegistry 所有测试用例通过！')
}

export function bootstrap(): void {
  console.log('\n************ ccclass 注册与挂载 ************\n')
  runTests()
}

const isDirect =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href
if (isDirect) bootstrap()
