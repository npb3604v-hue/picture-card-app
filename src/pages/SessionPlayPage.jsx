import { useMemo, useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import CardGrid from '../components/CardGrid.jsx'
import TrialPanel from '../components/TrialPanel.jsx'
import { getSession, getCardSet, saveSession, saveTrialResult, generateId } from '../lib/storage.js'
import { getVocabularyById } from '../data/vocabulary/index.js'

/**
 * セッション実施画面
 *  - 1枚ずつ絵カードを提示（gridSize=1）
 *  - STが「開始」を押して反応時間計測
 *  - 〇/△/× を記録すると自動で次へ
 *  - 全問終了で結果画面へ
 *
 * MVPでは1枚ずつの呼称訓練フローに集中。
 * 将来: 聴理解モード（複数枚から1枚を選ばせる）は別モードで実装。
 */
export default function SessionPlayPage() {
  const { sessionId } = useParams()
  const navigate = useNavigate()
  const session = getSession(sessionId)
  const cardSet = session ? getCardSet(session.cardSetId) : null

  const vocabularyItems = useMemo(() => {
    if (!cardSet) return []
    return cardSet.vocabularyIds.map(getVocabularyById).filter(Boolean)
  }, [cardSet])

  const [currentIndex, setCurrentIndex] = useState(0)
  const [completed, setCompleted] = useState(false)

  if (!session || !cardSet) {
    return <div style={{ padding: 24 }}>セッションが見つかりません。</div>
  }
  if (vocabularyItems.length === 0) {
    return <div style={{ padding: 24 }}>カードがありません。</div>
  }

  const current = vocabularyItems[currentIndex]
  const total = vocabularyItems.length
  const currentWordLabel = current
    ? (current.surfaceKanji ?? current.surfaceHiragana ?? current.surfaceKatakana ?? '')
    : ''

  const goNext = () => {
    if (currentIndex + 1 >= total) {
      // セッション終了
      saveSession({ ...session, endedAt: new Date().toISOString() })
      setCompleted(true)
    } else {
      setCurrentIndex((i) => i + 1)
    }
  }

  const handleRecord = ({ correct, reactionTimeMs }) => {
    saveTrialResult({
      id: generateId(),
      sessionId,
      vocabularyId: current.id,
      taskType: 'naming',
      correct,
      reactionTimeMs,
      enteredBy: 'st',
      createdAt: new Date().toISOString(),
    })
    goNext()
  }

  const handleSkip = () => {
    saveTrialResult({
      id: generateId(),
      sessionId,
      vocabularyId: current.id,
      taskType: 'naming',
      correct: null,
      reactionTimeMs: null,
      enteredBy: 'st',
      createdAt: new Date().toISOString(),
    })
    goNext()
  }

  useEffect(() => {
    if (completed) {
      const timer = setTimeout(() => {
        navigate(`/session/result/${sessionId}`)
      }, 300)
      return () => clearTimeout(timer)
    }
  }, [completed, navigate, sessionId])

  return (
    <div style={{ maxWidth: 980, margin: '0 auto', padding: '16px 20px 40px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
        <h1 style={{ margin: 0, fontSize: 20 }}>セッション実施中</h1>
        <button className="btn" onClick={() => {
          if (confirm('セッションを中断して戻りますか？（ここまでの記録は保存されます）')) {
            saveSession({ ...session, endedAt: new Date().toISOString() })
            navigate(`/session/result/${sessionId}`)
          }
        }}>
          中断して終了
        </button>
      </div>

      <div style={{ marginBottom: 16 }}>
        <CardGrid cards={[current]} gridSize={1} />
      </div>

      <TrialPanel
        currentWord={currentWordLabel}
        onRecord={handleRecord}
        onSkip={handleSkip}
        trialIndex={currentIndex + 1}
        totalTrials={total}
      />

      <p style={{ color: 'var(--muted)', fontSize: 13, textAlign: 'center', marginTop: 14 }}>
        カードをクリックすると裏返って表記が確認できます（正誤記録とは独立）
      </p>
    </div>
  )
}
