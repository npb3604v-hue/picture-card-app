import { Link, useLocation } from 'react-router-dom'
import './Header.css'

/**
 * 画面上部の共通ヘッダ
 *  - Zoom画面共有時の視認性を重視（コンパクト・高コントラスト）
 */
export default function Header() {
  const loc = useLocation()
  const isActive = (path) => loc.pathname === path || loc.pathname.startsWith(path + '/')

  return (
    <header className="app-header">
      <div className="app-header-inner">
        <Link to="/" className="app-header-brand">
          <span className="app-header-title">絵カード訓練アプリ</span>
          <span className="app-header-sub">オンラインST</span>
        </Link>
        <nav className="app-header-nav" aria-label="主要ナビゲーション">
          <Link to="/" className={isActive('/') && loc.pathname === '/' ? 'is-active' : ''}>
            患者
          </Link>
          <Link to="/practice" className={isActive('/practice') ? 'is-active' : ''}>
            フリー練習
          </Link>
        </nav>
      </div>
    </header>
  )
}
