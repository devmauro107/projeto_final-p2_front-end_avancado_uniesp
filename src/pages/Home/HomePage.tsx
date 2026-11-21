import { useEffect, useMemo, useState } from 'react'
import { LivroService } from '../../services/LivroService'
import type { Livro } from '../../types/Livro/Livro'
import { BookGrid } from './BookGrid'
import { SearchBar } from './SearchBar'
import { categoriasDisponiveis, filtrarPorCategoria } from './livrosUtils'
import './HomePage.css'

type HomePageProps = {
  onAbrirDetalhes?: (id: string) => void
}

const BUSCA_INICIAL = 'literatura'

export function HomePage({ onAbrirDetalhes }: HomePageProps) {
  const [consulta, setConsulta] = useState({ termo: BUSCA_INICIAL, numero: 0 })
  const [livros, setLivros] = useState<Livro[]>([])
  const [categoria, setCategoria] = useState('')
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState<string | null>(null)

  useEffect(() => {
    let ativo = true

    async function carregarLivros() {
      setCarregando(true)
      setErro(null)

      try {
        const resultado = await LivroService.buscar(consulta.termo)
        if (ativo) setLivros(resultado.livros)
      } catch (falha: unknown) {
        if (ativo) {
          setLivros([])
          setErro(falha instanceof Error ? falha.message : 'Não foi possível carregar os livros.')
        }
      } finally {
        if (ativo) setCarregando(false)
      }
    }

    void carregarLivros()
    return () => { ativo = false }
  }, [consulta])

  function buscar(termo: string) {
    setCategoria('')
    setConsulta((anterior) => ({
      termo: termo.trim() || BUSCA_INICIAL,
      numero: anterior.numero + 1,
    }))
  }

  const categorias = useMemo(() => categoriasDisponiveis(livros), [livros])
  const livrosVisiveis = useMemo(() => filtrarPorCategoria(livros, categoria), [livros, categoria])

  return (
    <main className="home-page">
      <header className="home-page__intro">
        <p className="home-page__label">Portal dos Livros</p>
        <h1>Encontre sua próxima leitura</h1>
        <p>Explore livros e descubra novas histórias.</p>
      </header>

      <SearchBar onBuscar={buscar} />

      <section className="home-page__catalog" aria-labelledby="titulo-livros">
        <div className="home-page__heading">
          <h2 id="titulo-livros">Livros</h2>
          {!carregando && !erro && (
            <span>{livrosVisiveis.length} {livrosVisiveis.length === 1 ? 'livro' : 'livros'}</span>
          )}
        </div>

        {!carregando && !erro && categorias.length > 0 && (
          <div className="home-page__filter">
            <label htmlFor="categoria-livros">Categoria</label>
            <select
              id="categoria-livros"
              value={categoria}
              onChange={(evento) => setCategoria(evento.target.value)}
            >
              <option value="">Todas as categorias</option>
              {categorias.map((nome) => <option value={nome} key={nome}>{nome}</option>)}
            </select>
          </div>
        )}

        {carregando ? (
          <div className="home-page__loading" role="status" aria-live="polite">
            <p>Carregando livros...</p>
            <div className="home-page__skeletons" aria-hidden="true">
              {Array.from({ length: 6 }, (_, posicao) => (
                <div key={posicao} className="home-page__skeleton" />
              ))}
            </div>
          </div>
        ) : erro ? (
          <div className="home-page__empty" role="alert">
            <p>{erro}</p>
            <button type="button" onClick={() => buscar(consulta.termo)}>Tentar novamente</button>
          </div>
        ) : livrosVisiveis.length > 0 ? (
          <BookGrid livros={livrosVisiveis} onAbrirDetalhes={onAbrirDetalhes} />
        ) : (
          <div className="home-page__empty" role="status">
            <p>{categoria ? 'Nenhum livro nesta categoria.' : 'Nenhum livro encontrado. Tente outra pesquisa.'}</p>
          </div>
        )}
      </section>
    </main>
  )
}
