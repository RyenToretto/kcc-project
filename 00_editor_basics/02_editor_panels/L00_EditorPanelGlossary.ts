/**
 * [主题]: 编辑器面板词汇表（零基础认路）
 * [难度]: Easy
 * [前置]: 已打开过一次 Creator；对照官方界面介绍
 *
 * 官方：
 * https://docs.cocos.com/creator/3.8/manual/zh/editor/
 * Hello World 里也有面板简述：
 * https://docs.cocos.com/creator/3.8/manual/zh/getting-started/helloworld/
 *
 * 对比：IDE 的 Project / Inspector —— 这里「层级」管场景树，「资源」管 assets。
 * 用途：听教程说「拖到属性检查器」时不会迷路。
 */
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'

export type PanelId =
  | 'hierarchy'
  | 'assets'
  | 'scene'
  | 'inspector'
  | 'console'
  | 'preview'
  | 'animation'

export type PanelInfo = {
  id: PanelId
  cn: string
  job: string
}

export const PANELS: readonly PanelInfo[] = [
  {
    id: 'hierarchy',
    cn: '层级管理器',
    job: '树状展示场景中所有节点及父子关系，与场景编辑器同步',
  },
  {
    id: 'assets',
    cn: '资源管理器',
    job: '展示 assets 文件夹资源；可拖入外部文件或菜单导入',
  },
  {
    id: 'scene',
    cn: '场景编辑器',
    job: '所见即所得地搭建与编辑场景可视内容',
  },
  {
    id: 'inspector',
    cn: '属性检查器',
    job: '查看编辑当前选中节点与组件属性（含脚本 @property）',
  },
  {
    id: 'console',
    cn: '控制台',
    job: '显示报错、警告与引擎/脚本日志',
  },
  {
    id: 'preview',
    cn: '项目预览',
    job: '用浏览器或模拟器预览当前场景运行效果',
  },
  {
    id: 'animation',
    cn: '动画编辑器',
    job: '编辑并存储动画数据（UI 动画等）',
  },
] as const

/** 直观版：中文名 → id */
export function panelIdByCn(cn: string): PanelId | null {
  return PANELS.find((p) => p.cn === cn)?.id ?? null
}

/** 进阶版：根据「我想干什么」推荐面板 */
export function recommendPanel(intent: string): PanelId {
  const t = intent.toLowerCase()
  if (t.includes('日志') || t.includes('报错') || t.includes('console')) return 'console'
  if (t.includes('预览') || t.includes('运行') || t.includes('浏览器')) return 'preview'
  if (t.includes('动画')) return 'animation'
  if (t.includes('属性') || t.includes('组件') || t.includes('挂载')) return 'inspector'
  if (
    t.includes('资源') ||
    t.includes('图片') ||
    t.includes('png') ||
    t.includes('导入') ||
    t.includes('脚本文件')
  ) {
    return 'assets'
  }
  if (t.includes('节点') || t.includes('父子') || t.includes('层级')) return 'hierarchy'
  return 'scene'
}

export function runTests(): void {
  assert.equal(panelIdByCn('层级管理器'), 'hierarchy')
  assert.equal(panelIdByCn('属性检查器'), 'inspector')
  assert.equal(panelIdByCn('不存在'), null)

  assert.equal(recommendPanel('看报错日志'), 'console')
  assert.equal(recommendPanel('浏览器预览'), 'preview')
  assert.equal(recommendPanel('给节点挂脚本组件'), 'inspector')
  assert.equal(recommendPanel('导入一张 PNG'), 'assets')
  assert.equal(recommendPanel('调整节点父子'), 'hierarchy')
  assert.equal(recommendPanel('摆放精灵位置'), 'scene')

  assert.equal(PANELS.length, 7)
  console.log('✅ EditorPanelGlossary 所有测试用例通过！')
}

export function bootstrap(): void {
  console.log('\n************ 编辑器面板词汇 ************\n')
  for (const p of PANELS) {
    console.log(`- ${p.cn} (${p.id}): ${p.job}`)
  }
  runTests()
}

const isDirect =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href
if (isDirect) bootstrap()
