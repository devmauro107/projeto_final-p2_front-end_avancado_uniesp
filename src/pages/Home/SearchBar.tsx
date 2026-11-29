import type { FormEvent } from 'react'
import './SearchBar.css'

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
    <form className="search-bar" role="search" onSubmit={buscar}>
      <label className="search-bar__label" htmlFor="pesquisa-livros">Pesquisar livros</label>
      <div className="search-bar__controls">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="1.8"/>
          <path d="m16 16 4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
        </svg>
        <input id="pesquisa-livros" className="search-bar__input" type="search" value={termo} onChange={(event) => onAlterar(event.target.value)} placeholder="Digite o título ou autor" maxLength={120} />
        <button className="search-bar__button" type="submit">Buscar</button>
      </div>
    </form>
  )
}
