import Card from './Card.jsx'
import { getDisplayTexts } from '../data/vocabulary/index.js'
import './CardGrid.css'

/**
 * カードグリッド
 * gridSize に応じて列数を変える
 *   1: 1列
 *   2: 2列
 *   4: 2列 × 2行
 *   6: 3列 × 2行
 *   9: 3列 × 3行
 *
 * cards の要素は以下のいずれかに対応:
 *  - レガシー: { id, word }                    … word は1行文字列
 *  - 新方式  : VocabularyItem 相当             … surfaceKanji / surfaceHiragana / surfaceKatakana を持つ
 */
export default function CardGrid({ cards, gridSize, onFlip }) {
  const showNumber = gridSize >= 2
  return (
    <div className={`card-grid cols-${gridSize}`}>
      {cards.map((card, i) => {
        // 新方式（VocabularyItem）なら display を組み立てる
        const display =
          card.surfaceKanji || card.surfaceHiragana || card.surfaceKatakana
            ? getDisplayTexts(card)
            : null
        return (
          <Card
            key={card.id}
            id={card.id}
            word={card.word}
            display={display}
            gridSize={gridSize}
            number={i + 1}
            showNumber={showNumber}
            onFlip={onFlip ? (flipped, meta) => onFlip({ ...meta, index: i, flipped, card }) : undefined}
          />
        )
      })}
    </div>
  )
}
