/**
 * 画像生成プロバイダ抽象インターフェース
 *
 * 目的
 *  - 将来 Google Nano Banana / OpenAI DALL·E / Stability AI 等を差し替え可能にする
 *  - 実装は currentProvider を差し替えるだけで切り替わる
 *
 * 使用例（将来）
 *   import { getImageProvider } from '@/lib/providers/imageGen'
 *   const url = await getImageProvider().generate({ prompt: 'シンプルな家の絵、白背景' })
 */

/** @typedef {{ prompt: string, size?: string, style?: string }} ImageGenRequest */
/** @typedef {{ url: string, meta?: object }} ImageGenResponse */

/** @interface ImageGenerationProvider */
export class ImageGenerationProvider {
  // eslint-disable-next-line no-unused-vars
  async generate(req) {
    throw new Error('Not implemented: override generate()')
  }
}

/** 開発用ダミー実装（プロンプトに基づく placeholder URL を返す） */
class PlaceholderImageProvider extends ImageGenerationProvider {
  async generate({ prompt }) {
    return {
      url: `https://placehold.co/512x512?text=${encodeURIComponent(prompt)}`,
      meta: { provider: 'placeholder' },
    }
  }
}

let currentProvider = new PlaceholderImageProvider()

export function setImageProvider(provider) {
  currentProvider = provider
}
export function getImageProvider() {
  return currentProvider
}
