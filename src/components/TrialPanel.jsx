import { useEffect, useRef, useState } from 'react'
import './TrialPanel.css'

/**
 * セッション中のST操作パネル
 *
 * フロー
 *   1. 「開始」を押す → タイマー計測開始
 *   2. 患者が呼称・反応 → STが 〇（正答） / △（ヒントで正解） / ×（誤答） を押す
 *   3. 反応時間 + 正誤が記録され、onRecord で親に渡される
 *   4. 自動的に次トライアルへ進む想定（親側で制御）
 *
 * Props:
 *   currentWord: string                        … 「いま提示している語」のラベル表示用
 *   onRecord:    (trial) => void               … 記録コールバック
 *   onSkip:      () => void                    … スキップ
 *   trialIndex:  number                        … 現在のトライアル番号（1始まり）
 *   totalTrials: number                        … 総トライアル数
 */
export default function TrialPanel({ currentWord, onRecord, onSkip, trialIndex, totalTrials }) {
  const [isRunning, setIsRunning] = useState(false)
  const [elapsed, setElapsed] = useState(0) // ms
  const startRef = useRef(null)
  const rafRef = useRef(null)

  // rAF ループで elapsed を更新（UI上はだいたい表示、正解時は startRef から厳密計算）
  useEffect(() => {
    if (!isRunning) return
    const tick = () => {
      setElapsed(performance.now() - startRef.current)
      rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [isRunning])

  // トライアルが変わったら状態リセット
  useEffect(() => {
    setIsRunning(false)
    setElapsed(0)
    startRef.current = null
  }, [trialIndex])

  const handleStart = () => {
    startRef.current = performance.now()
    setElapsed(0)
    setIsRunning(true)
  }

  const finish = (correct) => {
    const reactionTimeMs = startRef.current ? Math.round(performance.now() - startRef.current) : null
    setIsRunning(false)
    onRecord?.({ correct, reactionTimeMs })
  }

  const fmtSec = (ms) => (ms / 1000).toFixed(2) + ' 秒'

  return (
    <div className="trial-panel">
      <div className="trial-head">
        <div className="trial-progress">
          <span className="trial-index">{trialIndex} / {totalTrials}</span>
          <span className="trial-current">正答: <strong>{currentWord || '—'}</strong></span>
        </div>
        <div className={`trial-timer ${isRunning ? 'is-running' : ''}`}>
          {fmtSec(elapsed)}
        </div>
      </div>

      <div className="trial-actions">
        {!isRunning ? (
          <button type="button" className="btn-start" onClick={handleStart}>
            ▶ 開始（計測スタート）
          </button>
        ) : (
          <div className="btn-group-judge">
            <button type="button" className="btn-judge btn-o" onClick={() => finish('o')}>
              〇 正答
            </button>
            <button type="button" className="btn-judge btn-triangle" onClick={() => finish('triangle')}>
              △ ヒントで正解
            </button>
            <button type="button" className="btn-judge btn-x" onClick={() => finish('x')}>
              × 誤答
            </button>
          </div>
        )}
        <button type="button" className="btn-skip" onClick={() => { setIsRunning(false); onSkip?.() }}>
          スキップ
        </button>
      </div>
    </div>
  )
}
