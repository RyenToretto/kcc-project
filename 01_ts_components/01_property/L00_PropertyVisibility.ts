/**
 * [主题]: @property 可见性与序列化规则（离线模型）
 * [难度]: Easy
 * [前置]: 知道组件能挂到节点
 *
 * 官方装饰器文档：
 * https://docs.cocos.com/creator/3.8/manual/zh/scripting/decorator.html
 *
 * 对比：普通类字段只存在内存；@property 可进场景序列化并出现在属性检查器。
 * 用途：解释为何 `_speed` 默认不显示、serializable:false 不存盘。
 */
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'

export type PropDef = {
  name: string
  /** 是否声明了 @property */
  decorated: boolean
  visible?: boolean
  serializable?: boolean
}

export type PropView = {
  name: string
  showInInspector: boolean
  willSerialize: boolean
}

/**
 * 直观版：按官方习惯推导
 * - 未 @property：不进检查器、不序列化（本模型简化）
 * - 以 _ 开头：默认隐藏，但仍可序列化（除非 serializable:false）
 * - visible / serializable 可强制覆盖
 */
export function resolveProperty(p: PropDef): PropView {
  if (!p.decorated) {
    return { name: p.name, showInInspector: false, willSerialize: false }
  }
  const serializable = p.serializable !== false
  let show = !p.name.startsWith('_')
  if (p.visible === true) show = true
  if (p.visible === false) show = false
  return { name: p.name, showInInspector: show, willSerialize: serializable }
}

/** 进阶版：一批属性里，检查器可见列表 */
export function inspectorFields(defs: readonly PropDef[]): string[] {
  return defs.filter((d) => resolveProperty(d).showInInspector).map((d) => d.name)
}

export function runTests(): void {
  assert.deepEqual(resolveProperty({ name: 'speed', decorated: true }), {
    name: 'speed',
    showInInspector: true,
    willSerialize: true,
  })
  assert.deepEqual(resolveProperty({ name: '_hp', decorated: true }), {
    name: '_hp',
    showInInspector: false,
    willSerialize: true,
  })
  assert.equal(
    resolveProperty({ name: '_hp', decorated: true, visible: true }).showInInspector,
    true,
  )
  assert.equal(
    resolveProperty({ name: 'secret', decorated: true, visible: false }).showInInspector,
    false,
  )
  assert.equal(
    resolveProperty({ name: 'tmp', decorated: true, serializable: false }).willSerialize,
    false,
  )
  assert.equal(resolveProperty({ name: 'raw', decorated: false }).willSerialize, false)

  const fields = inspectorFields([
    { name: 'speed', decorated: true },
    { name: '_internal', decorated: true },
    { name: 'label', decorated: true },
  ])
  assert.deepEqual(fields, ['speed', 'label'])

  console.log('✅ PropertyVisibility 所有测试用例通过！')
}

export function bootstrap(): void {
  console.log('\n************ @property 可见性 ************\n')
  runTests()
}

const isDirect =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href
if (isDirect) bootstrap()
