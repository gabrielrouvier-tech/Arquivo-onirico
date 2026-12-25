
import { useNavigate, useParams } from 'react-router-dom'
import { Ornamento } from '../componentes/Ornamento'
import { SIMBOLOS } from '../dados'

const ROTULO_DOMINIO: Record<string, string> = {
  celeste: 'Domínio celeste',
  aquatico: 'Domínio aquático',
  terrestre: 'Domínio terrestre',
  arquitetonico: 'Domínio arquitetônico',
  corporal: 'Domínio corporal',
  abstrato: 'Domínio abstrato',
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
      <button
        type="button"
        className="btn-voltar"
        onClick={() => navegar('/atlas')}
      >
        ← Voltar ao Atlas
      </button>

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

        <div className="atlas-significados">
          {simbolo.significados.map((item) => (
            <em key={item}>{item}</em>
          ))}
        </div>
      </article>

      <Ornamento />
    </>
  )
}
