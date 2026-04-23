import { useMemo } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { getSession, listTrialResultsBySession, getCardSet } from '../lib/storage.js'
import { getVocabularyById, getDisplayTexts } from '../data/vocabulary/index.js'

const JUDGE_LABEL = { o: '〇', triangle: '△', x: '×', null: '—' }
const JUDGE_COLOR = { o: '#166534', triangle: '#92400e', x: '#991b1b', null: '#94a3b8' }

export default function SessionResultPage() {
  const { sessionId } = useParams()
  const navigate = useNavigate()
  const session = getSession(sessionId)
  const cardSet = session ? getCardSet(session.cardSetId) : null
  const trials = listTrialResultsBySession(sessionId)

  const stats = useMemo(() => {
    const total = trials.length
    const counted = trials.filter((t) => t.correct !== null)
    const oCount = counted.filter((t) => t.correct === 'o').length
    const triangleCount = counted.filter((t) => t.correct === 'triangle').length
    const xCount = counted.filter((t) => t.correct === 'x').length
    const rate = counted.length > 0 ? Math.round((oCount / counted.length) * 100) : 0
    const rtTrials = trials.filter((t) => typeof t.reactionTimeMs === 'number' && t.correct === 'o')
    const avgRt = rtTrials.length > 0 ? Math.round(rtTrials.reduce((a, t) => a + t.reactionTimeMs, 0) / rtTrials.length) : null
    return { total, oCount, triangleCount, xCount, rate, avgRt, skipped: total - counted.length }
  }, [trials])

  if (!session) {
    return <div style={{ padding: 24 }}>セッションが見つかりません。</div>
  }

  const duration = session.endedAt
    ? Math.round((new Date(session.endedAt) - new Date(session.startedAt)) / 1000)
    : null

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '24px 20px 60px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h1 style={{ margin: 0 }}>セッション結果</h1>
        <div style={{ display: 'flex', gap: 8 }}>
          <Link className="btn" to={`/patients/${session.patientId}`}>患者詳細へ</Link>
          <Link className="btn btn-primary" to={`/session/setup/${session.patientId}`}>次のセッション</Link>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 12, marginBottom: 20 }}>
        <Stat label="正答率" value={`${stats.rate}%`} color="#166534" />
        <Stat label="〇 正答" value={stats.oCount} />
        <Stat label="△ ヒント" value={stats.triangleCount} />
        <Stat label="× 誤答" value={stats.xCount} />
        <Stat label="スキップ" value={stats.skipped} />
        <Stat label="平均反応時間" value={stats.avgRt != null ? `${(stats.avgRt / 1000).toFixed(2)}秒` : '—'} />
        <Stat label="所要時間" value={duration != null ? `${Math.floor(duration / 60)}分${duration % 60}秒` : '—'} />
      </div>

      <h2 style={{ fontSize: 18 }}>トライアル詳細</h2>
      <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
          <thead>
            <tr style={{ background: '#f8fafc', textAlign: 'left' }}>
              <th style={cell}>#</th>
              <th style={cell}>語</th>
              <th style={cell}>判定</th>
              <th style={cell}>反応時間</th>
            </tr>
          </thead>
          <tbody>
            {trials.map((t, i) => {
              const v = getVocabularyById(t.vocabularyId)
              const d = getDisplayTexts(v)
              const label = t.correct == null ? 'null' : t.correct
              return (
                <tr key={t.id} style={{ borderTop: '1px solid var(--border)' }}>
                  <td style={cell}>{i + 1}</td>
                  <td style={cell}>
                    <strong>{d.main}</strong>
                    {d.reading && <span style={{ color: 'var(--muted)', marginLeft: 6 }}>{d.reading}</span>}
                  </td>
                  <td style={{ ...cell, color: JUDGE_COLOR[label], fontWeight: 700 }}>
                    {JUDGE_LABEL[label]}
                  </td>
                  <td style={cell}>
                    {t.reactionTimeMs != null ? `${(t.reactionTimeMs / 1000).toFixed(2)}秒` : '—'}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

const cell = { padding: '10px 14px' }

function Stat({ label, value, color }) {
  return (
    <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '12px 14px' }}>
      <div style={{ fontSize: 12, color: 'var(--muted)' }}>{label}</div>
      <div style={{ fontSize: 22, fontWeight: 700, color: color ?? 'var(--text)', marginTop: 4 }}>{value}</div>
    </div>
  )
}
