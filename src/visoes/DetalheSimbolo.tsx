
import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Ornamento } from '../componentes/Ornamento'
import { SIMBOLOS, SONHOS } from '../dados'
import { carregarSonhosPublicosSupabase } from '../sonhosSupabase'
import type { Sonho } from '../tipos'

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

  const [sonhos, setSonhos] = useState<Sonho[]>(
    () => SONHOS.filter((sonho) => sonho.visibilidade === 'publico'),
  )
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(false)

  useEffect(() => {
    let ativo = true

    async function carregar() {
      try {
        const remotos = await carregarSonhosPublicosSupabase()

        if (ativo) {
          setSonhos([
            ...SONHOS.filter((sonho) => sonho.visibilidade === 'publico'),
            ...remotos.filter((sonho) => sonho.visibilidade === 'publico'),
          ])
        }
      } catch {
        if (ativo) setErro(true)
      } finally {
        if (ativo) setCarregando(false)
      }
    }

    carregar()

    return () => {
      ativo = false
    }
  }, [])

  const sonhosRelacionados = useMemo(
    () => sonhos.filter((sonho) => sonho.simbolos.includes(id ?? '')),
    [sonhos, id],
  )

  const associacoes = useMemo(() => {
    const contagem = new Map<string, number>()

    for (const sonho of sonhosRelacionados) {
      for (const outroId of new Set(sonho.simbolos)) {
        if (outroId !== id) {
          contagem.set(outroId, (contagem.get(outroId) ?? 0) + 1)
        }
      }
    }

    return [...contagem.entries()]
      .map(([simboloId, quantidade]) => ({
        simbolo: SIMBOLOS.find((s) => s.id === simboloId),
        quantidade,
      }))
      .filter((item) => item.simbolo)
      .sort((a, b) => b.quantidade - a.quantidade)
  }, [sonhosRelacionados, id])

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

        <section className="atlas-secao">
          <span className="antetitulo">05 — Presença no Arquivo</span>
          <h2>O símbolo nos sonhos coletivos</h2>

          <div className="atlas-detalhe">
            <span className="atlas-usos">RECORRÊNCIA</span>
            <p className="atlas-contagem">
              {carregando ? '...' : sonhosRelacionados.length}
            </p>
            <p>
              {sonhosRelacionados.length === 1
                ? 'sonho público registrado com este símbolo.'
                : 'sonhos públicos registrados com este símbolo.'}
            </p>
            {erro && (
              <span className="atlas-fonte">
                Não foi possível atualizar os dados do Arquivo. Exibindo os
                registros de referência disponíveis.
              </span>
            )}
          </div>

          <div className="atlas-detalhe">
            <span className="atlas-usos">SÍMBOLOS ASSOCIADOS</span>
            <h3>Imagens que aparecem em companhia</h3>

            {associacoes.length > 0 ? (
              <div className="atlas-associacoes">
                {associacoes.map(({ simbolo: associado, quantidade }) => (
                  <button
                    type="button"
                    key={associado!.id}
                    onClick={() => navegar(`/atlas/${associado!.id}`)}
                  >
                    <span>{associado!.nome}</span>
                    <span className="atlas-fonte">
                      {quantidade}{' '}
                      {quantidade === 1 ? 'sonho em comum' : 'sonhos em comum'}
                    </span>
                  </button>
                ))}
              </div>
            ) : (
              <p>
                {carregando
                  ? 'Carregando associações...'
                  : 'Ainda não há associações registradas.'}
              </p>
            )}
          </div>

          <div className="atlas-detalhe">
            <span className="atlas-usos">RELATOS RELACIONADOS</span>
            <h3>Sonhos em que esta imagem aparece</h3>

            {sonhosRelacionados.length > 0 ? (
              <div className="atlas-relatos">
                {sonhosRelacionados.map((sonho) => (
                  <button
                    type="button"
                    key={sonho.id}
                    onClick={() => navegar(`/sonho/${sonho.id}`)}
                  >
                    <strong>{sonho.titulo}</strong>
                    <span>{sonho.autor} · {sonho.data}</span>
                    <span>Ver relato →</span>
                  </button>
                ))}
              </div>
            ) : (
              <p>
                {carregando
                  ? 'Carregando relatos...'
                  : 'Nenhum sonho público relacionado encontrado.'}
              </p>
            )}
          </div>
        </section>
      </div>

      <Ornamento />
    </>
  )
}
