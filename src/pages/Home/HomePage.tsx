import { useEffect, useMemo, useState } from 'react'
import { Alert, Box, Button, Chip, MenuItem, Paper, Skeleton, Stack, TextField, Typography } from '@mui/material'
import MenuBookIcon from '@mui/icons-material/MenuBook'
import { LivroService } from '../../services/LivroService'
import type { Livro } from '../../types/Livro/Livro'
import type { ResultadoBuscaLivro } from '../../types/Livro/ResultadoBuscaLivro'
import { BookGrid } from './BookGrid'
import { SearchBar } from './SearchBar'
import { categoriasDisponiveis, filtrarPorCategoria } from './livrosUtils'

type HomePageProps = {
  onAbrirDetalhes?: (id: string) => void
}

const BUSCA_INICIAL = 'literatura'
const generos = [
  { nome: 'Romance', busca: 'subject:romance' },
  { nome: 'Fantasia', busca: 'subject:fantasy' },
  { nome: 'Mistério', busca: 'subject:mystery' },
  { nome: 'Ficção científica', busca: 'subject:"science fiction"' },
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
    <Stack component="main" spacing={4}>
      <Paper component="section" aria-labelledby="titulo-home" elevation={0} sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.6fr 1fr' }, alignItems: 'center', gap: 3, p: { xs: 3, sm: 4, md: 5 }, borderRadius: 4, bgcolor: 'background.paper', border: 1, borderColor: 'divider' }}>
        <Box>
          <Typography variant="overline" color="primary" sx={{ fontWeight: 700, letterSpacing: 1.5 }}>UM UNIVERSO DE HISTÓRIAS</Typography>
          <Typography id="titulo-home" component="h1" color="primary" sx={{ fontFamily: 'Georgia, serif', fontSize: { xs: '2rem', sm: '2.8rem', md: '3.25rem' }, fontWeight: 700, lineHeight: 1.12, my: 1.5 }}>Sua próxima história começa aqui.</Typography>
          <Typography color="text.secondary" sx={{ maxWidth: 480, mb: 3 }}>Encontre livros, descubra autores e explore novos mundos a cada página.</Typography>
          <SearchBar termo={texto} onAlterar={setTexto} onBuscar={buscar} />
        </Box>
        <Box aria-hidden="true" sx={{ display: { xs: 'none', md: 'grid' }, placeItems: 'center', minHeight: 230, position: 'relative' }}>
          <Box sx={{ width: 210, height: 210, borderRadius: '50%', bgcolor: 'background.default', position: 'absolute' }} />
          <Box sx={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <Box sx={{ width: 102, height: 150, p: 2, bgcolor: 'secondary.main', color: 'secondary.contrastText', borderRadius: '4px 10px 10px 4px', transform: 'rotate(-15deg) translateX(12px)', boxShadow: 3 }}>
              <Typography sx={{ fontFamily: 'Georgia, serif', fontWeight: 700 }}>novas histórias</Typography>
            </Box>
            <Box sx={{ width: 116, height: 174, p: 2, bgcolor: 'primary.main', color: 'primary.contrastText', borderRadius: '4px 10px 10px 4px', transform: 'rotate(9deg)', boxShadow: 4 }}>
              <MenuBookIcon sx={{ fontSize: 35, mb: 1 }} />
              <Typography sx={{ fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: '1.1rem' }}>o mundo em livros</Typography>
            </Box>
          </Box>
        </Box>
      </Paper>

      <Box component="section" aria-labelledby="titulo-generos">
        <Typography id="titulo-generos" component="h2" variant="h6" sx={{ fontWeight: 700, mb: 1.5 }}>Explore por gênero</Typography>
        <Stack direction="row" useFlexGap sx={{ flexWrap: 'wrap' }} spacing={1}>
          <Chip label="Todos" color={consulta.termo === BUSCA_INICIAL ? 'primary' : 'default'} variant={consulta.termo === BUSCA_INICIAL ? 'filled' : 'outlined'} aria-pressed={consulta.termo === BUSCA_INICIAL} onClick={() => { setTexto(''); buscar('') }} />
          {generos.map((genero) => (
            <Chip key={genero.nome} label={genero.nome} color={consulta.termo === genero.busca ? 'primary' : 'default'} variant={consulta.termo === genero.busca ? 'filled' : 'outlined'} aria-pressed={consulta.termo === genero.busca} onClick={() => { setTexto(''); buscar(genero.busca, genero.nome) }} />
          ))}
        </Stack>
      </Box>

      <Box component="section" id="catalogo" aria-labelledby="titulo-livros">
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} sx={{ mb: 3, pb: 2, borderBottom: 1, borderColor: 'divider', alignItems: { xs: 'flex-start', sm: 'flex-end' }, justifyContent: 'space-between' }}>
          <Box>
            <Typography variant="overline" color="primary" sx={{ fontWeight: 700 }}>CATÁLOGO DE LEITURA</Typography>
            <Typography id="titulo-livros" component="h2" variant="h4" color="primary" sx={{ overflowWrap: 'anywhere' }}>{consulta.titulo}</Typography>
            <Typography variant="body2" color="text.secondary">Escolha um livro para conhecer mais sobre a obra.</Typography>
          </Box>
          {!carregando && !erro && <Typography variant="body2" color="text.secondary">{livrosVisiveis.length} {livrosVisiveis.length === 1 ? 'livro' : 'livros'}</Typography>}
        </Stack>

        {!carregando && !erro && categorias.length > 0 && (
          <TextField select size="small" label="Filtrar categoria" value={categoria} onChange={(evento) => setCategoria(evento.target.value)} sx={{ width: { xs: '100%', sm: 280 }, mb: 3, bgcolor: 'background.paper' }} slotProps={{ inputLabel: { shrink: true }, select: { displayEmpty: true } }}>
            <MenuItem value="">Todas as categorias</MenuItem>
            {categorias.map((nome) => <MenuItem value={nome} key={nome}>{nome}</MenuItem>)}
          </TextField>
        )}

        {carregando ? (
          <Box role="status" aria-live="polite">
            <Typography color="text.secondary" sx={{ mb: 2 }}>Buscando livros...</Typography>
            <Box aria-hidden="true" sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2,minmax(0,1fr))', sm: 'repeat(auto-fill,minmax(180px,1fr))' }, gap: 2 }}>
              {Array.from({ length: 6 }, (_, i) => <Skeleton key={i} variant="rounded" height={310} />)}
            </Box>
          </Box>
        ) : erro ? (
          <Alert severity="warning" action={<Button color="inherit" size="small" onClick={() => buscar(consulta.termo, consulta.titulo)}>Tentar novamente</Button>} sx={{ alignItems: 'center', flexWrap: 'wrap' }}>
            <Typography component="h3" sx={{ fontWeight: 700 }}>{limite ? 'O catálogo está temporariamente indisponível' : 'Não foi possível carregar os livros'}</Typography>
            {limite ? 'O Google Books atingiu o limite de consultas. Tente novamente mais tarde.' : erro}
          </Alert>
        ) : livrosVisiveis.length ? (
          <BookGrid livros={livrosVisiveis} onAbrirDetalhes={onAbrirDetalhes} />
        ) : (
          <Paper role="status" variant="outlined" sx={{ p: 4, textAlign: 'center' }}>
            <Typography component="h3" variant="h6">Nenhum livro encontrado</Typography>
            <Typography color="text.secondary" sx={{ my: 1 }}>{categoria ? 'Experimente selecionar outra categoria.' : 'Tente pesquisar por outro título ou autor.'}</Typography>
            <Button onClick={() => { if (categoria) setCategoria(''); else { setTexto(''); buscar('') } }}>Ver todos os livros</Button>
          </Paper>
        )}
      </Box>
    </Stack>
  )
}
