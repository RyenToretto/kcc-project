# kcc-project 课模板

## L*.ts

```ts
/**
 * [主题]: ...
 * [难度]: Easy|Medium|Hard
 * [前置]: ...
 */
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'

export function demoNaive() {}
export function demoBetter() {}

export function runTests(): void {
  assert.equal(1, 1)
  console.log('✅ ... 通过！')
}

export function bootstrap(): void {
  console.log('\n************ 标题 ************\n')
  runTests()
}

const isDirect =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href
if (isDirect) bootstrap()
```

## CHECKLIST_*.md

逐步：打开 Dashboard → 新建工程 → … → 构建抖音小游戏 → 开发者工具打开。每步附明文官方 URL。
