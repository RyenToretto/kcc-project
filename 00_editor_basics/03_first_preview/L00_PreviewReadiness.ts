/**
 * [主题]: 「能预览」验收条件检查器
 * [难度]: Easy
 * [前置]: 已按 CHECKLIST 建过场景；本课用纯数据模拟验收，不依赖编辑器进程
 *
 * 官方 Hello World / 第一款游戏：
 * https://docs.cocos.com/creator/3.8/manual/zh/getting-started/helloworld/
 * https://docs.cocos.com/creator/3.8/manual/zh/getting-started/first-game/
 *
 * 用途：自检是否具备「独立新建 2D 项目、保存场景、预览运行」的阶段 0 验收能力。
 */
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'

export type PreviewChecklist = {
  creatorInstalled38: boolean
  projectOpened: boolean
  sceneSaved: boolean
  hasCameraOrCanvas: boolean
  previewClicked: boolean
  sawConsoleOrGameView: boolean
}

export type GateResult = {
  ok: boolean
  missing: string[]
}

const LABELS: Record<keyof PreviewChecklist, string> = {
  creatorInstalled38: '已安装 Creator 3.8.x',
  projectOpened: '已用 Dashboard 打开项目',
  sceneSaved: '场景已保存（未保存预览会丢改动）',
  hasCameraOrCanvas: '场景中有 Camera（3D/2D）或 Canvas（UI）',
  previewClicked: '已点击编辑器预览',
  sawConsoleOrGameView: '浏览器/模拟器中看到画面或日志',
}

/** 直观版：缺哪项就列出来 */
export function checkPreviewReady(c: PreviewChecklist): GateResult {
  const missing: string[] = []
  for (const key of Object.keys(LABELS) as (keyof PreviewChecklist)[]) {
    if (!c[key]) missing.push(LABELS[key])
  }
  return { ok: missing.length === 0, missing }
}

/** 进阶版：给出下一步建议（编辑器操作，非代码） */
export function nextAction(c: PreviewChecklist): string {
  const { missing } = checkPreviewReady(c)
  if (missing.length === 0) {
    return '阶段 0 验收通过，进入 01_ts_components'
  }
  return `下一步: ${missing[0]}`
}

export function runTests(): void {
  const empty = checkPreviewReady({
    creatorInstalled38: false,
    projectOpened: false,
    sceneSaved: false,
    hasCameraOrCanvas: false,
    previewClicked: false,
    sawConsoleOrGameView: false,
  })
  assert.equal(empty.ok, false)
  assert.ok(empty.missing.length === 6)

  const ready: PreviewChecklist = {
    creatorInstalled38: true,
    projectOpened: true,
    sceneSaved: true,
    hasCameraOrCanvas: true,
    previewClicked: true,
    sawConsoleOrGameView: true,
  }
  assert.equal(checkPreviewReady(ready).ok, true)
  assert.equal(nextAction(ready), '阶段 0 验收通过，进入 01_ts_components')

  const almost = { ...ready, sceneSaved: false }
  assert.equal(nextAction(almost).includes('场景已保存'), true)

  console.log('✅ PreviewReadiness 所有测试用例通过！')
}

export function bootstrap(): void {
  console.log('\n************ 预览验收检查器 ************\n')
  runTests()
}

const isDirect =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href
if (isDirect) bootstrap()
