/**
 * [主题]: 学习路径守卫——确认你按「编辑器 → 组件 → 玩法 → 发布 → 商业化」顺序推进
 * [难度]: Easy
 * [前置]: 无
 *
 * 本课不替代 Cocos 编辑器操作；编辑器步骤见同目录 CHECKLIST 与官方文档：
 * https://docs.cocos.com/creator/3.8/manual/zh/getting-started/
 * https://www.cocos.com/creator-download
 */
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'

export const STAGE_ORDER = [
  '00_editor_basics',
  '01_ts_components',
  '02_scene_ui_2d',
  '03_gameplay_systems',
  '04_douyin_publish',
  '05_ads_share_growth',
  '06_assets_perf',
  '07_backend_rank',
  '08_advanced_3d_physics',
  '09_architecture_expert',
  '10_capstone_minigame',
] as const

export function nextStage(current: string): string | null {
  const index = STAGE_ORDER.indexOf(current as (typeof STAGE_ORDER)[number])
  if (index < 0) return STAGE_ORDER[0]
  if (index >= STAGE_ORDER.length - 1) return null
  return STAGE_ORDER[index + 1]
}

export function runTests(): void {
  assert.equal(STAGE_ORDER[0], '00_editor_basics')
  assert.equal(nextStage('00_editor_basics'), '01_ts_components')
  assert.equal(nextStage('10_capstone_minigame'), null)
  assert.equal(nextStage('unknown'), '00_editor_basics')
  console.log('✅ LearningPathGuard 所有测试用例通过！')
}

export function bootstrap(): void {
  console.log('\n************ 学习路径守卫 ************\n')
  console.log('下一阶段示例:', nextStage('03_gameplay_systems'))
  runTests()
}

const isDirect =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href
if (isDirect) bootstrap()
