#!/usr/bin/env node
/**
 * 絵カード画像の一括生成スクリプト（Google Imagen 3）
 *
 * 使い方:
 *   npm run gen:images              # 全語彙。既存はスキップ
 *   npm run gen:images -- --limit=3 # 先頭3件だけ（動作確認）
 *   npm run gen:images -- --only=apple,cat
 *   npm run gen:images -- --force   # 既存を上書き
 *   npm run gen:images -- --dry     # API叩かず、プロンプトだけ表示
 *
 * 認証:
 *   .env に GEMINI_API_KEY を設定（コミット禁止）
 */
import { GoogleGenAI } from '@google/genai'
import YAML from 'yaml'
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { ALL_VOCABULARY, getDisplayTexts } from '../src/data/vocabulary/index.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const OUT_DIR = path.resolve(__dirname, '../public/cards')
const PROMPTS_YAML = path.resolve(__dirname, '../prompts.yaml')
const MODEL = process.env.IMAGE_MODEL || 'gemini-2.5-flash-image-preview'
const API_KEY = process.env.GEMINI_API_KEY

if (!API_KEY) {
  console.error('❌ GEMINI_API_KEY が未設定です。.env に追記してください。')
  console.error('   参考: .env.example')
  process.exit(1)
}

// ── 引数パース ───────────────────────────────
const args = process.argv.slice(2)
const has = (name) => args.includes(name)
const getVal = (prefix) => {
  const a = args.find((x) => x.startsWith(prefix))
  return a ? a.slice(prefix.length) : null
}
const LIMIT = getVal('--limit=') ? parseInt(getVal('--limit='), 10) : null
const ONLY = getVal('--only=') ? getVal('--only=').split(',').map((s) => s.trim()) : null
const FORCE = has('--force')
const DRY = has('--dry')
const LIST_MODELS = has('--list-models')

// ── プロンプト組み立て ───────────────────────
async function loadPromptsYaml() {
  try {
    const raw = await fs.readFile(PROMPTS_YAML, 'utf8')
    return YAML.parse(raw) ?? {}
  } catch (e) {
    if (e.code === 'ENOENT') return null
    throw e
  }
}

/**
 * items[id] は以下の2形式に対応:
 *   - string: "subject description"  → prefix + subject + suffix で組み立て
 *   - object: { prompt: "...", negative: "..." } → promptをそのまま使用
 * 戻り値: { prompt, negative } | null
 */
function buildPromptFromYaml(item, yamlDoc) {
  const entry = yamlDoc?.items?.[item.id]
  if (!entry) return null

  // オブジェクト形式 { prompt, negative }
  if (typeof entry === 'object' && entry.prompt) {
    return {
      prompt: String(entry.prompt).trim(),
      negative: entry.negative ? String(entry.negative).trim() : null,
    }
  }

  // 文字列形式（後方互換）
  const subject = String(entry).trim()
  if (!subject) return null
  const prefix = yamlDoc?.defaults?.style_prefix ?? 'A clear flat illustration of'
  const suffix = yamlDoc?.defaults?.style_suffix ?? 'Single object centered on a pure white background. No text, no letters.'
  return { prompt: `${prefix} ${subject}. ${suffix}`, negative: null }
}

function buildPromptGeneric(item) {
  const d = getDisplayTexts(item)
  const word = d.main
  const scenes = item.sceneTags?.length ? ` in a Japanese ${item.sceneTags.join(' / ')} context` : ''
  return {
    prompt:
      `A simple flat children's-book illustration of 「${word}」${scenes}. ` +
      `Single object centered on a pure white background. ` +
      `Clean thick black outline, soft flat pastel colors, minimalist design. ` +
      `No text, no letters, no Japanese characters, no watermark, no shadow, no border. ` +
      `Picture card for Japanese speech therapy with aphasia patients.`,
    negative: null,
  }
}

function buildPrompt(item, yamlDoc) {
  return buildPromptFromYaml(item, yamlDoc) ?? buildPromptGeneric(item)
}

// ── ユーティリティ ───────────────────────────
async function exists(p) {
  try { await fs.access(p); return true } catch { return false }
}

function pickTargets() {
  let list = ALL_VOCABULARY
  if (ONLY) list = list.filter((v) => ONLY.includes(v.id))
  if (LIMIT) list = list.slice(0, LIMIT)
  return list
}

// ── 生成1件 ──────────────────────────────────
const ai = new GoogleGenAI({ apiKey: API_KEY })

async function generateOne(item, yamlDoc) {
  const outPath = path.join(OUT_DIR, `${item.id}.png`)
  if (!FORCE && await exists(outPath)) {
    return { id: item.id, status: 'skip' }
  }
  const { prompt, negative } = buildPrompt(item, yamlDoc)
  if (DRY) {
    console.log(`[dry] ${item.id}`)
    console.log(`      prompt: ${prompt}`)
    if (negative) console.log(`      negative: ${negative}`)
    return { id: item.id, status: 'dry' }
  }
  try {
    // Imagen系 vs Gemini系 でAPIが違うので分岐
    if (MODEL.startsWith('imagen')) {
      const imgConfig = { numberOfImages: 1, aspectRatio: '1:1' }
      if (negative) imgConfig.negativePrompt = negative
      const res = await ai.models.generateImages({
        model: MODEL,
        prompt,
        config: imgConfig,
      })
      const b64 = res.generatedImages?.[0]?.image?.imageBytes
      if (!b64) throw new Error('画像が返ってきませんでした')
      await fs.writeFile(outPath, Buffer.from(b64, 'base64'))
    } else {
      // Gemini native image generation
      // negativeはプロンプトに埋め込む（Gemini APIはnegativePrompt非対応）
      const fullPrompt = negative
        ? `${prompt}\n\n【描かないでください】${negative}`
        : prompt
      const res = await ai.models.generateContent({
        model: MODEL,
        contents: fullPrompt,
        config: { responseModalities: ['IMAGE', 'TEXT'] },
      })
      const parts = res.candidates?.[0]?.content?.parts ?? []
      const imgPart = parts.find((p) => p.inlineData?.data)
      if (!imgPart) throw new Error('画像パートが返ってきませんでした')
      await fs.writeFile(outPath, Buffer.from(imgPart.inlineData.data, 'base64'))
    }
    return { id: item.id, status: 'done' }
  } catch (e) {
    return { id: item.id, status: 'fail', error: e.message }
  }
}

// ── 利用可能モデル一覧 ───────────────────────
async function listModels() {
  console.log('利用可能な画像系モデル一覧を取得中...\n')
  try {
    const pager = await ai.models.list()
    const all = []
    for await (const m of pager) all.push(m)
    const imageLike = all.filter((m) => {
      const name = (m.name ?? '').toLowerCase()
      const methods = (m.supportedActions ?? m.supportedGenerationMethods ?? []).join(',')
      return name.includes('image') || name.includes('imagen') || methods.includes('generateImages')
    })
    console.log(`画像関連モデル: ${imageLike.length} 件`)
    console.log('─'.repeat(50))
    for (const m of imageLike) {
      console.log(`• ${m.name}`)
      if (m.displayName) console.log(`  名称: ${m.displayName}`)
      if (m.description) console.log(`  説明: ${m.description.slice(0, 80)}`)
    }
    console.log('\n全モデル（念のため全部）:')
    console.log('─'.repeat(50))
    for (const m of all) console.log(`• ${m.name}`)
  } catch (e) {
    console.error('モデル一覧取得失敗:', e.message)
    process.exit(1)
  }
}

// ── メイン ────────────────────────────────────
async function main() {
  if (LIST_MODELS) {
    await listModels()
    return
  }
  await fs.mkdir(OUT_DIR, { recursive: true })
  const yamlDoc = await loadPromptsYaml()
  const targets = pickTargets()
  const yamlCount = yamlDoc?.items ? Object.keys(yamlDoc.items).length : 0
  console.log(`対象: ${targets.length} 件 / model=${MODEL}${DRY ? ' (DRY)' : ''}`)
  console.log(`prompts.yaml: ${yamlDoc ? `${yamlCount} 件の個別プロンプト定義あり` : '未作成（汎用プロンプトで生成）'}`)
  console.log('─'.repeat(50))

  const results = []
  for (const [i, item] of targets.entries()) {
    const idx = `[${i + 1}/${targets.length}]`
    process.stdout.write(`${idx} ${item.id} ... `)
    const r = await generateOne(item, yamlDoc)
    results.push(r)
    if (r.status === 'done') console.log('✓')
    else if (r.status === 'skip') console.log('skip')
    else if (r.status === 'dry') {} // already logged
    else console.log(`✗ ${r.error}`)
    // レート制限クッション
    if (!DRY) await new Promise((r) => setTimeout(r, 500))
  }

  console.log('─'.repeat(50))
  const done = results.filter((r) => r.status === 'done').length
  const skip = results.filter((r) => r.status === 'skip').length
  const fail = results.filter((r) => r.status === 'fail').length
  console.log(`完了: done=${done} skip=${skip} fail=${fail}`)
  if (fail > 0) {
    console.log('\n失敗一覧:')
    results.filter((r) => r.status === 'fail').forEach((r) => {
      console.log(`  - ${r.id}: ${r.error}`)
    })
    process.exit(1)
  }
}

main().catch((e) => {
  console.error('Fatal:', e)
  process.exit(1)
})
