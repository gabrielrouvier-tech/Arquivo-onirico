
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

      <div className="atlas-conteudo">
        <article className="atlas-detalhe">
          <span className="antetitulo">01 — Nota do catálogo</span>
          <p>{simbolo.nota}</p>
        </article>

        {simbolo.matrizes && simbolo.matrizes.length > 0 && (
          <section className="atlas-secao">
            <span className="antetitulo">02 — Matrizes simbólicas</span>
            <h2>O símbolo em diferentes tradições</h2>

            {simbolo.matrizes.map((matriz, index) => (
              <article className="atlas-detalhe" key={matriz.titulo}>
                <span className="atlas-usos">
                  MATRIZ {String(index + 1).padStart(2, '0')}
                </span>
                <h3>{matriz.titulo}</h3>
                <p>{matriz.contexto}</p>

                <span className="antetitulo">Possibilidade de leitura</span>
                <p>{matriz.leitura}</p>

                <span className="atlas-fonte">
                  Fonte: {matriz.fonte}
                </span>
              </article>
            ))}
          </section>
        )}

        {simbolo.perspectivas && simbolo.perspectivas.length > 0 && (
          <section className="atlas-secao">
            <span className="antetitulo">03 — Perspectivas</span>
            <h2>Modos de investigar o símbolo</h2>

            {simbolo.perspectivas.map((perspectiva) => (
              <article
                className="atlas-detalhe"
                key={perspectiva.abordagem}
              >
                <h3>{perspectiva.abordagem}</h3>
                <p>{perspectiva.texto}</p>
              </article>
            ))}
          </section>
        )}

        {simbolo.polaridades && simbolo.polaridades.length > 0 && (
          <section className="atlas-secao">
            <span className="antetitulo">04 — Polaridades</span>
            <h2>Tensões presentes na imagem</h2>

            <div className="atlas-polaridades">
              {simbolo.polaridades.map((polaridade) => (
                <span key={polaridade}>{polaridade}</span>
              ))}
            </div>
          </section>
        )}
      </div>

      <Ornamento />
    </>
  )
}
