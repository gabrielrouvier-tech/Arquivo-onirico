import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Ornamento } from '../componentes/Ornamento'
import {
  COMENTARIOS,
  INTERPRETACOES,
  SIMBOLOS,
  SONHOS,
} from '../dados'
import { carregarPerfil, carregarSonhosProprios, formatarData } from '../dadosLocal'
import type { Comentario, Interpretacao, Sonho } from '../tipos'
import { carregarSonhosPublicosSupabase } from '../sonhosSupabase'
function formatarQuando(iso: string): string {
  return new Date(iso).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

export function DetalheSonho() {
  const { id } = useParams<{ id: string }>()
  const navegar = useNavigate()
  const perfil = carregarPerfil()

  const [comentarios, setComentarios] = useState<Comentario[]>(COMENTARIOS)
  const [interpretacoes, setInterpretacoes] = useState<Interpretacao[]>(INTERPRETACOES)
  const [novoComentario, setNovoComentario] = useState('')
  const [novaInterpretacao, setNovaInterpretacao] = useState('')
  const [escola, setEscola] = useState('livre')
  const [aba, setAba] = useState<'comentarios' | 'interpretacoes'>('comentarios')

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

  const nomesSimbolos = sonho.simbolos
    .map((sid) => SIMBOLOS.find((s) => s.id === sid))
    .filter((s): s is NonNullable<typeof s> => Boolean(s))

  const comentariosDoSonho = comentarios
    .filter((c) => c.sonhoId === sonhoId)
    .sort((a, b) => a.quando.localeCompare(b.quando))
  const interpretacoesDoSonho = interpretacoes
    .filter((i) => i.sonhoId === sonhoId)
    .sort((a, b) => a.quando.localeCompare(b.quando))

  function publicarComentario() {
    const texto = novoComentario.trim()
    if (!texto || !perfil) return
    setComentarios((atual) => [
      ...atual,
      {
        id: `c-${Date.now().toString(36)}`,
        sonhoId: sonhoId,
        autor: perfil.pseudonimo,
        quando: new Date().toISOString(),
        texto,
      },
    ])
    setNovoComentario('')
  }

  function publicarInterpretacao() {
    const texto = novaInterpretacao.trim()
    if (!texto || !perfil) return
    setInterpretacoes((atual) => [
      ...atual,
      {
        id: `i-${Date.now().toString(36)}`,
        sonhoId: sonhoId,
        autor: perfil.pseudonimo,
        quando: new Date().toISOString(),
        escola,
        texto,
      },
    ])
    setNovaInterpretacao('')
  }

  const semPseudonimo = !perfil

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
            {sonho.lucido ? ' · lúcido' : ''}
          </span>
          <span>{formatarData(sonho.data)}</span>
          <span>registrado por {sonho.autor}</span>
        </div>
      </header>

      <section className="relato">
        <h2>Relato original</h2>
        <blockquote>{sonho.relato}</blockquote>
      </section>

      {(sonho.emocoes.length > 0 ||
        nomesSimbolos.length > 0 ||
        sonho.personagens.length > 0 ||
        sonho.cenarios.length > 0) && (
        <section className="inventario">
          {sonho.emocoes.length > 0 && (
            <div className="pilar">
              <small>Emoções</small>
              <em>{sonho.emocoes.join(' · ')}</em>
            </div>
          )}
          {nomesSimbolos.length > 0 && (
            <div className="pilar">
              <small>Símbolos</small>
              <em>{nomesSimbolos.map((s) => s.nome).join(' · ')}</em>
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
      )}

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
                  Ainda sem comentários. O primeiro contato com um sonho costuma
                  dizer menos sobre ele e mais sobre quem o lê.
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
                  {perfil ? `Como ${perfil.pseudonimo}` : 'Escolha um pseudônimo no topo para comentar'}
                </span>
                <button
                  type="button"
                  className="btn-principal"
                  style={{ marginLeft: 'auto' }}
                  onClick={publicarComentario}
                  disabled={!novoComentario.trim() || semPseudonimo}
                >
                  Publicar
                </button>
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="fio">
              {interpretacoesDoSonho.length === 0 && (
                <p className="lista-vazia">
                  Nenhuma interpretação ainda. Lembre-se: a interpretação
                  pertence a quem a assina, e nunca substitui o relato.
                </p>
              )}
              {interpretacoesDoSonho.map((i) => (
                <div key={i.id} className="mensagem interpretacao-mensagem">
                  <div className="mensagem-cab">
                    <span className="quem">
                      {i.autor}{' '}
                      <span className="escola" style={{ marginLeft: 8 }}>
                        {i.escola}
                      </span>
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
                placeholder="Proponha uma leitura do sonho — uma hipótese, uma tradição, um fio de sentido…"
                maxLength={3000}
              />
              <div className="linha">
                <select
                  value={escola}
                  onChange={(e) => setEscola(e.target.value)}
                  aria-label="Escola de interpretação"
                >
                  {['junguiana', 'freudiana', 'fenomenológica', 'gestalt', 'livre'].map(
                    (e) => (
                      <option key={e} value={e}>
                        {e}
                      </option>
                    ),
                  )}
                </select>
                <span className="lista-vazia">
                  {perfil ? `Como ${perfil.pseudonimo}` : 'Escolha um pseudônimo no topo para interpretar'}
                </span>
                <button
                  type="button"
                  className="btn-principal"
                  style={{ marginLeft: 'auto' }}
                  onClick={publicarInterpretacao}
                  disabled={!novaInterpretacao.trim() || semPseudonimo}
                >
                  Publicar
                </button>
              </div>
            </div>
          </>
        )}
      </section>
    </article>
  )
}
