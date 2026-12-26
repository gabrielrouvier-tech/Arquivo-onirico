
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
    () =>
      sonhos.filter((sonho) =>
        sonho.simbolos.some((valor) => {
          const busca = valor.trim().toLocaleLowerCase('pt-BR')

          return (
            busca === id?.toLocaleLowerCase('pt-BR') ||
            busca === simbolo?.nome.toLocaleLowerCase('pt-BR')
          )
        }),
      ),
    [sonhos, id, simbolo],
  )

  const associacoes = useMemo(() => {
    const contagem = new Map<string, number>()

    for (const sonho of sonhosRelacionados) {
      const ids = [
        ...new Set(
          sonho.simbolos
            .map((valor) => {
              const busca = valor.trim().toLocaleLowerCase('pt-BR')

              return SIMBOLOS.find(
                (s) =>
                  s.id.toLocaleLowerCase('pt-BR') === busca ||
                  s.nome.toLocaleLowerCase('pt-BR') === busca,
              )?.id
            })
            .filter((valor): valor is string => Boolean(valor)),
        ),
      ]

      for (const outroId of ids) {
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
          {ROTULO_DOMINIO[simbolo.dominio] ?? simbolo.dominio}
        </span>
        <h1>{simbolo.nome}</h1>
        <p className="subtitulo">
          {simbolo.significados.join(' · ')}
        </p>
      </section>

      <div className="atlas-conteudo">

        {/* 01 — Nota do catálogo */}
        <article className="atlas-detalhe">
          <span className="antetitulo">01 — Nota do catálogo</span>
          <p>{simbolo.nota}</p>
        </article>

        {/* 02 — Matrizes simbólicas */}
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
                <span className="antetitulo">
                  Possibilidade de leitura
                </span>
                <p>{matriz.leitura}</p>
                <span className="atlas-fonte">
                  Fonte: {matriz.fonte}
                </span>
              </article>
            ))}
          </section>
        )}

        {/* 03 — Perspectivas */}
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

        {/* 04 — Anatomia da imagem */}
        {simbolo.anatomia && simbolo.anatomia.length > 0 && (
          <section className="atlas-secao">
            <span className="antetitulo">04 — Anatomia da imagem</span>
            <h2>Elementos e manifestações</h2>
            <p className="atlas-introducao">
              As partes que compõem a imagem e modificam sua presença
              na experiência onírica.
            </p>

            {simbolo.anatomia.map((item) => (
              <article className="atlas-detalhe" key={item.elemento}>
                <h3>{item.elemento}</h3>
                <p>{item.descricao}</p>
              </article>
            ))}
          </section>
        )}

        {/* 05 — Polaridades */}
        {simbolo.polaridades && simbolo.polaridades.length > 0 && (
          <section className="atlas-secao">
            <span className="antetitulo">05 — Polaridades</span>
            <h2>Tensões presentes na imagem</h2>

            <div className="atlas-polaridades">
              {simbolo.polaridades.map((polaridade) => (
                <span key={polaridade}>{polaridade}</span>
              ))}
            </div>
          </section>
        )}

        {/* 06 — Investigações */}
        {simbolo.investigacoes &&
          simbolo.investigacoes.length > 0 && (
            <section className="atlas-secao">
              <span className="antetitulo">06 — Investigações</span>
              <h2>Perguntas para explorar a imagem</h2>
              <p className="atlas-introducao">
                Não são respostas prontas. São caminhos de observação
                para quem deseja investigar a própria experiência.
              </p>

              {simbolo.investigacoes.map((item, index) => (
                <article
                  className="atlas-detalhe"
                  key={item.pergunta}
                >
                  <span className="atlas-usos">
                    QUESTÃO {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3>{item.pergunta}</h3>
                  {item.orientacao && <p>{item.orientacao}</p>}
                </article>
              ))}
            </section>
          )}

        {/* 07 — Relações simbólicas */}
        {simbolo.relacoes && simbolo.relacoes.length > 0 && (
          <section className="atlas-secao">
            <span className="antetitulo">07 — Relações simbólicas</span>
            <h2>Imagens em diálogo</h2>
            <p className="atlas-introducao">
              Relações editoriais entre símbolos. Cada conexão
              apresenta uma possibilidade de aproximação, não uma
              equivalência de significados.
            </p>

            {simbolo.relacoes.map((relacao) => {
              const relacionado = SIMBOLOS.find(
                (s) => s.id === relacao.simboloId,
              )

              return (
                <article
                  className="atlas-detalhe"
                  key={relacao.simboloId}
                >
                  <span className="atlas-usos">
                    {relacao.natureza}
                  </span>

                  <h3>
                    {relacionado
                      ? relacionado.nome
                      : relacao.simboloId}
                  </h3>

                  <p>{relacao.descricao}</p>

                  {relacionado && (
                    <button
                      type="button"
                      className="btn-voltar"
                      onClick={() =>
                        navegar(`/atlas/${relacionado.id}`)
                      }
                    >
                      Explorar {relacionado.nome} →
                    </button>
                  )}
                </article>
              )
            })}
          </section>
        )}

        {/* 08 — Referências */}
        {simbolo.referencias &&
          simbolo.referencias.length > 0 && (
            <section className="atlas-secao">
              <span className="antetitulo">08 — Referências</span>
              <h2>Bibliografia e fontes</h2>

              {simbolo.referencias.map((referencia, index) => (
                <article
                  className="atlas-detalhe"
                  key={`${referencia.autor}-${referencia.obra}-${index}`}
                >
                  <h3>{referencia.obra}</h3>
                  <p>{referencia.autor}</p>

                  {referencia.contexto && (
                    <p>{referencia.contexto}</p>
                  )}

                  {referencia.link && (
                    <a
                      href={referencia.link}
                      target="_blank"
                      rel="noreferrer"
                      className="atlas-fonte"
                    >
                      Consultar referência ↗
                    </a>
                  )}
                </article>
              ))}
            </section>
          )}

        {/* 09 — Presença no Arquivo */}
        <section className="atlas-secao">
          <span className="antetitulo">09 — Presença no Arquivo</span>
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
                Não foi possível atualizar os dados do Arquivo.
                Exibindo os registros de referência disponíveis.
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
                      {quantidade === 1
                        ? 'sonho em comum'
                        : 'sonhos em comum'}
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
