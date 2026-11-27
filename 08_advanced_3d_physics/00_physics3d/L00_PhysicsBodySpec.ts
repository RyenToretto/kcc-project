/**
 * [主题]: 3D 物理元素规格（Collider + RigidBody）
 * [难度]: Medium
 * [前置]: 节点；08 文档
 *
 * https://docs.cocos.com/creator/3.8/manual/zh/physics/physics.html
 */
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'

export type ColliderKind = 'box' | 'sphere' | 'capsule'
export type BodyType = 'dynamic' | 'static' | 'kinematic'

export type PhysicsBodySpec = {
  collider: ColliderKind
  rigidBody: boolean
  bodyType: BodyType
}

export function describeBody(spec: PhysicsBodySpec): string {
  if (!spec.rigidBody) return `${spec.collider} 仅碰撞检测（无刚体）`
  return `${spec.collider} + ${spec.bodyType} 刚体`
}

export function isSimulated(spec: PhysicsBodySpec): boolean {
  return spec.rigidBody && spec.bodyType === 'dynamic'
}

export function runTests(): void {
  assert.equal(
    describeBody({ collider: 'box', rigidBody: true, bodyType: 'dynamic' }),
    'box + dynamic 刚体',
  )
  assert.equal(isSimulated({ collider: 'sphere', rigidBody: true, bodyType: 'static' }), false)
  assert.equal(isSimulated({ collider: 'sphere', rigidBody: true, bodyType: 'dynamic' }), true)
  console.log('✅ PhysicsBodySpec 所有测试用例通过！')
}

export function bootstrap(): void {
  console.log('\n************ 3D 物理规格 ************\n')
  runTests()
}

const isDirect =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href
if (isDirect) bootstrap()
