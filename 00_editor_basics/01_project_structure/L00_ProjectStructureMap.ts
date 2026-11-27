/**
 * [主题]: Cocos Creator 工程目录职责图（离线模型）
 * [难度]: Easy
 * [前置]: 00_workflow；建议一边打开本机工程对照
 *
 * 官方真源：
 * https://docs.cocos.com/creator/3.8/manual/zh/getting-started/project-structure/
 *
 * 对比：Web 前端的 src/dist —— 这里 assets≈可编辑源，build≈某平台发布产物。
 * 用途：搞不清该提交什么进 git、主包为何膨胀时，先回到本图。
 */
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'

/** 官方项目结构中的核心条目 */
export type ProjectEntry = {
  name: string
  role: string
  /** 是否通常应纳入版本控制 */
  vcs: 'commit' | 'ignore' | 'generated'
}

export const PROJECT_STRUCTURE: readonly ProjectEntry[] = [
  {
    name: 'assets',
    role: '本地资源、脚本、第三方库；仅此目录出现在资源管理器',
    vcs: 'commit',
  },
  {
    name: 'build',
    role: '构建发布后生成的各平台产物（如 bytedance-mini-game）',
    vcs: 'ignore',
  },
  {
    name: 'library',
    role: 'assets 导入后的中间库；损坏可删后重开项目重建',
    vcs: 'ignore',
  },
  {
    name: 'local',
    role: '本机面板布局、窗口位置等本地配置',
    vcs: 'ignore',
  },
  {
    name: 'profiles',
    role: '编辑器/构建等配置信息',
    vcs: 'commit',
  },
  {
    name: 'settings',
    role: '项目级设置（项目设置面板）；需多人同步则提交',
    vcs: 'commit',
  },
  {
    name: 'temp',
    role: '临时缓存；可关编辑器后删除',
    vcs: 'ignore',
  },
  {
    name: 'package.json',
    role: '与 assets 一起作为合法 Creator 项目标志',
    vcs: 'commit',
  },
  {
    name: 'extensions',
    role: '项目自定义扩展插件（可选手动创建）',
    vcs: 'commit',
  },
] as const

/** 直观版：按名字查职责 */
export function describeEntry(name: string): string | null {
  const hit = PROJECT_STRUCTURE.find((e) => e.name === name)
  return hit ? hit.role : null
}

/** 进阶版：应提交版本控制的路径集合 */
export function vcsCommitNames(): string[] {
  return PROJECT_STRUCTURE.filter((e) => e.vcs === 'commit').map((e) => e.name)
}

/** 合法性：至少要有 assets + package.json 才能当 Creator 项目打开 */
export function isValidCreatorProject(names: readonly string[]): boolean {
  return names.includes('assets') && names.includes('package.json')
}

export function runTests(): void {
  assert.equal(
    describeEntry('assets')?.includes('资源'),
    true,
    'assets 职责应对上官方说明',
  )
  assert.equal(describeEntry('no-such'), null)
  assert.equal(isValidCreatorProject(['assets', 'package.json']), true)
  assert.equal(isValidCreatorProject(['assets']), false)

  const commit = vcsCommitNames()
  assert.ok(commit.includes('assets'))
  assert.ok(commit.includes('settings'))
  assert.ok(commit.includes('package.json'))
  assert.ok(!commit.includes('library'))
  assert.ok(!commit.includes('build'))
  assert.ok(!commit.includes('temp'))

  // .meta 与资源成对：概念断言（文件本身在 Creator 工程内）
  assert.equal(
    PROJECT_STRUCTURE.find((e) => e.name === 'assets')?.vcs,
    'commit',
  )

  console.log('✅ ProjectStructureMap 所有测试用例通过！')
}

export function bootstrap(): void {
  console.log('\n************ 工程目录职责图 ************\n')
  for (const e of PROJECT_STRUCTURE) {
    console.log(`- ${e.name} [${e.vcs}]: ${e.role}`)
  }
  runTests()
}

const isDirect =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href
if (isDirect) bootstrap()
