/**
 * [主题]: 甜面将 · 皮肤目录模型（分类 / 三级结构 / 仅小山可创）
 * [难度]: Medium
 * [前置]: 产品 PHASE1
 *
 * 产品：甜面将 SweetMianJiang
 * 特殊创作者：小小山将将
 */
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'

export const PRODUCT = {
  zh: '甜面将',
  en: 'SweetMianJiang',
  code: 'smj',
} as const

/** 第一阶段唯一可创作的账号展示名 */
export const CREATOR_ONLY = '小小山将将' as const

export const CATEGORIES = [
  'icon',
  'frame',
  'background',
  'ui_panel',
  'character_part',
  'clothing',
  'emoji',
  'perler',
  'pattern',
  'fx_stamp',
] as const

export type CategoryId = (typeof CATEGORIES)[number]

export type SkinAsset = {
  id: string
  name: string
  category: CategoryId
  slot: string
  packId: string
  projectId: string
  author: string
}

export type SkinPack = {
  id: string
  name: string
  projectId: string
  assetIds: string[]
}

export type SkinProject = {
  id: string
  name: string
  author: string
  packIds: string[]
}

export type DownloadGrain = 'asset' | 'pack' | 'project'

export function canCreate(authorName: string): boolean {
  return authorName === CREATOR_ONLY
}

export function assertCreatable(authorName: string): void {
  if (!canCreate(authorName)) {
    throw new Error(`第一阶段仅 ${CREATOR_ONLY} 可创造皮肤`)
  }
}

export function isCategory(id: string): id is CategoryId {
  return (CATEGORIES as readonly string[]).includes(id)
}

/** 用户选择下载粒度后，解析出实际要拉取的 assetId 列表 */
export function resolveDownload(
  grain: DownloadGrain,
  targetId: string,
  projects: SkinProject[],
  packs: SkinPack[],
  assets: SkinAsset[],
): string[] {
  if (grain === 'asset') {
    const a = assets.find((x) => x.id === targetId)
    return a ? [a.id] : []
  }
  if (grain === 'pack') {
    const p = packs.find((x) => x.id === targetId)
    return p ? [...p.assetIds] : []
  }
  const proj = projects.find((x) => x.id === targetId)
  if (!proj) return []
  const ids: string[] = []
  for (const packId of proj.packIds) {
    const p = packs.find((x) => x.id === packId)
    if (p) ids.push(...p.assetIds)
  }
  return ids
}

export function runTests(): void {
  assert.equal(PRODUCT.en, 'SweetMianJiang')
  assert.equal(canCreate(CREATOR_ONLY), true)
  assert.equal(canCreate('路人甲'), false)
  let denied = false
  try {
    assertCreatable('路人甲')
  } catch {
    denied = true
  }
  assert.equal(denied, true)
  assert.equal(isCategory('frame'), true)
  assert.equal(isCategory('unknown'), false)

  const assets: SkinAsset[] = [
    {
      id: 'a1',
      name: 'home',
      category: 'icon',
      slot: 'ico_home',
      packId: 'pack_ico',
      projectId: 'smj_app_shell',
      author: CREATOR_ONLY,
    },
    {
      id: 'a2',
      name: 'gold_frame',
      category: 'frame',
      slot: 'frame_avatar',
      packId: 'pack_frame',
      projectId: 'smj_app_shell',
      author: CREATOR_ONLY,
    },
  ]
  const packs: SkinPack[] = [
    { id: 'pack_ico', name: '常用ICO', projectId: 'smj_app_shell', assetIds: ['a1'] },
    { id: 'pack_frame', name: '边框套', projectId: 'smj_app_shell', assetIds: ['a2'] },
  ]
  const projects: SkinProject[] = [
    {
      id: 'smj_app_shell',
      name: '甜面将官方壳',
      author: CREATOR_ONLY,
      packIds: ['pack_ico', 'pack_frame'],
    },
  ]

  assert.deepEqual(resolveDownload('asset', 'a2', projects, packs, assets), ['a2'])
  assert.deepEqual(resolveDownload('pack', 'pack_ico', projects, packs, assets), ['a1'])
  assert.deepEqual(resolveDownload('project', 'smj_app_shell', projects, packs, assets), [
    'a1',
    'a2',
  ])

  console.log('✅ SkinCatalog 所有测试用例通过！')
}

export function bootstrap(): void {
  console.log(`\n************ ${PRODUCT.zh} / ${PRODUCT.en} 皮肤目录 ************\n`)
  runTests()
}

const isDirect =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href
if (isDirect) bootstrap()
