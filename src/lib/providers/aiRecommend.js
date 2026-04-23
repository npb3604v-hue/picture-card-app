/**
 * AI 推薦プロバイダ抽象インターフェース
 *
 * 目的
 *  - 患者プロフィール + 自由記述から語彙候補を抽出する AI 推薦を後から差し込む
 *  - MVP ではタグ一致による単純合成に fallback する
 */

import { ALL_VOCABULARY } from '../../data/vocabulary/index.js'

/** @typedef {{ patient: object, freeText?: string, limit?: number }} RecommendRequest */
/** @typedef {{ vocabularyIds: string[], reason: string, meta?: object }} RecommendResponse */

/** @interface AIRecommendationProvider */
export class AIRecommendationProvider {
  // eslint-disable-next-line no-unused-vars
  async recommend(req) {
    throw new Error('Not implemented: override recommend()')
  }
}

/** MVP fallback: 職業タグで候補を並べ替え、limit 件返す */
class LocalHeuristicProvider extends AIRecommendationProvider {
  async recommend({ patient, limit = 20 }) {
    const scored = ALL_VOCABULARY
      .map((v) => {
        let score = 0
        if (v.occupationTags?.includes(patient?.occupation)) score += 3
        if (v.categoryType === 'daily') score += 1
        return { v, score }
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)

    return {
      vocabularyIds: scored.map((s) => s.v.id),
      reason: 'ローカルヒューリスティック（職業タグ一致 + 日常語彙）',
      meta: { provider: 'local-heuristic' },
    }
  }
}

let currentProvider = new LocalHeuristicProvider()

export function setAIRecommendationProvider(provider) {
  currentProvider = provider
}
export function getAIRecommendationProvider() {
  return currentProvider
}
