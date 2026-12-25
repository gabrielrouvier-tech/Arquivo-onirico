
import { useNavigate, useParams } from 'react-router-dom'
import { Ornamento } from '../componentes/Ornamento'
import { SIMBOLOS } from '../dados'

const ROTULO_DOMINIO: Record<string, string> = {
  celeste: 'Celeste',
  aquatico: 'Aquático',
  terrestre: 'Terrestre',
  arquitetonico: 'Arquitetônico',
  corporal: 'Corporal',
  abstrato: 'Abstrato',
}

export function DetalheSimbolo() {
  const { id } = useParams()
  const navegar = useNavigate()

  const simbolo = SIMBOLOS.find((s) => s.id === id)

  if (!simbolo) {
    return (
      <section className="vazio">
        <p>Este símbolo não foi encontrado no Atlas.</p>
        <button
          type="button"
          className="btn-principal"
          onClick={() => navegar('/atlas')}
        >
          Voltar ao Atlas
        </button>
      </section>
    )
  }

  return (
    <>
      <div style={{ marginBottom: '3rem' }}>
        <button
          type="button"
          className="btn-voltar"
          onClick={() => navegar('/atlas')}
        >
          ← Voltar ao Atlas
        </button>
      </div>

      <section className="visao-cab">
        <span className="antetitulo">
          {ROTULO_DOMINIO[simbolo.dominio]}
        </span>

        <h1>{simbolo.nome}</h1>

        <p className="subtitulo">
          {simbolo.significados.join(' · ')}
        </p>
      </section>

      <article className="atlas-detalhe">
        <span className="antetitulo">01 — Nota do catálogo</span>
        <p>{simbolo.nota}</p>
      </article>

      <Ornamento />
    </>
  )
}
