import './Controls.css'

const GRID_OPTIONS = [1, 2, 4, 6, 9]

/**
 * 画面上部のコントロール
 * - 年代選択
 * - 同時提示枚数
 * - 次へ（別カードに切替）
 * - シャッフル
 */
export default function Controls({
  ageGroups,
  selectedAge,
  onChangeAge,
  filterLabel = '年代',
  gridSize,
  onChangeGridSize,
  onNext,
  onShuffle,
  totalPool,
}) {
  return (
    <div className="controls">
      <div className="control-group">
        <label htmlFor="age-select" className="control-label">{filterLabel}</label>
        <select
          id="age-select"
          className="control-select"
          value={selectedAge}
          onChange={(e) => onChangeAge(e.target.value)}
        >
          <option value="all">すべて</option>
          {ageGroups.map((g) => (
            <option key={g.id} value={g.id}>{g.label}</option>
          ))}
        </select>
        <span className="control-hint">（候補 {totalPool} 語）</span>
      </div>

      <div className="control-group">
        <span className="control-label">枚数</span>
        <div className="segmented">
          {GRID_OPTIONS.map((n) => (
            <button
              key={n}
              type="button"
              className={`seg-btn ${gridSize === n ? 'is-active' : ''}`}
              onClick={() => onChangeGridSize(n)}
            >
              {n}
            </button>
          ))}
        </div>
      </div>

      <div className="control-group control-actions">
        <button type="button" className="btn btn-primary" onClick={onNext}>
          次へ ▶
        </button>
        <button type="button" className="btn btn-secondary" onClick={onShuffle}>
          シャッフル
        </button>
      </div>
    </div>
  )
}
