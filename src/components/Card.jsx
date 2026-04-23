import { useState, useEffect } from 'react'
import './Card.css'

/**
 * 単語の文字数に応じて縮小クラスを返す
 * - 4文字まで: 基本サイズ
 * - 5文字以上: 段階的に縮小してカード内1行に収める
 */
function getLenClass(word) {
  if (!word) return ''
  const len = [...word].length // 絵文字やサロゲートペア対策
  if (len <= 4) return ''
  if (len === 5) return 'len-5'
  if (len === 6) return 'len-6'
  if (len === 7) return 'len-7'
  return 'len-long'
}

// ①〜⑨（Unicode丸数字）
const CIRCLED_NUMBERS = ['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨']

/**
 * 絵カードコンポーネント
 * - クリックで表↔裏をトグル
 * - 表: 画像（ないときはプレースホルダ）
 * - 裏: 漢字＋ひらがな（BIZ UDPGothic）
 * - 2枚以上表示時はカード左上に①②... の番号ラベルを表示
 *
 * Props:
 *   word:    string                 … 裏面に表示する1行テキスト（レガシー互換）
 *   display: { main, reading? }     … 裏面2段表示（漢字＋ひらがな）。指定時は word より優先
 *   onFlip:  (nextFlipped, meta?) => void … 表→裏 / 裏→表 時のフック（反応時間計測用）
 */
export default function Card({ id, word, display, gridSize, number, showNumber, onFlip }) {
  const [flipped, setFlipped] = useState(false)
  const [imgOk, setImgOk] = useState(true)

  // カードが変わったら裏向き状態をリセット
  useEffect(() => {
    setFlipped(false)
    setImgOk(true)
  }, [id])

  const imgSrc = `/cards/${id}.png`
  const circled =
    number != null && number >= 1 && number <= 9
      ? CIRCLED_NUMBERS[number - 1]
      : String(number ?? '')

  const backMain = display?.main ?? word ?? ''
  const backReading = display?.reading ?? null
  const ariaText = backReading ? `${backMain} ${backReading}` : backMain

  const handleClick = () => {
    setFlipped((v) => {
      const next = !v
      if (onFlip) onFlip(next, { id })
      return next
    })
  }

  return (
    <div className={`card-cell size-${gridSize}`}>
      {showNumber && (
        <div className="card-number" aria-hidden="true">
          {circled}
        </div>
      )}
      <button
        type="button"
        className={`card size-${gridSize} ${flipped ? 'is-flipped' : ''}`}
        onClick={handleClick}
        aria-pressed={flipped}
        aria-label={
          showNumber
            ? `${circled} ${flipped ? `うら: ${ariaText}` : 'おもて: 絵カード'}`
            : flipped
              ? `うら: ${ariaText}`
              : 'おもて: 絵カード'
        }
      >
        <div className="card-inner">
          <div className="card-face card-front">
            {imgOk ? (
              <img
                src={imgSrc}
                alt=""
                onError={() => setImgOk(false)}
                draggable={false}
              />
            ) : (
              <div className="card-placeholder">
                <span className="placeholder-icon" aria-hidden="true">🖼</span>
                <span className="placeholder-label">{id}.png</span>
              </div>
            )}
          </div>
          <div className="card-face card-back">
            <div className="card-word-stack">
              <span className={`card-word ${getLenClass(backMain)}`}>{backMain}</span>
              {backReading && (
                <span className={`card-reading ${getLenClass(backReading)}`}>{backReading}</span>
              )}
            </div>
          </div>
        </div>
      </button>
    </div>
  )
}
