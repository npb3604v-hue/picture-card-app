import { useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getPatient, saveSession, saveCardSet, generateId } from '../lib/storage.js'
import { buildCardSet, pickRandom } from '../lib/cardSet.js'
import { CATEGORY_LABELS, CATEGORY_ORDER } from '../data/vocabulary/index.js'

const TRIAL_COUNT_OPTIONS = [5, 10, 15, 20, 30]

/**
 * セッション準備画面
 *  - カテゴリ（複数選択可：重ねがけ）
 *  - 出題数
 *  - シーン絞込（プリセットのみ、MVPは省略可）
 *  - モード: 訓練 / 初期評価（評価は簡易実装）
 */
export default function SessionSetupPage() {
  const { patientId } = useParams()
  const navigate = useNavigate()
  const patient = getPatient(patientId)

  // 初期選択：患者の職業タグに基づく推奨
  const defaultCategories = useMemo(() => {
    const base = ['daily']
    if (patient?.occupation === 'teacher') return [...base, 'teacher']
    if (patient?.occupation === 'manager' || patient?.occupation === 'office') return [...base, 'manager']
    return base
  }, [patient])

  const [categories, setCategories] = useState(defaultCategories)
  const [trialCount, setTrialCount] = useState(10)
  const [mode, setMode] = useState('train')

  if (!patient) {
    return <div style={{ padding: 24 }}>患者が見つかりません。</div>
  }

  const pool = buildCardSet({ categories, patient })
  const actualCount = Math.min(trialCount, pool.length)

  const toggleCategory = (c) => {
    setCategories((prev) => (prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]))
  }

  const handleStart = () => {
    if (pool.length === 0) {
      alert('カテゴリを1つ以上選択してください')
      return
    }
    const chosen = pickRandom(pool, trialCount)
    const cardSet = saveCardSet({
      patientId,
      title: `${categories.map((c) => CATEGORY_LABELS[c]).join('+')} / ${chosen.length}問`,
      vocabularyIds: chosen.map((v) => v.id),
      generationReason: `categories=${categories.join(',')} trialCount=${trialCount}`,
    })
    const session = saveSession({
      id: generateId(),
      patientId,
      cardSetId: cardSet.id,
      startedAt: new Date().toISOString(),
      mode,
    })
    navigate(`/session/play/${session.id}`)
  }

  return (
    <div style={{ maxWidth: 720, margin: '0 auto', padding: '24px 20px 60px' }}>
      <h1 style={{ marginTop: 0 }}>セッション準備</h1>
      <p style={{ color: 'var(--muted)', marginTop: 0, fontSize: 14 }}>
        患者: <strong style={{ color: 'var(--text)' }}>{patient.name}</strong>
      </p>

      <section style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 14, padding: 18, marginBottom: 16 }}>
        <h2 style={{ margin: '0 0 10px', fontSize: 16 }}>語彙カテゴリ（複数選択で重ねがけ）</h2>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          {CATEGORY_ORDER.map((c) => (
            <label key={c} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 14px', border: '1px solid var(--border)', borderRadius: 10, cursor: 'pointer', background: categories.includes(c) ? '#eff6ff' : '#fff', borderColor: categories.includes(c) ? 'var(--accent)' : 'var(--border)' }}>
              <input
                type="checkbox"
                checked={categories.includes(c)}
                onChange={() => toggleCategory(c)}
              />
              <span style={{ fontWeight: 600 }}>{CATEGORY_LABELS[c]}</span>
            </label>
          ))}
        </div>
        <p style={{ color: 'var(--muted)', fontSize: 13, marginTop: 10 }}>
          候補プール: <strong>{pool.length}</strong> 語
        </p>
      </section>

      <section style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 14, padding: 18, marginBottom: 16 }}>
        <h2 style={{ margin: '0 0 10px', fontSize: 16 }}>出題数</h2>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {TRIAL_COUNT_OPTIONS.map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setTrialCount(n)}
              style={{
                padding: '8px 16px',
                border: '1px solid var(--border)',
                borderRadius: 10,
                background: trialCount === n ? 'var(--accent)' : '#fff',
                color: trialCount === n ? '#fff' : 'var(--text)',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              {n} 問
            </button>
          ))}
        </div>
        <p style={{ color: 'var(--muted)', fontSize: 13, marginTop: 10 }}>
          実際の出題: <strong>{actualCount}</strong> 問
        </p>
      </section>

      <section style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 14, padding: 18, marginBottom: 20 }}>
        <h2 style={{ margin: '0 0 10px', fontSize: 16 }}>モード</h2>
        <div style={{ display: 'flex', gap: 8 }}>
          <label style={{ padding: '8px 14px', border: '1px solid var(--border)', borderRadius: 10, cursor: 'pointer', background: mode === 'train' ? '#eff6ff' : '#fff', borderColor: mode === 'train' ? 'var(--accent)' : 'var(--border)' }}>
            <input type="radio" checked={mode === 'train'} onChange={() => setMode('train')} /> 訓練
          </label>
          <label style={{ padding: '8px 14px', border: '1px solid var(--border)', borderRadius: 10, cursor: 'pointer', background: mode === 'eval' ? '#eff6ff' : '#fff', borderColor: mode === 'eval' ? 'var(--accent)' : 'var(--border)' }}>
            <input type="radio" checked={mode === 'eval'} onChange={() => setMode('eval')} /> 初期評価（MVP簡易）
          </label>
        </div>
      </section>

      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
        <button className="btn btn-ghost" onClick={() => navigate(-1)}>← 戻る</button>
        <button className="btn btn-primary" style={{ fontSize: 16, padding: '12px 24px' }} onClick={handleStart} disabled={pool.length === 0}>
          セッション開始 →
        </button>
      </div>
    </div>
  )
}
