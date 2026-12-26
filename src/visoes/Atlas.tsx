
import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Ornamento } from '../componentes/Ornamento'
import { SIMBOLOS, SONHOS } from '../dados'
import { carregarSonhosPublicosSupabase } from '../sonhosSupabase'
import type { Sonho } from '../tipos'

const ROTULO_DOMINIO: Record<string, string> = {
  celeste: 'Domínio celeste',
  aquatico: 'Domínio aquático',
  terrestre: 'Domínio terrestre',
  arquitetonico: 'Domínio arquitetônico',
  corporal: 'Domínio corporal',
  abstrato: 'Domínio abstrato',
}

export function Atlas() {
  const navegar = useNavigate()

  const [sonhos, setSonhos] = useState<Sonho[]>(
    () => SONHOS.filter((sonho) => sonho.visibilidade === 'publico'),
  )
  const [carregando, setCarregando] = useState(true)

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
        // Mantém os sonhos públicos de demonstração disponíveis.
      } finally {
        if (ativo) setCarregando(false)
      }
    }

    carregar()

    return () => {
      ativo = false
    }
  }, [])
const usosPorSimbolo = useMemo(() => {
  const mapa = new Map<string, number>()

  for (const sonho of sonhos) {
    const idsReconhecidos = new Set(
      sonho.simbolos
        .map((valor) => {
          const busca = valor.trim().toLocaleLowerCase('pt-BR')

          return SIMBOLOS.find(
            (simbolo) =>
              simbolo.id.toLocaleLowerCase('pt-BR') === busca ||
              simbolo.nome.toLocaleLowerCase('pt-BR') === busca,
          )?.id
        })
        .filter((id): id is string => Boolean(id)),
    )

    for (const id of idsReconhecidos) {
      mapa.set(id, (mapa.get(id) ?? 0) + 1)
    }
  }

  return mapa
}, [sonhos])

  const recorrentes = useMemo(
    () =>
      [...SIMBOLOS]
        .map((simbolo) => ({
          simbolo,
          usos: usosPorSimbolo.get(simbolo.id) ?? 0,
        }))
        .filter((item) => item.usos > 0)
        .sort(
          (a, b) =>
            b.usos - a.usos ||
            a.simbolo.nome.localeCompare(b.simbolo.nome),
        )
        .slice(0, 3),
    [usosPorSimbolo],
  )

  const associacoes = useMemo(() => {
  const mapa = new Map<string, number>()

  for (const sonho of sonhos) {
    const ids = [
      ...new Set(
        sonho.simbolos
          .map((valor) => {
            const busca = valor.trim().toLocaleLowerCase('pt-BR')

            return SIMBOLOS.find(
              (simbolo) =>
                simbolo.id.toLocaleLowerCase('pt-BR') === busca ||
                simbolo.nome.toLocaleLowerCase('pt-BR') === busca,
            )?.id
          })
          .filter((id): id is string => Boolean(id)),
      ),
    ]

    for (let i = 0; i < ids.length; i++) {
      for (let j = i + 1; j < ids.length; j++) {
        const chave = [ids[i], ids[j]].sort().join('|')
        mapa.set(chave, (mapa.get(chave) ?? 0) + 1)
      }
    }
  }

  return [...mapa.entries()]
    .map(([chave, quantidade]) => {
      const [idA, idB] = chave.split('|')

      return {
        simboloA: SIMBOLOS.find((s) => s.id === idA),
        simboloB: SIMBOLOS.find((s) => s.id === idB),
        quantidade,
      }
    })
    .filter((item) => item.simboloA && item.simboloB)
    .sort((a, b) => b.quantidade - a.quantidade)
    .slice(0, 4)
}, [sonhos])

  const dominios = useMemo(() => {
    const grupos = new Map<string, typeof SIMBOLOS>()

    for (const simbolo of SIMBOLOS) {
      const lista = grupos.get(simbolo.dominio) ?? []
      lista.push(simbolo)
      grupos.set(simbolo.dominio, lista)
    }

    for (const lista of grupos.values()) {
      lista.sort(
        (a, b) =>
          (usosPorSimbolo.get(b.id) ?? 0) -
            (usosPorSimbolo.get(a.id) ?? 0) ||
          a.nome.localeCompare(b.nome),
      )
    }

    return [...grupos.entries()]
  }, [usosPorSimbolo])

  return (
    <>
      <section className="visao-cab">
        <span className="antetitulo">Enciclopédia de símbolos</span>
        <h1>Atlas</h1>
        <p className="subtitulo">
          Um repertório de imagens, símbolos e correspondências
          presentes na experiência onírica.
        </p>
      </section>

      <div className="atlas-observatorio">
        <section className="atlas-painel">
          <h2>Símbolos recorrentes</h2>
          <p className="atlas-introducao">
            Imagens que reaparecem nos relatos do Arquivo.
          </p>

          {recorrentes.length > 0 ? (
            <div className="atlas-destaques">
              {recorrentes.map(({ simbolo, usos }, indice) => (
                <button
                  type="button"
                  className="atlas-destaque"
                  key={simbolo.id}
                  onClick={() => navegar(`/atlas/${simbolo.id}`)}
                >
                  <span className="atlas-posicao">
                    {String(indice + 1).padStart(2, '0')}
                  </span>
                  <span className="atlas-destaque-nome">
                    {simbolo.nome}
                  </span>
                  <span className="atlas-destaque-usos">
                    {carregando ? '...' : usos}{' '}
                    {usos === 1 ? 'sonho' : 'sonhos'}
                  </span>
                  <span className="atlas-destaque-seta">↗</span>
                </button>
              ))}
            </div>
          ) : (
            <p className="atlas-vazio">
              As recorrências aparecerão conforme novos sonhos forem reunidos.
            </p>
          )}
        </section>

        <section className="atlas-painel">
          <h2>Correspondências simbólicas</h2>
          <p className="atlas-introducao">
            Símbolos que compartilham um mesmo relato.
          </p>

          {associacoes.length > 0 ? (
            <div className="atlas-pares">
              {associacoes.map(({ simboloA, simboloB, quantidade }) => (
                <div
                  className="atlas-par"
                  key={`${simboloA!.id}-${simboloB!.id}`}
                >
                  <div className="atlas-par-simbolos">
                    <button
                      type="button"
                      onClick={() => navegar(`/atlas/${simboloA!.id}`)}
                    >
                      {simboloA!.nome}
                    </button>
                    <span>+</span>
                    <button
                      type="button"
                      onClick={() => navegar(`/atlas/${simboloB!.id}`)}
                    >
                      {simboloB!.nome}
                    </button>
                  </div>
                  <span className="atlas-fonte">
                    {quantidade}{' '}
                    {quantidade === 1
                      ? 'sonho em comum'
                      : 'sonhos em comum'}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="atlas-vazio">
              As correspondências serão formadas a partir dos símbolos
              presentes nos relatos.
            </p>
          )}
        </section>
      </div>

      <section className="atlas-catalogo">
        <h2>Domínios simbólicos</h2>
        <p className="atlas-introducao">
          Classificação das imagens por domínio.
        </p>

        <div className="dominios">
          {dominios.map(([dominio, simbolos]) => (
            <section key={dominio} className="dominio-bloco">
              <h2>{ROTULO_DOMINIO[dominio] ?? dominio}</h2>

              <div className="atlas-grade">
                {simbolos.map((simbolo) => {
                  const usos = usosPorSimbolo.get(simbolo.id) ?? 0

                  return (
                    <button
                      key={simbolo.id}
                      type="button"
                      className="atlas-carta"
                      onClick={() => navegar(`/atlas/${simbolo.id}`)}
                    >
                      <h3>{simbolo.nome}</h3>

                      <span className="atlas-usos">
                        {carregando ? '...' : usos}{' '}
                        {usos === 1
                          ? 'sonho registrado'
                          : 'sonhos registrados'}
                      </span>

                      <div className="atlas-significados">
                        {simbolo.significados.map((item) => (
                          <em key={item}>{item}</em>
                        ))}
                      </div>

                      <p className="atlas-nota">{simbolo.nota}</p>

                      <span className="atlas-acessar">
                        Explorar símbolo →
                      </span>
                    </button>
                  )
                })}
              </div>
            </section>
          ))}
        </div>
      </section>

      <Ornamento />
    </>
  )
}
