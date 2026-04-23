/**
 * カードセット合成ロジック
 *
 * MVP方針
 *  - 患者プロフィールのタグ（職業・年代・シーン）から語彙を絞り込み
 *  - 日常生活語彙＋職業語彙を重ねがけできる（= 複数カテゴリの合成が必須）
 *  - 将来の AI 推薦 / 自由記述解析は `providers/aiRecommend` 経由で差し込む
 */

import { ALL_VOCABULARY } from '../data/vocabulary/index.js'

/**
 * カテゴリ選択 + 患者プロフィールからカード群を合成する
 *
 * @param {object} opts
 * @param {('daily'|'teacher'|'manager')[]} opts.categories - 使うカテゴリ
 * @param {object} [opts.patient] - 患者プロフィール（オプション）
 * @param {string[]} [opts.sceneTags] - シーン絞込（未指定なら全シーン）
 * @param {number[]} [opts.difficulties] - 難易度フィルタ（例: [1, 2]）
 * @param {number} [opts.limit] - 最大件数（未指定なら全件）
 * @returns {Array} 語彙アイテム配列
 */
export function buildCardSet({ categories, patient, sceneTags, difficulties, limit } = {}) {
  let pool = ALL_VOCABULARY

  if (categories && categories.length > 0) {
    pool = pool.filter((v) => categories.includes(v.categoryType))
  }

  if (sceneTags && sceneTags.length > 0) {
    pool = pool.filter((v) => v.sceneTags.some((t) => sceneTags.includes(t)))
  }

  if (difficulties && difficulties.length > 0) {
    pool = pool.filter((v) => difficulties.includes(v.difficulty))
  }

  // 患者タグによる重みづけは MVP では未対応。構造だけ残す。
  // 将来: patient.occupation === 'teacher' のときは teacher カテゴリの順序を上げる等
  if (patient) {
    // 例: occupation タグ一致語を前に寄せる
    pool = [...pool].sort((a, b) => {
      const aMatch = a.occupationTags?.includes(patient.occupation) ? 1 : 0
      const bMatch = b.occupationTags?.includes(patient.occupation) ? 1 : 0
      return bMatch - aMatch
    })
  }

  if (limit && limit > 0) pool = pool.slice(0, limit)
  return pool
}

/** 配列をシャッフルして n 件取得 */
export function pickRandom(pool, n) {
  const arr = [...pool]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr.slice(0, Math.min(n, arr.length))
}
