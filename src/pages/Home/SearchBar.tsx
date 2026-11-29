import type { FormEvent } from 'react'
import { Button, Stack, TextField } from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'

type SearchBarProps = {
  termo: string
  onAlterar: (termo: string) => void
  onBuscar: (termo: string) => void
}

export function SearchBar({ termo, onAlterar, onBuscar }: SearchBarProps) {
  function buscar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    onBuscar(termo.trim())
  }

  return (
    <Stack component="form" role="search" direction={{ xs: 'column', sm: 'row' }} spacing={1} onSubmit={buscar} sx={{ maxWidth: 560 }}>
      <TextField fullWidth size="small" id="pesquisa-livros" label="Pesquisar livros" type="search" value={termo} onChange={(event) => onAlterar(event.target.value)} placeholder="Digite o título ou autor" slotProps={{ htmlInput: { maxLength: 120 } }} />
      <Button type="submit" variant="contained" startIcon={<SearchIcon />}>Buscar</Button>
    </Stack>
  )
}
