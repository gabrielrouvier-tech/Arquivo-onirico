
import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Ornamento } from '../componentes/Ornamento'
import {
  COMENTARIOS,
  INTERPRETACOES,
  SIMBOLOS,
  SONHOS,
} from '../dados'
import {
  carregarSonhosProprios,
  formatarData,
} from '../dadosLocal'
import type {
  Comentario,
  Interpretacao,
  QualidadeSonho,
  Sonho,
} from '../tipos'
import { supabase } from '../supabase'
import {
  carregarSonhosPublicosSupabase,
  carregarComentariosSupabase,
  salvarComentarioSupabase,
  carregarInterpretacoesSupabase,
  salvarInterpretacaoSupabase,
} from '../sonhosSupabase'

function formatarQuando(iso: string): string {
  return new Date(iso).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

function obterQualidade(sonho: Sonho): QualidadeSonho {
  if (
    sonho.qualidade === 'comum' ||
    sonho.qualidade === 'lucido' ||
    sonho.qualidade === 'projecao_astral'
  ) {
    return sonho.qualidade
  }

  return sonho.lucido ? 'lucido' : 'comum'
}

const ROTULO_QUALIDADE: Record<QualidadeSonho, string> = {
  comum: 'Comum',
  lucido: 'Lúcido',
  projecao_astral: 'Projeção Astral',
}

export function DetalheSonho() {
  const { id } = useParams<{ id: string }>()
  const navegar = useNavigate()

  const [pseudonimo, setPseudonimo] = useState('')
  const [carregandoPerfil, setCarregandoPerfil] = useState(true)

  const [comentarios, setComentarios] = useState<Comentario[]>([])
  const [interpretacoes, setInterpretacoes] = useState<Interpretacao[]>([])
  const [novoComentario, setNovoComentario] = useState('')
  const [novaInterpretacao, setNovaInterpretacao] = useState('')
  const [aba, setAba] = useState<'comentarios' | 'interpretacoes'>('comentarios')
  const [salvando, setSalvando] = useState(false)

  // Busca o pseudônimo diretamente no Supabase,
  // usando a mesma fonte de dados do cabeçalho.
  useEffect(() => {
    let ativo = true

    async function carregarPerfil(usuarioId: string | null) {
      if (!usuarioId) {
        if (ativo) {
          setPseudonimo('')
          setCarregandoPerfil(false)
        }
        return
      }

      if (ativo) {
        setCarregandoPerfil(true)
      }

      try {
        const { data: perfil, error } = await supabase
          .from('perfis')
          .select('pseudonimo')
          .eq('id', usuarioId)
          .maybeSingle()

        if (error) throw error

        if (ativo) {
          setPseudonimo(perfil?.pseudonimo ?? '')
        }
      } catch (erro) {
        console.error('Erro ao carregar pseudônimo:', erro)

        if (ativo) {
          setPseudonimo('')
        }
      } finally {
        if (ativo) {
          setCarregandoPerfil(false)
        }
      }
    }

    supabase.auth.getSession().then(({ data }) => {
      carregarPerfil(data.session?.user.id ?? null)
    })

    const { data } = supabase.auth.onAuthStateChange(
      (_evento, sessao) => {
        carregarPerfil(sessao?.user.id ?? null)
      },
    )

    return () => {
      ativo = false
      data.subscription.unsubscribe()
    }
  }, [])

  const sonhoLocal: Sonho | undefined = useMemo(() => {
    const demonstrativo = SONHOS.find((s) => s.id === id)
    if (demonstrativo) return demonstrativo
    return carregarSonhosProprios().find((s) => s.id === id)
  }, [id])

  const [sonhoRemoto, setSonhoRemoto] = useState<Sonho | undefined>()
  const [carregandoSonho, setCarregandoSonho] = useState(true)

  useEffect(() => {
    let ativo = true

    setCarregandoSonho(true)
    setSonhoRemoto(undefined)

    carregarSonhosPublicosSupabase()
      .then((sonhos) => {
        if (ativo) setSonhoRemoto(sonhos.find((s) => s.id === id))
      })
      .catch((erro) => console.error('Erro ao buscar sonho:', erro))
      .finally(() => {
        if (ativo) setCarregandoSonho(false)
      })

    return () => {
      ativo = false
    }
  }, [id])

  const sonho = sonhoLocal ?? sonhoRemoto

  const ehSonhoRemoto = Boolean(
    sonhoRemoto && sonho && sonhoRemoto.id === sonho.id,
  )

  useEffect(() => {
    if (!ehSonhoRemoto || !sonhoRemoto) return

    let ativo = true

    setComentarios([])
    setInterpretacoes([])

    Promise.all([
      carregarComentariosSupabase(sonhoRemoto.id),
      carregarInterpretacoesSupabase(sonhoRemoto.id),
    ])
      .then(([listaComentarios, listaInterpretacoes]) => {
        if (!ativo) return
        setComentarios(listaComentarios)
        setInterpretacoes(listaInterpretacoes)
      })
      .catch((erro) => {
        console.error('Erro ao carregar discussões:', erro)
        if (ativo) {
          alert('Não foi possível carregar os comentários e interpretações.')
        }
      })

    return () => {
      ativo = false
    }
  }, [ehSonhoRemoto, sonhoRemoto?.id])

  if (!sonho && carregandoSonho) {
    return (
      <div className="vazio">
        <p>Buscando sonho no Arquivo...</p>
      </div>
    )
  }

  if (!sonho) {
    return (
      <div className="vazio">
        <p>Este sonho não se encontra no Arquivo.</p>
        <button
          type="button"
          className="btn-fantasma"
          style={{ marginTop: 16 }}
          onClick={() => navegar('/')}
        >
          Voltar ao Arquivo
        </button>
      </div>
    )
  }

  const sonhoId = sonho.id
  const qualidade = obterQualidade(sonho)

  const nomesSimbolos = sonho.simbolos.map(
    (sid) => SIMBOLOS.find((s) => s.id === sid)?.nome ?? sid,
  )

  const periodo = sonho.periodo ?? 'indefinido'
  const paralisiaSono = sonho.paralisiaSono ?? 'nao_sei'

  const rotuloPeriodo = {
    dia: 'Dia',
    noite: 'Noite',
    indefinido: 'Não identificado',
  }[periodo]

  const rotuloParalisia = {
    sim: 'Sim',
    nao: 'Não',
    nao_sei: 'Não identificado',
  }[paralisiaSono]

  const comentariosFonte = ehSonhoRemoto ? comentarios : COMENTARIOS
  const interpretacoesFonte = ehSonhoRemoto
    ? interpretacoes
    : INTERPRETACOES

  const comentariosDoSonho = comentariosFonte
    .filter((c) => c.sonhoId === sonhoId)
    .sort((a, b) => a.quando.localeCompare(b.quando))

  const interpretacoesDoSonho = interpretacoesFonte
    .filter((i) => i.sonhoId === sonhoId)
    .sort((a, b) => a.quando.localeCompare(b.quando))

  async function publicarComentario() {
    const texto = novoComentario.trim()

    if (
      !texto ||
      !pseudonimo ||
      !ehSonhoRemoto ||
      salvando ||
      carregandoPerfil
    ) return

    setSalvando(true)

    try {
      const comentario = await salvarComentarioSupabase(
        sonhoId,
        pseudonimo,
        texto,
      )

      setComentarios((atual) => [...atual, comentario])
      setNovoComentario('')
    } catch (erro) {
      console.error('Erro ao publicar comentário:', erro)
      alert('Não foi possível publicar o comentário. Tente novamente.')
    } finally {
      setSalvando(false)
    }
  }

  async function publicarInterpretacao() {
    const texto = novaInterpretacao.trim()

    if (
      !texto ||
      !pseudonimo ||
      !ehSonhoRemoto ||
      salvando ||
      carregandoPerfil
    ) return

    setSalvando(true)

    try {
      const interpretacao = await salvarInterpretacaoSupabase(
        sonhoId,
        pseudonimo,
        texto,
      )

      setInterpretacoes((atual) => [...atual, interpretacao])
      setNovaInterpretacao('')
    } catch (erro) {
      console.error('Erro ao publicar interpretação:', erro)
      alert('Não foi possível publicar a interpretação. Tente novamente.')
    } finally {
      setSalvando(false)
    }
  }

  const semPseudonimo = !pseudonimo

  const mensagemPerfil = carregandoPerfil
    ? 'Verificando pseudônimo...'
    : semPseudonimo
      ? 'Configure seu pseudônimo na sua conta para participar'
      : `Como ${pseudonimo}`

  return (
    <article className="detalhe">
      <header className="detalhe-cab">
        <button type="button" className="voltar" onClick={() => navegar('/')}>
          ← Voltar ao Arquivo
        </button>

        <h1>{sonho.titulo}</h1>

        <div className="detalhe-meta">
          <span className="lacre">
            {sonho.visibilidade === 'publico' ? 'Público' : 'Privado'}
            {' · '}
            {ROTULO_QUALIDADE[qualidade]}
          </span>
          <span>{formatarData(sonho.data)}</span>
          <span>registrado por {sonho.autor}</span>
        </div>
      </header>

      <section className="relato">
        <h2>Relato original</h2>
        <blockquote>{sonho.relato}</blockquote>
      </section>

      <section className="inventario">
        <div className="pilar">
          <small>Qualidade do sonho</small>
          <em>{ROTULO_QUALIDADE[qualidade]}</em>
        </div>

        <div className="pilar">
          <small>Período do sonho</small>
          <em>{rotuloPeriodo}</em>
        </div>

        <div className="pilar">
          <small>Paralisia do sono ao acordar</small>
          <em>{rotuloParalisia}</em>
        </div>

        {sonho.emocoes.length > 0 && (
          <div className="pilar">
            <small>Emoções</small>
            <em>{sonho.emocoes.join(' · ')}</em>
          </div>
        )}

        {nomesSimbolos.length > 0 && (
          <div className="pilar">
            <small>Símbolos</small>
            <em>{nomesSimbolos.join(' · ')}</em>
          </div>
        )}

        {sonho.personagens.length > 0 && (
          <div className="pilar">
            <small>Personagens</small>
            <em>
              {sonho.personagens
                .map((p) => (p.papel ? `${p.nome} (${p.papel})` : p.nome))
                .join(' · ')}
            </em>
          </div>
        )}

        {sonho.cenarios.length > 0 && (
          <div className="pilar">
            <small>Cenários</small>
            <em>{sonho.cenarios.join(' · ')}</em>
          </div>
        )}
      </section>

      <Ornamento />

      <section className="secao-discussao">
        <div className="filtros">
          <button
            type="button"
            className={`filtro${aba === 'comentarios' ? ' ativo' : ''}`}
            onClick={() => setAba('comentarios')}
          >
            Comentários ({comentariosDoSonho.length})
          </button>

          <button
            type="button"
            className={`filtro${aba === 'interpretacoes' ? ' ativo' : ''}`}
            onClick={() => setAba('interpretacoes')}
          >
            Interpretações ({interpretacoesDoSonho.length})
          </button>
        </div>

        {aba === 'comentarios' ? (
          <>
            <div className="fio">
              {comentariosDoSonho.length === 0 && (
                <p className="lista-vazia">
                  Ainda sem comentários. O primeiro contato com um sonho
                  costuma dizer menos sobre ele e mais sobre quem o lê.
                </p>
              )}

              {comentariosDoSonho.map((c) => (
                <div key={c.id} className="mensagem">
                  <div className="mensagem-cab">
                    <span className="quem">{c.autor}</span>
                    <span className="quando">{formatarQuando(c.quando)}</span>
                  </div>
                  <p>{c.texto}</p>
                </div>
              ))}
            </div>

            <div className="nova-mensagem">
              <textarea
                value={novoComentario}
                onChange={(e) => setNovoComentario(e.target.value)}
                placeholder="Comente o sonho — sem explicá-lo. Reações, ressonâncias, memórias que ele desperta…"
                maxLength={2000}
              />

              <div className="linha">
                <span className="lista-vazia">
                  {!ehSonhoRemoto
                    ? 'Comentários permanentes disponíveis em sonhos públicos cadastrados'
                    : mensagemPerfil}
                </span>

                <button
                  type="button"
                  className="btn-principal"
                  style={{ marginLeft: 'auto' }}
                  onClick={publicarComentario}
                  disabled={
                    !novoComentario.trim() ||
                    semPseudonimo ||
                    carregandoPerfil ||
                    !ehSonhoRemoto ||
                    salvando
                  }
                >
                  {salvando ? 'Salvando...' : 'Publicar'}
                </button>
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="fio">
              {interpretacoesDoSonho.length === 0 && (
                <p className="lista-vazia">
                  Nenhuma interpretação ainda. Cada leitura pertence a quem a
                  assina e nunca substitui o relato original.
                </p>
              )}

              {interpretacoesDoSonho.map((i) => (
                <div key={i.id} className="mensagem interpretacao-mensagem">
                  <div className="mensagem-cab">
                    <span className="quem">{i.autor}</span>
                    <span className="escola" style={{ marginLeft: 8 }}>
                      Interpretação livre
                    </span>
                    <span className="quando">{formatarQuando(i.quando)}</span>
                  </div>

                  <p>{i.texto}</p>
                </div>
              ))}
            </div>

            <div className="nova-mensagem">
              <textarea
                value={novaInterpretacao}
                onChange={(e) => setNovaInterpretacao(e.target.value)}
                placeholder="Compartilhe sua interpretação livre — associações, imagens, sensações ou hipóteses que o sonho desperta…"
                maxLength={3000}
              />

              <div className="linha">
                <span className="lista-vazia">
                  {!ehSonhoRemoto
                    ? 'Interpretações permanentes disponíveis em sonhos públicos cadastrados'
                    : mensagemPerfil}
                </span>

                <button
                  type="button"
                  className="btn-principal"
                  style={{ marginLeft: 'auto' }}
                  onClick={publicarInterpretacao}
                  disabled={
                    !novaInterpretacao.trim() ||
                    semPseudonimo ||
                    carregandoPerfil ||
                    !ehSonhoRemoto ||
                    salvando
                  }
                >
                  {salvando ? 'Salvando...' : 'Publicar'}
                </button>
              </div>
            </div>
          </>
        )}
      </section>
    </article>
  )
}
