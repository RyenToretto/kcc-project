/**
 * [主题]: 抖音小游戏包体预算纪律
 * [难度]: Easy
 * [前置]: 了解 build 产物目录
 *
 * Creator 发布页：
 * https://docs.cocos.com/creator/3.8/manual/zh/editor/publish/publish-bytedance-mini-game.html
 * 分包：
 * https://docs.cocos.com/creator/3.8/manual/zh/editor/publish/subpackage.html
 *
 * 限额（文档当前表述，单位 MB；上线前再核对平台最新值）：
 * - 整体包 ≤ 20
 * - 主包 ≤ 4
 * - 单个分包 ≤ 20
 */
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'

export const DOUYIN_BUDGET = {
  wholeMb: 20,
  mainMb: 4,
  subpackageMb: 20,
} as const

export type PackagePlan = {
  mainMb: number
  subpackagesMb: number[]
  remoteMb: number
}

export type BudgetReport = {
  ok: boolean
  reasons: string[]
  /** 计入「整包」的本地体积（主包+分包，不含已上传远程） */
  localTotalMb: number
}

export function checkBudget(plan: PackagePlan): BudgetReport {
  const reasons: string[] = []
  const localTotalMb =
    plan.mainMb + plan.subpackagesMb.reduce((s, n) => s + n, 0)

  if (plan.mainMb > DOUYIN_BUDGET.mainMb) {
    reasons.push(`主包 ${plan.mainMb}MB > ${DOUYIN_BUDGET.mainMb}MB`)
  }
  for (const [i, n] of plan.subpackagesMb.entries()) {
    if (n > DOUYIN_BUDGET.subpackageMb) {
      reasons.push(`分包#${i} ${n}MB > ${DOUYIN_BUDGET.subpackageMb}MB`)
    }
  }
  if (localTotalMb > DOUYIN_BUDGET.wholeMb) {
    reasons.push(`整包本地 ${localTotalMb}MB > ${DOUYIN_BUDGET.wholeMb}MB`)
  }
  return { ok: reasons.length === 0, reasons, localTotalMb }
}

/** 建议：超主包时优先 remote，再拆 subpackage */
export function suggestFix(plan: PackagePlan): string {
  const r = checkBudget(plan)
  if (r.ok) return '包体合规'
  if (plan.mainMb > DOUYIN_BUDGET.mainMb) {
    return '主包超限：把低优先级资源放到远程服务器地址，或拆 Asset Bundle 小游戏分包'
  }
  return '整包或分包超限：继续拆包 / 压图 / 砍未用资源'
}

export function runTests(): void {
  const ok = checkBudget({ mainMb: 3.5, subpackagesMb: [8, 6], remoteMb: 40 })
  assert.equal(ok.ok, true)
  assert.equal(ok.localTotalMb, 17.5)

  const badMain = checkBudget({ mainMb: 5, subpackagesMb: [], remoteMb: 0 })
  assert.equal(badMain.ok, false)
  assert.ok(suggestFix({ mainMb: 5, subpackagesMb: [], remoteMb: 0 }).includes('主包'))

  const badWhole = checkBudget({ mainMb: 4, subpackagesMb: [10, 10], remoteMb: 0 })
  assert.equal(badWhole.ok, false)

  console.log('✅ PackageBudget 所有测试用例通过！')
}

export function bootstrap(): void {
  console.log('\n************ 包体预算 ************\n')
  console.log(DOUYIN_BUDGET)
  runTests()
}

const isDirect =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href
if (isDirect) bootstrap()
