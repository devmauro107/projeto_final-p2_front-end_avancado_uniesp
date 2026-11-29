import { HomePage } from './pages/Home/HomePage'
import { Details } from './pages/details/Details'
import './pages/Home/HomePage.css'

function App() {
  const rota = window.location.pathname.match(/^\/livro\/([^/]+)\/?$/)
  let idLivro: string | undefined
  if (rota) {
    try { idLivro = decodeURIComponent(rota[1]) } catch { idLivro = undefined }
  }

  return (
    <div className="portal-shell">
      <header className="portal-header">
        <div className="portal-header__inner">
          <a className="portal-brand" href="/" aria-label="Portal dos Livros — início">
            <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <path d="M16 8C12 4 6 5 3 6v19c5-2 9-1 13 2 4-3 8-4 13-2V6c-3-1-9-2-13 2Zm0 0v19" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"/>
            </svg>
            <span>portal<span>dos livros</span></span>
          </a>
          <nav className="portal-nav" aria-label="Navegação principal">
            <a href="/" aria-current={!idLivro ? 'page' : undefined}>Início</a>
            <a href="/#catalogo">Explorar livros</a>
          </nav>
        </div>
      </header>
      {idLivro ? (
        <main className="portal-details">
          <a className="portal-back" href="/">← Voltar ao catálogo</a>
          <Details idLivro={idLivro} />
        </main>
      ) : <HomePage />}
      <footer className="portal-footer">
        <span>Portal dos Livros</span>
        <span>Descubra novas histórias • Dados do Google Books</span>
      </footer>
    </div>
  )
}

export default App
