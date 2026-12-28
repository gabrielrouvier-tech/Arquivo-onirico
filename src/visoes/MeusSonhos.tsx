
import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Ornamento } from '../componentes/Ornamento'
import { CartaoSonho } from '../componentes/CartaoSonho'
import { supabase } from '../supabase'
import { SIMBOLOS } from '../dados'
import type { Sonho, QualidadeSonho } from '../tipos'

type PersonagemRegistro = {
  nome?: string
  papel?: string
}

function normalizar(valor: string) {
  return valor.trim().toLocaleLowerCase('pt-BR')
}

function obterQualidade(row: any): QualidadeSonho {
  if (
    row.qualidade === 'comum' ||
    row.qualidade === 'lucido' ||
    row.qualidade === 'projecao_astral'
  ) {
    return row.qualidade
  }

  return row.lucido === true ? 'lucido' : 'comum'
}

function contarPorSonho(
  sonhos: Sonho[],
  obterValores: (sonho: Sonho) => string[],
) {
  const contagem = new Map<string, { nome: string; quantidade: number }>()

  for (const sonho of sonhos) {
    const valores = obterValores(sonho)

    const valoresUnicos = new Set(
      valores
        .map((valor) => valor.trim())
        .filter(Boolean)
        .map(normalizar),
    )

    for (const valor of valoresUnicos) {
      const atual = contagem.get(valor)

      if (atual) {
        atual.quantidade += 1
      } else {
        const nomeOriginal = valores.find(
          (item) => normalizar(item) === valor,
        )

        contagem.set(valor, {
          nome: nomeOriginal?.trim() ?? valor,
          quantidade: 1,
        })
      }
    }
  }

  return [...contagem.values()].sort(
    (a, b) => b.quantidade - a.quantidade,
  )
}

export function MeusSonhos() {
  const navegar = useNavigate()

  const [sonhos, setSonhos] = useState<Sonho[]>([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')
  const [erroExclusao, setErroExclusao] = useState('')
  const [conectado, setConectado] = useState(false)
  const [usuarioId, setUsuarioId] = useState<string | null>(null)
  const [excluindoId, setExcluindoId] = useState<string | null>(null)

  useEffect(() => {
    let ativo = true

    async function carregar(id: string | null) {
      if (!id) {
        if (ativo) {
          setConectado(false)
          setUsuarioId(null)
          setSonhos([])
          setCarregando(false)
        }
        return
      }

      setConectado(true)
      setUsuarioId(id)
      setCarregando(true)
      setErro('')

      const { data, error } = await supabase
        .from('sonhos')
        .select('*')
        .eq('user_id', id)
        .order('data', { ascending: false })

      if (!ativo) return

      if (error) {
        setErro('Não foi possível carregar seus sonhos.')
      } else {
        setSonhos((data ?? []).map((row: any) => {
          const qualidade = obterQualidade(row)

          return {
            id: String(row.id),
            titulo: row.titulo,
            relato: row.relato,
            data: row.data,
            registradoEm:
              row.registradoEm ?? row.registradoem ?? row.created_at,
            autor: row.autor,
            visibilidade: row.visibilidade,
            emocoes: row.emocoes ?? [],
            personagens: row.personagens ?? [],
            cenarios: row.cenarios ?? [],
            simbolos: row.simbolos ?? [],
            qualidade,
            lucido: qualidade === 'lucido',
            periodo: row.periodo ?? 'indefinido',
            paralisiaSono: row.paralisia_sono ?? 'nao_sei',
          }
        }))
      }

      setCarregando(false)
    }

    supabase.auth.getSession().then(({ data }) => {
      carregar(data.session?.user.id ?? null)
    })

    const { data } = supabase.auth.onAuthStateChange(
      (_evento, sessao) => {
        carregar(sessao?.user.id ?? null)
      },
    )

    return () => {
      ativo = false
      data.subscription.unsubscribe()
    }
  }, [])

  const estatisticas = useMemo(() => {
    const simbolos = contarPorSonho(
      sonhos,
      (sonho) => sonho.simbolos ?? [],
    ).map((item) => {
      const encontrado = SIMBOLOS.find(
        (simbolo) =>
          normalizar(simbolo.id) === normalizar(item.nome) ||
          normalizar(simbolo.nome) === normalizar(item.nome),
      )

      return {
        ...item,
        nome: encontrado?.nome ?? item.nome,
        id: encontrado?.id,
      }
    })

    const cenarios = contarPorSonho(
      sonhos,
      (sonho) => sonho.cenarios ?? [],
    )

    const emocoes = contarPorSonho(
      sonhos,
      (sonho) => sonho.emocoes ?? [],
    )

    const contagemPersonagens = new Map<
      string,
      { nome: string; quantidade: number; papeis: Set<string> }
    >()

    for (const sonho of sonhos) {
      const personagens = (sonho.personagens ?? []) as PersonagemRegistro[]
      const nomesNoSonho = new Set<string>()

      for (const personagem of personagens) {
        const nome = personagem.nome?.trim()
        if (!nome) continue

        const chave = normalizar(nome)
        nomesNoSonho.add(chave)

        if (!contagemPersonagens.has(chave)) {
          contagemPersonagens.set(chave, {
            nome,
            quantidade: 0,
            papeis: new Set(),
          })
        }

        const registro = contagemPersonagens.get(chave)!

        if (personagem.papel?.trim()) {
          registro.papeis.add(personagem.papel.trim())
        }
      }

      for (const chave of nomesNoSonho) {
        const registro = contagemPersonagens.get(chave)
        if (registro) registro.quantidade += 1
      }
    }

    const personagens = [...contagemPersonagens.values()]
      .map((item) => ({
        nome: item.nome,
        quantidade: item.quantidade,
        papeis: [...item.papeis],
      }))
      .sort((a, b) => b.quantidade - a.quantidade)

    const hoje = new Date()

    const meses = Array.from({ length: 6 }, (_, indice) => {
      const data = new Date(
        hoje.getFullYear(),
        hoje.getMonth() - (5 - indice),
        1,
      )

      const ano = data.getFullYear()
      const mes = data.getMonth()

      const quantidade = sonhos.filter((sonho) => {
        if (!sonho.data) return false

        const partes = String(sonho.data).slice(0, 10).split('-')
        const anoSonho = Number(partes[0])
        const mesSonho = Number(partes[1]) - 1

        return anoSonho === ano && mesSonho === mes
      }).length

      return {
        nome: data.toLocaleDateString('pt-BR', {
          month: 'short',
        }).replace('.', ''),
        quantidade,
      }
    })

    return {
      simbolos,
      cenarios,
      emocoes,
      personagens,
      meses,
      comuns: sonhos.filter(
        (sonho) => (sonho.qualidade ?? (sonho.lucido ? 'lucido' : 'comum')) === 'comum',
      ).length,
      lucidos: sonhos.filter(
        (sonho) => (sonho.qualidade ?? (sonho.lucido ? 'lucido' : 'comum')) === 'lucido',
      ).length,
      projecoesAstral: sonhos.filter(
        (sonho) => sonho.qualidade === 'projecao_astral',
      ).length,
      paralisias: sonhos.filter(
        (sonho) => sonho.paralisiaSono === 'sim',
      ).length,
    }
  }, [sonhos])

  async function excluirSonho(id: string) {
    if (!usuarioId) return

    const confirmar = window.confirm(
      'Tem certeza de que deseja excluir este sonho? Esta ação não poderá ser desfeita.'
    )

    if (!confirmar) return

    setExcluindoId(id)
    setErroExclusao('')

    const { error } = await supabase
      .from('sonhos')
      .delete()
      .eq('id', Number(id))
      .eq('user_id', usuarioId)

    if (error) {
      setErroExclusao('Não foi possível excluir este sonho. Tente novamente.')
    } else {
      setSonhos((atuais) =>
        atuais.filter((sonho) => sonho.id !== id)
      )
    }

    setExcluindoId(null)
  }

  const maiorFrequencia = Math.max(
    1,
    ...estatisticas.meses.map((mes) => mes.quantidade),
  )

  function ListaFrequencia({
    titulo,
    itens,
    vazio,
    aoClicar,
  }: {
    titulo: string
    itens: { nome: string; quantidade: number; id?: string }[]
    vazio: string
    aoClicar?: (id: string) => void
  }) {
    return (
      <section className="meus-bloco">
        <h3>{titulo}</h3>

        {itens.length === 0 ? (
          <p className="meus-sem-dados">{vazio}</p>
        ) : (
          <div className="meus-frequencias">
            {itens.slice(0, 6).map((item) => (
              <div className="meus-frequencia" key={item.nome}>
                <div className="meus-frequencia-topo">
                  {aoClicar && item.id ? (
                    <button
                      type="button"
                      className="meus-link-atlas"
                      onClick={() => aoClicar(item.id!)}
                    >
                      {item.nome}
                    </button>
                  ) : (
                    <span>{item.nome}</span>
                  )}

                  <small>
                    {item.quantidade}{' '}
                    {item.quantidade === 1 ? 'sonho' : 'sonhos'}
                  </small>
                </div>

                <div className="meus-barra">
                  <div
                    className="meus-barra-preenchida"
                    style={{
                      width: `${(item.quantidade / Math.max(1, itens[0].quantidade)) * 100}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    )
  }

  return (
    <>
      <style>{`
        .meus-estatisticas {
          margin: 28px 0 42px;
          color: inherit;
        }

        .meus-resumo {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 10px;
          margin-bottom: 18px;
        }

        .meus-indicador {
          padding: 18px;
          border: 1px solid rgba(190, 170, 135, .22);
          border-radius: 7px;
          background: rgba(190, 170, 135, .045);
        }

        .meus-indicador strong {
          display: block;
          font-size: 29px;
          font-weight: 400;
          color: #c7ad83;
          margin-bottom: 5px;
        }

        .meus-indicador span {
          font-size: 12px;
          opacity: .75;
        }

        .meus-blocos {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 14px;
        }

        .meus-bloco {
          min-width: 0;
          padding: 18px;
          border: 1px solid rgba(190, 170, 135, .22);
          border-radius: 7px;
          background: rgba(190, 170, 135, .035);
        }

        .meus-bloco h3 {
          margin: 0 0 18px;
          font-size: 15px;
          font-weight: 500;
          color: #c7ad83;
        }

        .meus-frequencias {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .meus-frequencia-topo {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 8px;
          margin-bottom: 7px;
          font-size: 13px;
        }

        .meus-frequencia-topo small {
          font-size: 11px;
          opacity: .65;
          white-space: nowrap;
        }

        .meus-link-atlas {
          border: 0;
          padding: 0;
          background: none;
          color: inherit;
          font: inherit;
          text-align: left;
          cursor: pointer;
          text-decoration: underline;
          text-decoration-color: rgba(199, 173, 131, .5);
          text-underline-offset: 3px;
        }

        .meus-barra {
          height: 4px;
          border-radius: 10px;
          background: rgba(190, 170, 135, .13);
          overflow: hidden;
        }

        .meus-barra-preenchida {
          height: 100%;
          border-radius: 10px;
          background: #a78d69;
        }

        .meus-sem-dados {
          font-size: 12px;
          line-height: 1.6;
          opacity: .6;
        }

        .meus-personagem {
          padding: 0 0 12px;
          margin-bottom: 12px;
          border-bottom: 1px solid rgba(190, 170, 135, .13);
        }

        .meus-personagem:last-child {
          border: 0;
          padding-bottom: 0;
          margin-bottom: 0;
        }

        .meus-personagem strong {
          display: block;
          font-size: 13px;
          font-weight: 500;
        }

        .meus-personagem small {
          display: block;
          margin-top: 4px;
          font-size: 11px;
          opacity: .65;
        }

        .meus-meses {
          display: flex;
          align-items: end;
          justify-content: space-around;
          gap: 10px;
          height: 115px;
          padding-top: 12px;
        }

        .meus-mes {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: end;
          height: 100%;
          gap: 7px;
        }

        .meus-mes-barra {
          width: 100%;
          max-width: 27px;
          min-height: 3px;
          border-radius: 4px 4px 0 0;
          background: #a78d69;
        }

        .meus-mes span {
          font-size: 10px;
          opacity: .7;
          text-transform: capitalize;
        }

        .meus-mes small {
          font-size: 10px;
          opacity: .7;
        }

        .meus-destaques {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 10px;
          margin-top: 14px;
        }

        .meus-destaque {
          padding: 15px;
          border: 1px solid rgba(190, 170, 135, .2);
          border-radius: 7px;
        }

        .meus-destaque strong {
          display: block;
          font-size: 23px;
          color: #c7ad83;
          font-weight: 400;
        }

        .meus-destaque span {
          font-size: 11px;
          opacity: .7;
        }

        .meus-lista-titulo {
          margin: 38px 0 18px;
          font-size: 19px;
          font-weight: 400;
        }

        @media (max-width: 600px) {
          .meus-blocos {
            grid-template-columns: 1fr;
          }

          .meus-indicador {
            padding: 15px;
          }

          .meus-indicador strong {
            font-size: 25px;
          }
        }
      `}</style>

      <section className="visao-cab">
        <span className="antetitulo">Seu espaço pessoal</span>
        <h1>Meus sonhos</h1>
        <p className="subtitulo">
          Seus registros oníricos, reunidos em um só lugar.
        </p>
      </section>

      {carregando ? (
        <div className="vazio">
          <p>Carregando seus sonhos...</p>
        </div>
      ) : erro ? (
        <div className="vazio">
          <p>{erro}</p>
        </div>
      ) : !conectado ? (
        <div className="vazio">
          <p>Entre na sua conta para acessar seus sonhos.</p>
          <button
            type="button"
            className="btn-principal"
            onClick={() => navegar('/conta')}
          >
            Acessar minha conta
          </button>
        </div>
      ) : sonhos.length > 0 ? (
        <>
          {erroExclusao && (
            <div className="vazio">
              <p>{erroExclusao}</p>
            </div>
          )}

          <section className="meus-estatisticas">
            <span className="antetitulo">Seu imaginário em números</span>
            <h2>Meu percurso onírico</h2>

            <div className="meus-resumo">
              <div className="meus-indicador">
                <strong>{sonhos.length}</strong>
                <span>Sonhos registrados</span>
              </div>

              <div className="meus-indicador">
                <strong>{estatisticas.simbolos.length}</strong>
                <span>Símbolos diferentes</span>
              </div>

              <div className="meus-indicador">
                <strong>{estatisticas.personagens.length}</strong>
                <span>Personagens identificados</span>
              </div>

              <div className="meus-indicador">
                <strong>{estatisticas.emocoes.length}</strong>
                <span>Emoções registradas</span>
              </div>
            </div>

            <div className="meus-blocos">
              <ListaFrequencia
                titulo="Símbolos recorrentes"
                itens={estatisticas.simbolos}
                vazio="Os símbolos registrados aparecerão aqui."
                aoClicar={(id) => navegar(`/atlas/${id}`)}
              />

              <section className="meus-bloco">
                <h3>Personagens recorrentes</h3>

                {estatisticas.personagens.length === 0 ? (
                  <p className="meus-sem-dados">
                    Os personagens identificados aparecerão aqui.
                  </p>
                ) : (
                  estatisticas.personagens.slice(0, 6).map((item) => (
                    <div className="meus-personagem" key={item.nome}>
                      <strong>
                        {item.nome}
                        {' · '}
                        {item.quantidade}{' '}
                        {item.quantidade === 1 ? 'sonho' : 'sonhos'}
                      </strong>
                      {item.papeis.length > 0 && (
                        <small>{item.papeis.join(', ')}</small>
                      )}
                    </div>
                  ))
                )}
              </section>

              <ListaFrequencia
                titulo="Cenários frequentes"
                itens={estatisticas.cenarios}
                vazio="Os cenários registrados aparecerão aqui."
              />

              <ListaFrequencia
                titulo="Emoções predominantes"
                itens={estatisticas.emocoes}
                vazio="As emoções registradas aparecerão aqui."
              />

              <section className="meus-bloco">
                <h3>Registros ao longo do tempo</h3>

                <div className="meus-meses">
                  {estatisticas.meses.map((mes, indice) => (
                    <div className="meus-mes" key={`${mes.nome}-${indice}`}>
                      <small>{mes.quantidade}</small>
                      <div
                        className="meus-mes-barra"
                        style={{
                          height: `${Math.max(
                            3,
                            (mes.quantidade / maiorFrequencia) * 65,
                          )}px`,
                        }}
                      />
                      <span>{mes.nome}</span>
                    </div>
                  ))}
                </div>
              </section>

              <section className="meus-bloco">
                <h3>Características dos sonhos</h3>

                <div className="meus-destaques">
                  <div className="meus-destaque">
                    <strong>{estatisticas.comuns}</strong>
                    <span>Sonhos comuns</span>
                  </div>

                  <div className="meus-destaque">
                    <strong>{estatisticas.lucidos}</strong>
                    <span>Sonhos lúcidos</span>
                  </div>

                  <div className="meus-destaque">
                    <strong>{estatisticas.projecoesAstral}</strong>
                    <span>Projeções astrais</span>
                  </div>

                  <div className="meus-destaque">
                    <strong>{estatisticas.paralisias}</strong>
                    <span>Com paralisia do sono</span>
                  </div>
                </div>
              </section>
            </div>
          </section>

          <h2 className="meus-lista-titulo">Todos os meus sonhos</h2>

          <div className="grade-sonhos">
            {sonhos.map((sonho) => (
              <div key={sonho.id}>
                <CartaoSonho
                  sonho={sonho}
                  onAbrir={(id) => navegar(`/sonho/${id}`)}
                />

                <button
                  type="button"
                  onClick={() => excluirSonho(sonho.id)}
                  disabled={excluindoId === sonho.id}
                  style={{
                    marginTop: '8px',
                    padding: '8px 12px',
                    border: '1px solid #a66b62',
                    borderRadius: '4px',
                    background: 'transparent',
                    color: '#a66b62',
                    cursor: 'pointer',
                    opacity: excluindoId === sonho.id ? 0.5 : 1,
                  }}
                >
                  {excluindoId === sonho.id
                    ? 'Excluindo...'
                    : 'Excluir sonho'}
                </button>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="vazio">
          <p>
            Você ainda não tem sonhos associados à sua conta.
          </p>
          <button
            type="button"
            className="btn-principal"
            onClick={() => navegar('/registrar')}
          >
            Registrar um sonho
          </button>
        </div>
      )}

      <Ornamento />
    </>
  )
}
