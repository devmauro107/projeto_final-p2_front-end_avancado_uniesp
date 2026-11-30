
import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Livro } from '../../types/Livro/Livro';
import './Favoritos.css';

const CHAVE_FAVORITOS = 'biblioteca-favoritos';

// Recupera os favoritos salvos no navegador.
function carregarFavoritos(): Livro[] {
  const favoritosSalvos = localStorage.getItem(CHAVE_FAVORITOS);

  if (!favoritosSalvos) {
    return [];
  }

  try {
    return JSON.parse(favoritosSalvos) as Livro[];
  } catch {
    return [];
  }
}

export function Favoritos() {
  const [livros, setLivros] = useState<Livro[]>(carregarFavoritos);

  // Remove um livro da lista de favoritos.
  function removerFavorito(id: string) {
    const novaLista = livros.filter((livro) => livro.id !== id);

    setLivros(novaLista);

    localStorage.setItem(
      CHAVE_FAVORITOS,
      JSON.stringify(novaLista)
    );
  }

  return (
    <section className="favoritos-container">
      <div className="favoritos-cabecalho">
        <span className="favoritos-subtitulo">
          SUA COLEÇÃO PESSOAL
        </span>

        <h1>
          Meus Favoritos <span>♥</span>
        </h1>

        <p>
          Todos os livros que conquistaram um lugar especial na sua biblioteca.
        </p>
      </div>

      {livros.length === 0 ? (
        <div className="favoritos-vazio">
          <div className="favoritos-icone">♡</div>

          <h2>Sua lista está vazia</h2>

          <p>
            Você ainda não adicionou nenhum livro aos seus favoritos.
            Explore nossa biblioteca e salve suas próximas leituras!
          </p>

          <Link to="/" className="favoritos-botao">
            Explorar livros
          </Link>
        </div>
      ) : (
        <div className="favoritos-lista">
          {livros.map((livro) => (
            <article className="favorito-card" key={livro.id}>
              <img
                src={livro.capaUrl}
                alt={`Capa do livro ${livro.titulo}`}
                className="favorito-capa"
              />

              <div className="favorito-informacoes">
                <h2>{livro.titulo}</h2>

                <p>
                  {livro.autores?.join(', ') || 'Autor não informado'}
                </p>

                <Link
                  to={`/livro/${livro.id}`}
                  className="favorito-detalhes"
                >
                  Ver detalhes
                </Link>
              </div>

              <button
                className="favorito-remover"
                onClick={() => removerFavorito(livro.id)}
                aria-label={`Remover ${livro.titulo} dos favoritos`}
                title="Remover dos favoritos"
              >
                ♥
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
