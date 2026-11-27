/**
 * [主题]: 关卡配置（数据与表现分离）
 * [难度]: Medium
 * [前置]: 状态机；UI 结算屏
 *
 * 专家习惯：关卡参数进配置表，组件只读配置驱动生成。
 * 后续 09 架构课会扩展为多表 + 校验。
 */
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'

export type LevelConfig = {
  id: string
  timeLimitSec: number
  targetScore: number
  enemyCount: number
  rewardHint: string
}

export const DEMO_LEVELS: readonly LevelConfig[] = [
  {
    id: 'L1',
    timeLimitSec: 30,
    targetScore: 10,
    enemyCount: 5,
    rewardHint: '通关可看激励视频翻倍',
  },
  {
    id: 'L2',
    timeLimitSec: 45,
    targetScore: 25,
    enemyCount: 12,
    rewardHint: '分享可复活一次',
  },
] as const

export class LevelTable {
  private readonly byId = new Map<string, LevelConfig>()

  constructor(levels: readonly LevelConfig[]) {
    for (const lv of levels) {
      if (this.byId.has(lv.id)) throw new Error(`关卡 id 重复: ${lv.id}`)
      if (lv.timeLimitSec <= 0 || lv.targetScore <= 0) {
        throw new Error(`关卡数值非法: ${lv.id}`)
      }
      this.byId.set(lv.id, lv)
    }
  }

  get(id: string): LevelConfig {
    const lv = this.byId.get(id)
    if (!lv) throw new Error(`关卡不存在: ${id}`)
    return lv
  }

  listIds(): string[] {
    return [...this.byId.keys()]
  }

  /** 胜负判定（纯数据） */
  judge(id: string, score: number, elapsedSec: number): 'win' | 'lose' {
    const lv = this.get(id)
    if (elapsedSec > lv.timeLimitSec) return 'lose'
    return score >= lv.targetScore ? 'win' : 'lose'
  }
}

export function runTests(): void {
  const table = new LevelTable(DEMO_LEVELS)
  assert.deepEqual(table.listIds(), ['L1', 'L2'])
  assert.equal(table.get('L1').enemyCount, 5)
  assert.equal(table.judge('L1', 10, 20), 'win')
  assert.equal(table.judge('L1', 9, 20), 'lose')
  assert.equal(table.judge('L1', 100, 31), 'lose')

  let dup = false
  try {
    new LevelTable([DEMO_LEVELS[0], DEMO_LEVELS[0]])
  } catch {
    dup = true
  }
  assert.equal(dup, true)

  console.log('✅ LevelConfig 所有测试用例通过！')
}

export function bootstrap(): void {
  console.log('\n************ 关卡配置表 ************\n')
  runTests()
}

const isDirect =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href
if (isDirect) bootstrap()
