
import { useEffect, useState } from 'react'
import type { Livro } from '../../types/Livro/Livro'
import { useLivro } from './UseLivro.ts'
import { Spinner } from '../../Componentes/Spinner/Spinner'
import './Details.css'

/**
 * Componente da Tela de Detalhes do Livro.
 *
 * Atende aos requisitos da 2ª Avaliação de Frontend Avançado (UNIESP):
 * - Exibição completa de capa ampliada, sinopse, autores, editora, ano, páginas e ISBN.
 * - Gerenciamento robusto de estados de carregamento (loading), erro de rede/cota e sucesso.
 * - Layout responsivo adaptável para celulares, tablets e desktops (Details.css).
 * - Implementação desacoplada da função carregarLivro por ID.
 *
 * @author Mauro Sérgio
 * @param {DetailsProps} props - Propriedades da tela, incluindo o idLivro opcional.
 * @returns {JSX.Element} Interface estruturada com os detalhes da obra literária.
 */
interface DetailsProps {
    idLivro?: string
}

/**
 * Extrai só o ano de datas como "2019-05-14" ou "2019".
 */
function extrairAno(data?: string): string {
    return data?.slice(0, 4) || 'Ano não informado'
}

/**
 * Remove tags HTML da sinopse. O DOMParser extrai só o texto, sem executar scripts.
 */
function removerTags(html: string): string {
    return new DOMParser().parseFromString(html, 'text/html').body.textContent ?? ''
}

/**
 * Tela de detalhes do livro.
 * Exibe capa, autores, editora, ano, páginas, ISBN e sinopse,
 * tratando os estados de carregamento, erro e sucesso.
 * A busca dos dados fica no hook useLivro.
 */
export function Details({ idLivro }: DetailsProps) {
    const { livro, carregando, erro, tentarNovamente } = useLivro(idLivro)

    // Controla se o livro atual já está salvo nos favoritos.
    const [favoritado, setFavoritado] = useState<boolean>(false)

    // Verifica se o livro carregado já está salvo na lista de favoritos.
    useEffect(() => {
        if (!livro) {
            setFavoritado(false)
            return
        }

        const favoritosSalvos = localStorage.getItem('biblioteca-favoritos')

        if (favoritosSalvos) {
            try {
                const favoritos: Livro[] = JSON.parse(favoritosSalvos)

                setFavoritado(
                    favoritos.some((item) => item.id === livro.id)
                )
            } catch {
                setFavoritado(false)
            }
        } else {
            setFavoritado(false)
        }
    }, [livro])

    // Adiciona o livro aos favoritos ou remove caso ele já esteja salvo.
    function alternarFavorito() {
        if (!livro) return

        const favoritosSalvos = localStorage.getItem('biblioteca-favoritos')

        let favoritos: Livro[] = []

        // Recupera os livros que já estão armazenados no navegador.
        if (favoritosSalvos) {
            try {
                favoritos = JSON.parse(favoritosSalvos)
            } catch {
                favoritos = []
            }
        }

        let novaLista: Livro[]

        // Remove o livro caso ele já esteja na lista.
        if (favoritado) {
            novaLista = favoritos.filter((item) => item.id !== livro.id)
        } else {
            // Adiciona o livro à lista caso ainda não esteja salvo.
            novaLista = [
                ...favoritos.filter((item) => item.id !== livro.id),
                livro
            ]
        }

        // Salva a lista atualizada no armazenamento local do navegador.
        localStorage.setItem(
            'biblioteca-favoritos',
            JSON.stringify(novaLista)
        )

        // Atualiza o estado visual do botão.
        setFavoritado(!favoritado)
    }

    if (carregando) {
        return <Spinner mensagem="Carregando detalhes do livro..." />
    }

    if (erro || !livro) {
        return (
            <div className="detalhes-alerta detalhes-erro" role="alert">
                <p>{erro || 'Livro não encontrado.'}</p>
                {idLivro && (
                    <div className="detalhes-acoes">
                        <button type="button" onClick={tentarNovamente}>
                            Tentar novamente
                        </button>
                    </div>
                )}
            </div>
        )
    }

    /**
     * Exibe os detalhes do livro.
     */
    return (
        <div className="detalhes-container">
            <div className="detalhes-header">
                {livro.capaUrl ? (
                    <img
                        src={livro.capaUrl}
                        alt={`Capa do livro ${livro.titulo}`}
                        className="detalhes-capa"
                    />
                ) : (
                    <div
                        className="detalhes-capa detalhes-capa-vazia"
                        role="img"
                        aria-label="Capa indisponível"
                    >
                        Sem capa
                    </div>
                )}

                <div className="detalhes-info">
                    <h1 className="detalhes-titulo">{livro.titulo}</h1>

                    {/* Botão para adicionar ou remover o livro dos favoritos. */}
                    <button
                        className={`botao-favorito ${favoritado ? 'ativo' : ''}`}
                        onClick={alternarFavorito}
                        aria-pressed={favoritado}
                    >
                        {favoritado
                            ? '♥ Remover dos favoritos'
                            : '♡ Adicionar aos favoritos'}
                    </button>

                    <p className="detalhes-autores">
                        {livro.autores?.length
                            ? livro.autores.join(', ')
                            : 'Autor não informado'}
                    </p>

                    <div className="detalhes-metadados">
                        <span className="badge">
                            Editora: {livro.editora || 'Não informada'}
                        </span>
                        <span className="badge">
                            Ano: {extrairAno(livro.dataPublicacao)}
                        </span>
                        <span className="badge">
                            Páginas: {livro.numeroPaginas ?? '—'}
                        </span>
                        <span className="badge">
                            ISBN: {livro.isbn || '—'}
                        </span>
                    </div>
                </div>
            </div>

            <section className="detalhes-sinopse-secao">
                <h2 className="detalhes-sinopse-titulo">Sinopse</h2>
                <p className="detalhes-sinopse-texto">
                    {livro.descricao
                        ? removerTags(livro.descricao)
                        : 'Sinopse não disponível.'}
                </p>
            </section>
        </div>
    )
}
