import { Link, useNavigate, useParams } from 'react-router-dom'
import { getPatient, listSessionsByPatient, listTrialResultsBySession } from '../lib/storage.js'

const OCC_LABEL = { teacher: '教師', manager: '管理職', office: '事務職', sales: '販売職', driver: '輸送・機械運転', homemaker: '主婦', other: 'その他' }
const AGE_LABEL = { '20s-30s': '20〜39歳', '40s': '40代', '50s': '50代', '60s': '60代' }

export default function PatientDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const patient = getPatient(id)

  if (!patient) {
    return (
      <div style={{ padding: 24 }}>
        <p>患者が見つかりません。</p>
        <button className="btn" onClick={() => navigate('/')}>← 一覧へ</button>
      </div>
    )
  }

  const sessions = listSessionsByPatient(id).sort((a, b) => (b.startedAt ?? '').localeCompare(a.startedAt ?? ''))

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '24px 20px 60px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16, flexWrap: 'wrap', marginBottom: 20 }}>
        <div>
          <h1 style={{ margin: 0 }}>{patient.name}</h1>
          <div style={{ color: 'var(--muted)', fontSize: 14, marginTop: 6 }}>
            {[AGE_LABEL[patient.ageRange] ?? patient.ageRange,
              patient.occupation ? (OCC_LABEL[patient.occupation] ?? patient.occupation) : null,
              patient.family].filter(Boolean).join(' / ')}
          </div>
          {patient.hobbies && <div style={{ fontSize: 13, color: 'var(--muted)', marginTop: 2 }}>趣味: {patient.hobbies}</div>}
          {patient.workScenes?.length > 0 && (
            <div style={{ fontSize: 13, color: 'var(--muted)', marginTop: 2 }}>業務シーン: {patient.workScenes.join(', ')}</div>
          )}
          {patient.memo && (
            <p style={{ marginTop: 10, padding: 10, background: '#f8fafc', borderRadius: 8, color: 'var(--text)', fontSize: 14, whiteSpace: 'pre-wrap' }}>
              {patient.memo}
            </p>
          )}
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button className="btn btn-primary" onClick={() => navigate(`/session/setup/${id}`)}>セッション開始</button>
          <button className="btn" onClick={() => navigate(`/patients/${id}/edit`)}>編集</button>
          <Link className="btn btn-ghost" to="/">一覧</Link>
        </div>
      </div>

      <h2 style={{ fontSize: 18, marginBottom: 10 }}>過去のセッション</h2>
      {sessions.length === 0 ? (
        <p style={{ color: 'var(--muted)' }}>まだセッションがありません。</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
          {sessions.map((s) => {
            const trials = listTrialResultsBySession(s.id)
            const total = trials.length
            const correct = trials.filter((t) => t.correct === 'o').length
            const rate = total > 0 ? Math.round((correct / total) * 100) : 0
            return (
              <li key={s.id} style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '12px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                <div>
                  <div style={{ fontSize: 14 }}>{new Date(s.startedAt).toLocaleString('ja-JP')}</div>
                  <div style={{ fontSize: 13, color: 'var(--muted)' }}>
                    {s.mode === 'eval' ? '初期評価' : '訓練'} / 全{total}問 / 正答率 {rate}%
                  </div>
                </div>
                <Link className="btn" to={`/session/result/${s.id}`}>結果を見る</Link>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
