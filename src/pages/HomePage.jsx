import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { listPatients, deletePatient } from '../lib/storage.js'
import './HomePage.css'

const OCC_LABEL = {
  teacher: '教師', manager: '管理職', office: '事務職', sales: '販売職',
  driver: '輸送・機械運転', homemaker: '主婦', other: 'その他',
}
const AGE_LABEL = { '20s-30s': '20〜39歳', '40s': '40代', '50s': '50代', '60s': '60代' }

export default function HomePage() {
  const [patients, setPatients] = useState(listPatients())
  const navigate = useNavigate()

  const handleDelete = (id, name) => {
    if (!confirm(`「${name}」を削除しますか？\n（過去セッションは残ります）`)) return
    deletePatient(id)
    setPatients(listPatients())
  }

  return (
    <div className="home-page">
      <div className="home-head">
        <div>
          <h1>患者一覧</h1>
          <p className="home-sub">患者を選択してセッションを開始、または新規登録してください。</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/patients/new')}>
          + 新規患者
        </button>
      </div>

      {patients.length === 0 ? (
        <div className="empty-card">
          <p>まだ患者は登録されていません。</p>
          <Link className="btn btn-primary" to="/patients/new">最初の患者を登録する</Link>
        </div>
      ) : (
        <ul className="patient-list">
          {patients.map((p) => (
            <li key={p.id} className="patient-card">
              <div className="patient-main">
                <Link to={`/patients/${p.id}`} className="patient-name">{p.name}</Link>
                <div className="patient-meta">
                  <span>{AGE_LABEL[p.ageRange] ?? p.ageRange}</span>
                  {p.occupation && <span>{OCC_LABEL[p.occupation] ?? p.occupation}</span>}
                  {p.family && <span>{p.family}</span>}
                </div>
              </div>
              <div className="patient-actions">
                <button className="btn btn-primary" onClick={() => navigate(`/session/setup/${p.id}`)}>
                  セッション開始
                </button>
                <button className="btn" onClick={() => navigate(`/patients/${p.id}/edit`)}>編集</button>
                <button className="btn btn-danger" onClick={() => handleDelete(p.id, p.name)}>削除</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
