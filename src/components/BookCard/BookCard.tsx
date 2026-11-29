import { useState } from 'react'
import { Box, Button, Card, CardContent, Typography } from '@mui/material'
import MenuBookIcon from '@mui/icons-material/MenuBook'
import { Link } from 'react-router-dom'
import type { Livro } from '../../types/Livro/Livro'

export type BookCardLivro = Pick<Livro, 'id' | 'titulo' | 'autores' | 'capaUrl'>

type BookCardProps = {
  livro: BookCardLivro
  onAbrirDetalhes?: (id: string) => void
}

export function BookCard({ livro, onAbrirDetalhes }: BookCardProps) {
  const [urlComErro, setUrlComErro] = useState<string | null>(null)
  const capaDisponivel = Boolean(livro.capaUrl && livro.capaUrl !== urlComErro)
  const autores = livro.autores.length ? livro.autores.join(', ') : 'Autor não informado'
  const label = 'Ver detalhes do livro ' + livro.titulo
  const estiloBotao = { mt: 'auto', fontSize: { xs: '.72rem', sm: '.85rem' }, px: 1 }

  return (
    <Card component="article" variant="outlined" sx={{ display: 'flex', flexDirection: 'column', height: '100%', transition: 'box-shadow .2s', '&:hover': { boxShadow: 3 } }}>
      <Box sx={{ display: 'grid', placeItems: 'center', height: { xs: 165, sm: 220 }, p: 2, bgcolor: 'background.default' }}>
        {capaDisponivel ? (
          <Box component="img" src={livro.capaUrl} alt={'Capa do livro ' + livro.titulo} loading="lazy" onError={() => setUrlComErro(livro.capaUrl ?? null)} sx={{ maxWidth: '100%', maxHeight: { xs: 133, sm: 188 }, objectFit: 'contain', boxShadow: 2, borderRadius: '2px 4px 4px 2px' }} />
        ) : (
          <Box role="img" aria-label="Capa não disponível" sx={{ textAlign: 'center', color: 'text.secondary' }}>
            <MenuBookIcon sx={{ fontSize: 40 }} />
            <Typography variant="caption" sx={{ display: 'block' }}>Sem capa</Typography>
          </Box>
        )}
      </Box>
      <CardContent sx={{ display: 'flex', flex: 1, flexDirection: 'column', gap: 1, p: { xs: 1.5, sm: 2 }, '&:last-child': { pb: 2 } }}>
        <Typography component="h3" title={livro.titulo} color="primary" sx={{ fontSize: '.95rem', fontWeight: 700, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', overflowWrap: 'anywhere' }}>{livro.titulo}</Typography>
        <Typography variant="body2" title={autores} color="text.secondary" sx={{ overflowWrap: 'anywhere', mb: 1 }}>{autores}</Typography>
        {onAbrirDetalhes ? (
          <Button variant="outlined" onClick={() => onAbrirDetalhes(livro.id)} aria-label={label} sx={estiloBotao}>Ver detalhes</Button>
        ) : (
          <Button variant="outlined" component={Link} to={'/livro/' + encodeURIComponent(livro.id)} aria-label={label} sx={estiloBotao}>Ver detalhes</Button>
        )}
      </CardContent>
    </Card>
  )
}
