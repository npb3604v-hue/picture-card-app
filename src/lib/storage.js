/**
 * ローカル永続化レイヤ（MVP: localStorage）
 *
 * 設計方針
 *  - 将来 IndexedDB に移行しやすいよう、"collection ごとに全件 get/put" の単純APIに閉じる
 *  - 各エンティティは id をキーとする Map 的に管理
 *  - 例外は呼び出し側で握れるよう素直に throw
 *
 * 永続データキー
 *   picture-card:patients
 *   picture-card:sessions
 *   picture-card:trial-results
 *   picture-card:card-sets
 *   picture-card:ai-recommendation-logs
 */

const PREFIX = 'picture-card:'

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(PREFIX + key)
    if (!raw) return fallback
    return JSON.parse(raw)
  } catch (e) {
    console.warn('[storage] read failed', key, e)
    return fallback
  }
}

function write(key, value) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value))
  } catch (e) {
    console.warn('[storage] write failed', key, e)
  }
}

/** ランダム ID 生成（crypto.randomUUID があればそれを優先） */
export function generateId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID()
  return 'id-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10)
}

// ─────────────────────────────────────────────
// Patient
// ─────────────────────────────────────────────
export function listPatients() {
  return read('patients', [])
}
export function getPatient(id) {
  return listPatients().find((p) => p.id === id) ?? null
}
export function savePatient(patient) {
  const now = new Date().toISOString()
  const list = listPatients()
  const idx = list.findIndex((p) => p.id === patient.id)
  const next = {
    ...patient,
    id: patient.id ?? generateId(),
    createdAt: patient.createdAt ?? now,
    updatedAt: now,
  }
  if (idx >= 0) list[idx] = next
  else list.push(next)
  write('patients', list)
  return next
}
export function deletePatient(id) {
  write('patients', listPatients().filter((p) => p.id !== id))
  // 関連セッションは残す（履歴として価値あり）。必要なら cascade オプションを追加
}

// ─────────────────────────────────────────────
// Session
// ─────────────────────────────────────────────
export function listSessions() {
  return read('sessions', [])
}
export function listSessionsByPatient(patientId) {
  return listSessions().filter((s) => s.patientId === patientId)
}
export function getSession(id) {
  return listSessions().find((s) => s.id === id) ?? null
}
export function saveSession(session) {
  const list = listSessions()
  const idx = list.findIndex((s) => s.id === session.id)
  const next = { ...session, id: session.id ?? generateId() }
  if (idx >= 0) list[idx] = next
  else list.push(next)
  write('sessions', list)
  return next
}
export function deleteSession(id) {
  write('sessions', listSessions().filter((s) => s.id !== id))
  write('trial-results', listTrialResults().filter((t) => t.sessionId !== id))
}

// ─────────────────────────────────────────────
// TrialResult
// ─────────────────────────────────────────────
export function listTrialResults() {
  return read('trial-results', [])
}
export function listTrialResultsBySession(sessionId) {
  return listTrialResults().filter((t) => t.sessionId === sessionId)
}
export function saveTrialResult(trial) {
  const list = listTrialResults()
  const idx = list.findIndex((t) => t.id === trial.id)
  const next = { ...trial, id: trial.id ?? generateId() }
  if (idx >= 0) list[idx] = next
  else list.push(next)
  write('trial-results', list)
  return next
}

// ─────────────────────────────────────────────
// CardSet
// ─────────────────────────────────────────────
export function listCardSets() {
  return read('card-sets', [])
}
export function getCardSet(id) {
  return listCardSets().find((c) => c.id === id) ?? null
}
export function saveCardSet(cardSet) {
  const list = listCardSets()
  const idx = list.findIndex((c) => c.id === cardSet.id)
  const next = {
    ...cardSet,
    id: cardSet.id ?? generateId(),
    createdAt: cardSet.createdAt ?? new Date().toISOString(),
  }
  if (idx >= 0) list[idx] = next
  else list.push(next)
  write('card-sets', list)
  return next
}

// ─────────────────────────────────────────────
// AI Recommendation Log（将来用、インターフェースだけ）
// ─────────────────────────────────────────────
export function listAIRecommendationLogs() {
  return read('ai-recommendation-logs', [])
}
export function saveAIRecommendationLog(log) {
  const list = listAIRecommendationLogs()
  const next = {
    ...log,
    id: log.id ?? generateId(),
    createdAt: log.createdAt ?? new Date().toISOString(),
  }
  list.push(next)
  write('ai-recommendation-logs', list)
  return next
}
