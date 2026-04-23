import { useMemo, useState, useCallback, useEffect } from 'react'
import Controls from '../components/Controls.jsx'
import CardGrid from '../components/CardGrid.jsx'
import { ALL_VOCABULARY } from '../data/vocabulary/index.js'

const CATEGORY_GROUPS = [
  { id: 'daily',   label: '日常' },
  { id: 'teacher', label: '教師' },
  { id: 'manager', label: '管理職・事務' },
]

function pickRandom(pool, n) {
  const arr = [...pool]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr.slice(0, n)
}

export default function PracticePage() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [gridSize, setGridSize] = useState(4)
  const [seed, setSeed] = useState(0)

  const pool = useMemo(() => {
    if (selectedCategory === 'all') return ALL_VOCABULARY
    return ALL_VOCABULARY.filter((w) => w.categoryType === selectedCategory)
  }, [selectedCategory])

  const currentCards = useMemo(() => {
    const take = Math.min(gridSize, pool.length)
    return pickRandom(pool, take)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seed, pool, gridSize])

  const handleNext = useCallback(() => setSeed((s) => s + 1), [])
  const handleShuffle = useCallback(() => setSeed((s) => s + 1), [])

  useEffect(() => {
    setSeed((s) => s + 1)
  }, [selectedCategory, gridSize])

  return (
    <div style={{ maxWidth: 1080, margin: '0 auto', padding: '16px 20px 40px' }}>
      <div style={{ marginBottom: 16 }}>
        <h1 style={{ margin: 0, fontSize: 20 }}>フリー練習</h1>
        <p style={{ margin: '4px 0 0', color: 'var(--muted)', fontSize: 13 }}>
          患者紐づけなしの練習用。記録は残りません。
        </p>
      </div>

      <Controls
        filterLabel="カテゴリ"
        ageGroups={CATEGORY_GROUPS}
        selectedAge={selectedCategory}
        onChangeAge={setSelectedCategory}
        gridSize={gridSize}
        onChangeGridSize={setGridSize}
        onNext={handleNext}
        onShuffle={handleShuffle}
        totalPool={pool.length}
      />

      <main style={{ marginTop: 16 }}>
        {currentCards.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 40, color: 'var(--muted)' }}>
            この語彙カテゴリは登録されていません。
          </div>
        ) : (
          <CardGrid cards={currentCards} gridSize={gridSize} />
        )}
      </main>
    </div>
  )
}
