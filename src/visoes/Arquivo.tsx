import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Ornamento } from '../componentes/Ornamento'
import { CartaoSonho } from '../componentes/CartaoSonho'
import { SIMBOLOS, SONHOS } from '../dados'
import { carregarSonhosProprios } from '../dadosLocal'
import type { Sonho } from '../tipos'
import { carregarSonhosPublicosSupabase } from '../sonhosSupabase'

type FiltroData = 'todos' | '30d' | 'ano'
type FiltroOrdem = 'recentes' | 'antigos' | 'autor'

export function Arquivo() {
  const navegar = useNavigate()
  const [busca, setBusca] = useState('')
  const [simboloFiltro, setSimboloFiltro] = useState('todos')
  const [dataFiltro, setDataFiltro] = useState<FiltroData>('todos')
  const [ordem, setOrdem] = useState<FiltroOrdem>('recentes')

  const [sonhosRemotos, setSonhosRemotos] = useState<Sonho[]>([])

useEffect(() => {
  carregarSonhosPublicosSupabase()
    .then(setSonhosRemotos)
    .catch((erro) => console.error('Erro ao carregar sonhos:', erro))
}, [])

const sonhos = useMemo<Sonho[]>(() => {
  return [...SONHOS, ...carregarSonhosProprios(), ...sonhosRemotos]
}, [sonhosRemotos])

  const contagemPorSimbolo = useMemo(() => {
    const mapa = new Map<string, number>()
    for (const s of sonhos) {
      for (const id of s.simbolos) {
        mapa.set(id, (mapa.get(id) ?? 0) + 1)
      }
    }
    return mapa
  }, [sonhos])

  const simbolosOrdenados = useMemo(() => {
    return [...SIMBOLOS]
      .map((s) => ({ ...s, usos: contagemPorSimbolo.get(s.id) ?? 0 }))
      .sort((a, b) => b.usos - a.usos || a.nome.localeCompare(b.nome))
  }, [contagemPorSimbolo])

  const visiveis = useMemo(() => {
    const agora = Date.now()
    const corte30 = agora - 30 * 24 * 60 * 60 * 1000

    let lista = sonhos.filter((s) => s.visibilidade === 'publico')

    const q = busca.trim().toLowerCase()
    if (q) {
      lista = lista.filter(
        (s) =>
          s.titulo.toLowerCase().includes(q) ||
          s.relato.toLowerCase().includes(q) ||
          s.autor.toLowerCase().includes(q) ||
          s.emocoes.some((e) => e.toLowerCase().includes(q)) ||
          s.personagens.some((p) => p.nome.toLowerCase().includes(q)) ||
          s.cenarios.some((c) => c.toLowerCase().includes(q)),
      )
    }

    if (simboloFiltro !== 'todos') {
      lista = lista.filter((s) => s.simbolos.includes(simboloFiltro))
    }

    if (dataFiltro === '30d') {
      lista = lista.filter(
        (s) => new Date(s.data + 'T12:00:00').getTime() >= corte30,
      )
    } else if (dataFiltro === 'ano') {
      lista = lista.filter(
        (s) => s.data.startsWith(String(new Date().getFullYear())),
      )
    }

    const porData = (a: Sonho, b: Sonho) => a.data.localeCompare(b.data)
    if (ordem === 'recentes') lista = [...lista].sort((a, b) => -porData(a, b))
    else if (ordem === 'antigos') lista = [...lista].sort(porData)
    else
      lista = [...lista].sort(
        (a, b) => a.autor.localeCompare(b.autor) || -porData(a, b),
      )

    return lista
  }, [sonhos, busca, simboloFiltro, dataFiltro, ordem])

  function abrir(id: string) {
    navegar(`/sonho/${id}`)
  }

  return (
    <>
      <section className="visao-cab">
        <span className="antetitulo">Biblioteca de sonhos compartilhados</span>
        <h1>Arquivo</h1>
        <p className="subtitulo">
          Cada sonho aqui é preservado tal como foi contado — nem melhorado,
          nem encurtado.
        </p>
      </section>

      <div className="painel-busca">
        <div className="busca-linha">
          <input
            type="search"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar por palavra, pseudônimo, personagem, cenário…"
            aria-label="Buscar sonhos"
          />
        </div>
        <div className="filtros">
          <span className="filtros-rotulo">Símbolo</span>
          <button
            type="button"
            className={`filtro${simboloFiltro === 'todos' ? ' ativo' : ''}`}
            onClick={() => setSimboloFiltro('todos')}
          >
            Todos
          </button>
          {simbolosOrdenados.slice(0, 8).map((s) => (
            <button
              key={s.id}
              type="button"
              className={`filtro${simboloFiltro === s.id ? ' ativo' : ''}`}
              onClick={() =>
                setSimboloFiltro((atual) => (atual === s.id ? 'todos' : s.id))
              }
            >
              {s.nome} · {s.usos}
            </button>
          ))}
        </div>
        <div className="filtros">
          <span className="filtros-rotulo">Período</span>
          <button
            type="button"
            className={`filtro${dataFiltro === 'todos' ? ' ativo' : ''}`}
            onClick={() => setDataFiltro('todos')}
          >
            Sempre
          </button>
          <button
            type="button"
            className={`filtro${dataFiltro === '30d' ? ' ativo' : ''}`}
            onClick={() => setDataFiltro('30d')}
          >
            Últimos 30 dias
          </button>
          <button
            type="button"
            className={`filtro${dataFiltro === 'ano' ? ' ativo' : ''}`}
            onClick={() => setDataFiltro('ano')}
          >
            Este ano
          </button>
          <span className="filtros-rotulo" style={{ marginLeft: 'auto' }}>
            Ordem
          </span>
          <button
            type="button"
            className={`filtro${ordem === 'recentes' ? ' ativo' : ''}`}
            onClick={() => setOrdem('recentes')}
          >
            Recentes
          </button>
          <button
            type="button"
            className={`filtro${ordem === 'antigos' ? ' ativo' : ''}`}
            onClick={() => setOrdem('antigos')}
          >
            Antigos
          </button>
          <button
            type="button"
            className={`filtro${ordem === 'autor' ? ' ativo' : ''}`}
            onClick={() => setOrdem('autor')}
          >
            Por autor
          </button>
        </div>
      </div>

      {visiveis.length > 0 ? (
        <div className="grade-sonhos">
          {visiveis.map((s) => (
            <CartaoSonho key={s.id} sonho={s} onAbrir={abrir} />
          ))}
        </div>
      ) : (
        <p className="vazio">
          Nenhum sonho corresponde à busca. O arquivo aguarda novos relatos.
        </p>
      )}

      <Ornamento />
    </>
  )
}
