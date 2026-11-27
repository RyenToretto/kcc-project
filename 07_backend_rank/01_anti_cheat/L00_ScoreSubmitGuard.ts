/**
 * [主题]: 分数提交守卫（客户端预检；服务端必须再验）
 * [难度]: Medium
 * [前置]: 关卡配置；本地存档
 *
 * 专家原则：客户端校验只防误操作/弱作弊；权威在服务端（kgo/kjv/kpy）。
 */
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'

export type SubmitInput = {
  score: number
  durationSec: number
  maxReasonableScore: number
  minDurationSec: number
  maxDurationSec: number
}

export function validateSubmit(input: SubmitInput): { ok: boolean; reason: string } {
  if (!Number.isFinite(input.score) || input.score < 0) {
    return { ok: false, reason: '分数非法' }
  }
  if (input.score > input.maxReasonableScore) {
    return { ok: false, reason: '超过关卡理论上限' }
  }
  if (input.durationSec < input.minDurationSec) {
    return { ok: false, reason: '通关过快，疑似刷分' }
  }
  if (input.durationSec > input.maxDurationSec) {
    return { ok: false, reason: '时长异常' }
  }
  return { ok: true, reason: '客户端预检通过，待服务端复核' }
}

export function runTests(): void {
  assert.equal(
    validateSubmit({
      score: 10,
      durationSec: 20,
      maxReasonableScore: 30,
      minDurationSec: 5,
      maxDurationSec: 120,
    }).ok,
    true,
  )
  assert.equal(
    validateSubmit({
      score: 9999,
      durationSec: 20,
      maxReasonableScore: 30,
      minDurationSec: 5,
      maxDurationSec: 120,
    }).ok,
    false,
  )
  assert.equal(
    validateSubmit({
      score: 10,
      durationSec: 1,
      maxReasonableScore: 30,
      minDurationSec: 5,
      maxDurationSec: 120,
    }).reason.includes('过快'),
    true,
  )
  console.log('✅ ScoreSubmitGuard 所有测试用例通过！')
}

export function bootstrap(): void {
  console.log('\n************ 分数提交守卫 ************\n')
  runTests()
}

const isDirect =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href
if (isDirect) bootstrap()
