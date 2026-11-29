import { useEffect, useMemo, useState } from 'react'
import { LivroService } from '../../services/LivroService'
import type { Livro } from '../../types/Livro/Livro'
import type { ResultadoBuscaLivro } from '../../types/Livro/ResultadoBuscaLivro'
import { BookGrid } from './BookGrid'
import { SearchBar } from './SearchBar'
import { categoriasDisponiveis, filtrarPorCategoria } from './livrosUtils'
import './HomePage.css'

type HomePageProps = {
  onAbrirDetalhes?: (id: string) => void
}

const BUSCA_INICIAL = 'literatura'
const generos = [
  { nome: 'Romance', busca: 'subject:romance' },
  { nome: 'Fantasia', busca: 'subject:fantasy' },
  { nome: 'Mistério', busca: 'subject:mystery' },
  { nome: 'Ficção científica', busca: 'subject:science fiction' },
  { nome: 'Biografias', busca: 'subject:biography' },
]

const pendentes = new Map<string, Promise<ResultadoBuscaLivro>>()

function consultarLivros(termo: string) {
  const existente = pendentes.get(termo)
  if (existente) return existente
  const consulta = LivroService.buscar(termo).finally(() => pendentes.delete(termo))
  pendentes.set(termo, consulta)
  return consulta
}

export function HomePage({ onAbrirDetalhes }: HomePageProps) {
  const [consulta, setConsulta] = useState({ termo: BUSCA_INICIAL, titulo: 'Descubra novos livros', numero: 0 })
  const [texto, setTexto] = useState('')
  const [livros, setLivros] = useState<Livro[]>([])
  const [categoria, setCategoria] = useState('')
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState<string | null>(null)

  useEffect(() => {
    let ativo = true

    consultarLivros(consulta.termo)
      .then((resultado) => { if (ativo) setLivros(resultado.livros) })
      .catch((falha: unknown) => {
        if (ativo) {
          setLivros([])
          setErro(falha instanceof Error ? falha.message : 'Não foi possível carregar os livros.')
        }
      })
      .finally(() => { if (ativo) setCarregando(false) })

    return () => { ativo = false }
  }, [consulta])

  function buscar(termo: string, titulo?: string) {
    const limpo = termo.trim()
    setCategoria('')
    setErro(null)
    setCarregando(true)
    setConsulta((anterior) => ({
      termo: limpo || BUSCA_INICIAL,
      titulo: titulo || (limpo ? 'Resultados para “' + limpo + '”' : 'Descubra novos livros'),
      numero: anterior.numero + 1,
    }))
  }

  const categorias = useMemo(() => categoriasDisponiveis(livros), [livros])
  const livrosVisiveis = useMemo(() => filtrarPorCategoria(livros, categoria), [livros, categoria])
  const limite = erro?.toLowerCase().includes('cota')

  return (
    <main className="home-page">
      <section className="home-page__intro" aria-labelledby="titulo-home">
        <div className="home-page__intro-text">
          <p className="home-page__label">Um universo de histórias</p>
          <h1 id="titulo-home">Sua próxima história<br className="home-page__break" /> começa aqui.</h1>
          <p className="home-page__subtitle">Encontre livros, descubra autores e explore novos mundos a cada página.</p>
          <SearchBar termo={texto} onAlterar={setTexto} onBuscar={(termo) => buscar(termo)} />
        </div>
        <div className="home-page__art" aria-hidden="true">
          <div className="home-page__orbit" />
          <div className="home-page__illustration-book home-page__illustration-book--back"><span>novas<br/>histórias</span></div>
          <div className="home-page__illustration-book home-page__illustration-book--middle"><span>além<br/>das páginas</span></div>
          <div className="home-page__illustration-book home-page__illustration-book--front"><span>o mundo<br/>em livros</span><i>✦</i></div>
          <span className="home-page__spark">✦</span>
        </div>
      </section>

      <section className="home-page__genres" aria-labelledby="titulo-generos">
        <h2 id="titulo-generos">Explore por gênero</h2>
        <div className="home-page__chips">
          <button type="button" aria-pressed={consulta.termo === BUSCA_INICIAL} onClick={() => { setTexto(''); buscar('') }}>Todos</button>
          {generos.map((genero) => (
            <button key={genero.nome} type="button" aria-pressed={consulta.termo === genero.busca} onClick={() => { setTexto(''); buscar(genero.busca, genero.nome) }}>{genero.nome}</button>
          ))}
        </div>
      </section>

      <section id="catalogo" className="home-page__catalog" aria-labelledby="titulo-livros">
        <div className="home-page__heading">
          <div>
            <p className="home-page__eyebrow">CATÁLOGO DE LEITURA</p>
            <h2 id="titulo-livros">{consulta.titulo}</h2>
            <p className="home-page__hint">Escolha um livro para conhecer mais sobre a obra.</p>
          </div>
          {!carregando && !erro && <span className="home-page__count">{livrosVisiveis.length} {livrosVisiveis.length === 1 ? 'livro' : 'livros'}</span>}
        </div>

        {!carregando && !erro && categorias.length > 0 && (
          <div className="home-page__filter">
            <label htmlFor="categoria-livros">Filtrar categoria</label>
            <select id="categoria-livros" value={categoria} onChange={(evento) => setCategoria(evento.target.value)}>
              <option value="">Todas as categorias</option>
              {categorias.map((nome) => <option value={nome} key={nome}>{nome}</option>)}
            </select>
          </div>
        )}

        {carregando ? (
          <div className="home-page__loading" role="status" aria-live="polite">
            <p>Buscando livros...</p>
            <div className="home-page__skeletons" aria-hidden="true">
              {Array.from({ length: 5 }, (_, posicao) => <div key={posicao} className="home-page__skeleton" />)}
            </div>
          </div>
        ) : erro ? (
          <div className="home-page__empty" role="alert">
            <span className="home-page__empty-icon" aria-hidden="true">!</span>
            <h3>{limite ? 'O catálogo está temporariamente indisponível' : 'Não foi possível carregar os livros'}</h3>
            <p>{limite ? 'O Google Books atingiu o limite de consultas. Aguarde alguns instantes ou volte mais tarde.' : erro}</p>
            <button type="button" onClick={() => buscar(consulta.termo, consulta.titulo)}>Tentar novamente</button>
          </div>
        ) : livrosVisiveis.length > 0 ? (
          <BookGrid livros={livrosVisiveis} onAbrirDetalhes={onAbrirDetalhes} />
        ) : (
          <div className="home-page__empty" role="status">
            <span className="home-page__empty-icon" aria-hidden="true">⌕</span>
            <h3>Nenhum livro encontrado</h3>
            <p>{categoria ? 'Experimente selecionar outra categoria.' : 'Tente pesquisar por outro título ou autor.'}</p>
            <button type="button" onClick={() => { if (categoria) setCategoria(''); else { setTexto(''); buscar('') } }}>Ver todos os livros</button>
          </div>
        )}
      </section>
    </main>
  )
}
