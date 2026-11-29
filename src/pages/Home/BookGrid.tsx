import { Box } from '@mui/material'
import type { Livro } from '../../types/Livro/Livro'
import { BookCard } from '../../components/BookCard'

type BookGridProps = {
  livros: Livro[]
  onAbrirDetalhes?: (id: string) => void
}

export function BookGrid({ livros, onAbrirDetalhes }: BookGridProps) {
  return (
    <Box component="ul" aria-label="Livros" sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2,minmax(0,1fr))', sm: 'repeat(auto-fill,minmax(180px,1fr))' }, gap: { xs: 1.5, sm: 2.5 }, m: 0, p: 0, listStyle: 'none' }}>
      {livros.map((livro) => (
        <Box component="li" key={livro.id} sx={{ minWidth: 0 }}>
          <BookCard livro={livro} onAbrirDetalhes={onAbrirDetalhes} />
        </Box>
      ))}
    </Box>
  )
}
