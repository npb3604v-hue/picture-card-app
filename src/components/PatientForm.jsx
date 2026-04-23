import { useState } from 'react'
import './PatientForm.css'

const AGE_OPTIONS = [
  { value: '20s-30s', label: '20〜39歳' },
  { value: '40s', label: '40〜49歳' },
  { value: '50s', label: '50〜59歳' },
  { value: '60s', label: '60〜69歳' },
]
const SEX_OPTIONS = [
  { value: '', label: '未選択' },
  { value: 'male', label: '男性' },
  { value: 'female', label: '女性' },
  { value: 'other', label: 'その他' },
]
const OCCUPATION_OPTIONS = [
  { value: '', label: '未選択' },
  { value: 'teacher', label: '教師' },
  { value: 'manager', label: '管理職' },
  { value: 'office', label: '事務職' },
  { value: 'sales', label: '販売職' },
  { value: 'driver', label: '輸送・機械運転' },
  { value: 'homemaker', label: '主婦（生活役割）' },
  { value: 'other', label: 'その他' },
]

/**
 * 患者プロフィール入力フォーム
 *  - 5分以内で登録完了できることを重視（最低限項目のみ必須）
 */
export default function PatientForm({ initial, onSubmit, onCancel }) {
  const [form, setForm] = useState(() => ({
    name: '',
    ageRange: '40s',
    sex: '',
    occupation: '',
    family: '',
    hobbies: '',
    workScenes: [],
    memo: '',
    ...initial,
  }))

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim()) {
      alert('氏名（またはイニシャル）は必須です')
      return
    }
    onSubmit?.(form)
  }

  return (
    <form className="patient-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label htmlFor="f-name">氏名またはイニシャル <span className="required">*</span></label>
        <input id="f-name" type="text" value={form.name} onChange={set('name')} placeholder="例: T.Y." autoFocus />
      </div>

      <div className="form-grid">
        <div className="form-row">
          <label htmlFor="f-age">年代</label>
          <select id="f-age" value={form.ageRange} onChange={set('ageRange')}>
            {AGE_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>
        <div className="form-row">
          <label htmlFor="f-sex">性別</label>
          <select id="f-sex" value={form.sex} onChange={set('sex')}>
            {SEX_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>
      </div>

      <div className="form-row">
        <label htmlFor="f-occ">職業</label>
        <select id="f-occ" value={form.occupation} onChange={set('occupation')}>
          {OCCUPATION_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      </div>

      <div className="form-row">
        <label htmlFor="f-family">家族構成</label>
        <input id="f-family" type="text" value={form.family} onChange={set('family')} placeholder="例: 妻、子ども2人" />
      </div>

      <div className="form-row">
        <label htmlFor="f-hobbies">趣味</label>
        <input id="f-hobbies" type="text" value={form.hobbies} onChange={set('hobbies')} placeholder="例: ゴルフ、読書" />
      </div>

      <div className="form-row">
        <label htmlFor="f-scenes">復職予定業務シーン（カンマ区切り）</label>
        <input
          id="f-scenes"
          type="text"
          value={Array.isArray(form.workScenes) ? form.workScenes.join(', ') : ''}
          onChange={(e) => setForm((f) => ({ ...f, workScenes: e.target.value.split(',').map((s) => s.trim()).filter(Boolean) }))}
          placeholder="例: 授業, 保護者対応, 書類作成"
        />
      </div>

      <div className="form-row">
        <label htmlFor="f-memo">自由記述メモ</label>
        <textarea id="f-memo" rows={4} value={form.memo} onChange={set('memo')} placeholder="ヒアリング内容・生活背景・特記事項など" />
      </div>

      <div className="form-actions">
        {onCancel && (
          <button type="button" className="btn btn-ghost" onClick={onCancel}>キャンセル</button>
        )}
        <button type="submit" className="btn btn-primary">保存</button>
      </div>
    </form>
  )
}
