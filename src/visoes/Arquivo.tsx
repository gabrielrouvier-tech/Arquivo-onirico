
import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Ornamento } from '../componentes/Ornamento'
import { CartaoSonho } from '../componentes/CartaoSonho'
import { SIMBOLOS, SONHOS } from '../dados'
import { carregarSonhosProprios } from '../dadosLocal'
import type { Sonho } from '../tipos'
import { carregarSonhosPublicosSupabase } from '../sonhosSupabase'

export function Arquivo() {
  const navegar = useNavigate()
  const [busca, setBusca] = useState('')
  const [sonhosRemotos, setSonhosRemotos] = useState<Sonho[]>([])

  useEffect(() => {
    carregarSonhosPublicosSupabase()
      .then(setSonhosRemotos)
      .catch((erro) => console.error('Erro ao carregar sonhos:', erro))
  }, [])

  const sonhos = useMemo<Sonho[]>(() => {
    return [...SONHOS, ...carregarSonhosProprios(), ...sonhosRemotos]
  }, [sonhosRemotos])

  const visiveis = useMemo(() => {
    let lista = sonhos.filter((s) => s.visibilidade === 'publico')

    const q = busca.trim().toLowerCase()

    if (q) {
      lista = lista.filter((s) => {
        const encontrouTexto =
          s.titulo.toLowerCase().includes(q) ||
          s.relato.toLowerCase().includes(q) ||
          s.autor.toLowerCase().includes(q) ||
          s.emocoes.some((e) => e.toLowerCase().includes(q)) ||
          s.personagens.some((p) => p.nome.toLowerCase().includes(q)) ||
          s.cenarios.some((c) => c.toLowerCase().includes(q))

        const encontrouSimbolo = s.simbolos.some((id) => {
          const simbolo = SIMBOLOS.find((item) => item.id === id)
          return (simbolo?.nome ?? id).toLowerCase().includes(q)
        })

        return encontrouTexto || encontrouSimbolo
      })
    }

    return [...lista].sort((a, b) => b.data.localeCompare(a.data))
  }, [sonhos, busca])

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

      <section className="arquivo-busca">
        <label className="arquivo-busca-rotulo" htmlFor="busca-arquivo">
          Buscar no Arquivo
        </label>
        <div className="arquivo-busca-campo">
          <span aria-hidden="true">⌕</span>
          <input
            id="busca-arquivo"
            type="search"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Palavra, símbolo ou pseudônimo..."
            aria-label="Buscar por palavra, símbolo ou pseudônimo"
          />
        </div>
      </section>

      <section className="arquivo-listagem">
        <div className="arquivo-listagem-cabecalho">
          <h2>Sonhos compartilhados</h2>
          <span>{visiveis.length}</span>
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
      </section>

      <Ornamento />
    </>
  )
}
