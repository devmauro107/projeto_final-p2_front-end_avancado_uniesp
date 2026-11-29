import type { Livro } from '../../types/Livro/Livro'

export function categoriasDisponiveis(livros: Livro[]): string[] {
  const categorias = new Map<string, string>()

  for (const livro of livros) {
    for (const categoria of livro.categorias ?? []) {
      const nome = categoria.trim()
      if (nome && !categorias.has(nome.toLocaleLowerCase('pt-BR'))) {
        categorias.set(nome.toLocaleLowerCase('pt-BR'), nome)
      }
    }
  }

  return Array.from(categorias.values()).sort((a, b) => a.localeCompare(b, 'pt-BR'))
}

export function filtrarPorCategoria(livros: Livro[], categoria: string): Livro[] {
  if (!categoria) return livros

  return livros.filter((livro) =>
    livro.categorias?.some((nome) =>
      nome.toLocaleLowerCase('pt-BR') === categoria.toLocaleLowerCase('pt-BR')
    ) ?? false
  )
}
