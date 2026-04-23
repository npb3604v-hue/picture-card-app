import { useParams, useNavigate } from 'react-router-dom'
import PatientForm from '../components/PatientForm.jsx'
import { getPatient, savePatient } from '../lib/storage.js'

export default function PatientEditPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isNew = !id
  const initial = isNew ? {} : getPatient(id) ?? {}

  if (!isNew && !initial.id) {
    return (
      <div style={{ padding: 24 }}>
        <p>患者が見つかりませんでした。</p>
        <button className="btn" onClick={() => navigate('/')}>← 患者一覧に戻る</button>
      </div>
    )
  }

  const handleSubmit = (values) => {
    const saved = savePatient({ ...initial, ...values })
    navigate(`/patients/${saved.id}`)
  }

  return (
    <div style={{ maxWidth: 720, margin: '0 auto', padding: '24px 20px 60px' }}>
      <h1 style={{ marginTop: 0 }}>{isNew ? '新規患者登録' : '患者プロフィール編集'}</h1>
      <p style={{ color: 'var(--muted)', fontSize: 14, marginTop: 0 }}>
        氏名のみ必須です。その他は後から編集可能。
      </p>
      <PatientForm initial={initial} onSubmit={handleSubmit} onCancel={() => navigate(-1)} />
    </div>
  )
}
