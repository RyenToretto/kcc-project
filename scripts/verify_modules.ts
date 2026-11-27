/**
 * 递归查找 L*.ts 学习课，执行 runTests()（没有则 bootstrap()）。
 * 用法: npx tsx scripts/verify_modules.ts [目录...]
 * 默认验证全部阶段目录下的课。
 */
import { readdirSync, statSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

type Lesson = {
  runTests?: () => void | Promise<void>
  bootstrap?: () => void | Promise<void>
}

function collect(dir: string): string[] {
  const out: string[] = []
  for (const name of readdirSync(dir).sort()) {
    if (name.startsWith('.') || name === 'node_modules') continue
    const full = join(dir, name)
    const info = statSync(full)
    if (info.isDirectory()) out.push(...collect(full))
    else if (/^L\d{2}_.+\.ts$/.test(name)) out.push(full)
  }
  return out
}

async function runFile(file: string): Promise<boolean> {
  const mod = (await import(pathToFileURL(file).href)) as Lesson
  if (typeof mod.runTests === 'function') {
    await mod.runTests()
    return true
  }
  if (typeof mod.bootstrap === 'function') {
    await mod.bootstrap()
    return true
  }
  console.error(`❌ 缺少 runTests/bootstrap: ${file}`)
  return false
}

async function main(): Promise<void> {
  const root = resolve(process.cwd())
  const targets = process.argv.slice(2)
  const dirs =
    targets.length > 0
      ? targets.map((t) => resolve(root, t))
      : readdirSync(root)
          .filter((n) => /^\d{2}_/.test(n))
          .map((n) => join(root, n))

  let total = 0
  let passed = 0
  for (const dir of dirs) {
    console.log(`\n===== 验证: ${dir} =====`)
    const files = collect(dir)
    if (files.length === 0) {
      console.log('(暂无 L*.ts 课文件)')
      continue
    }
    for (const file of files) {
      total += 1
      try {
        if (await runFile(file)) passed += 1
        else process.exitCode = 1
      } catch (err) {
        process.exitCode = 1
        console.error(`❌ ${file}`)
        console.error(err)
      }
    }
  }
  console.log(`\n全部汇总: 通过 ${passed} / ${total}`)
  if (total === 0) process.exitCode = 1
}

await main()
