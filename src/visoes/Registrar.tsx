
import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Ornamento } from '../componentes/Ornamento'
import {
  CENARIO_SUGESTOES,
  EMOCAO_SUGESTOES,
  SIMBOLOS,
} from '../dados'
import { dataHoje } from '../dadosLocal'
import type { Personagem, QualidadeSonho } from '../tipos'
import { salvarSonhoSupabase } from '../sonhosSupabase'
import { supabase } from '../supabase'

export function Registrar() {
  const navegar = useNavigate()

  const [usuarioId, setUsuarioId] = useState<string | null>(null)
  const [pseudonimo, setPseudonimo] = useState('')
  const [perfilCarregado, setPerfilCarregado] = useState(false)

  const [titulo, setTitulo] = useState('')
  const [relato, setRelato] = useState('')
  const [data, setData] = useState(dataHoje())
  const [periodo, setPeriodo] = useState<'dia' | 'noite' | 'indefinido'>('indefinido')
  const [paralisiaSono, setParalisiaSono] = useState<'sim' | 'nao' | 'nao_sei'>('nao_sei')
  const [qualidade, setQualidade] = useState<QualidadeSonho>('comum')

  const [emocoes, setEmocoes] = useState<string[]>([])
  const [novaEmocao, setNovaEmocao] = useState('')

  const [personagens, setPersonagens] = useState<Personagem[]>([])
  const [personagemNome, setPersonagemNome] = useState('')
  const [personagemPapel, setPersonagemPapel] = useState('')

  const [cenarios, setCenarios] = useState<string[]>([])
  const [novoCenario, setNovoCenario] = useState('')

  const [simbolos, setSimbolos] = useState<string[]>([])
  const [novoSimbolo, setNovoSimbolo] = useState('')

  const [registroFeito, setRegistroFeito] = useState<string | null>(null)
  const [salvando, setSalvando] = useState(false)

  useEffect(() => {
    let ativo = true

    async function carregarPerfil() {
      const { data } = await supabase.auth.getSession()
      const id = data.session?.user.id ?? null

      if (!ativo) return

      setUsuarioId(id)

      if (id) {
        const { data: perfil, error } = await supabase
          .from('perfis')
          .select('pseudonimo')
          .eq('id', id)
          .maybeSingle()

        if (ativo && !error && perfil) {
          setPseudonimo(perfil.pseudonimo)
        }
      }

      if (ativo) setPerfilCarregado(true)
    }

    carregarPerfil()

    return () => {
      ativo = false
    }
  }, [])

  const podeRegistrar =
    titulo.trim().length > 0 &&
    relato.trim().length > 0 &&
    Boolean(usuarioId) &&
    Boolean(pseudonimo) &&
    perfilCarregado &&
    !salvando

  const simbolosSelecionados = useMemo(
    () =>
      simbolos
        .map((nome) => SIMBOLOS.find((s) => s.nome === nome))
        .filter((s): s is NonNullable<typeof s> => Boolean(s)),
    [simbolos],
  )

  function alternarEmocao(nome: string) {
    setEmocoes((atual) =>
      atual.includes(nome)
        ? atual.filter((e) => e !== nome)
        : [...atual, nome],
    )
  }

  function alternarCenario(nome: string) {
    setCenarios((atual) =>
      atual.includes(nome)
        ? atual.filter((e) => e !== nome)
        : [...atual, nome],
    )
  }

  function alternarSimbolo(nome: string) {
    setSimbolos((atual) =>
      atual.includes(nome)
        ? atual.filter((e) => e !== nome)
        : [...atual, nome],
    )
  }

  function addEmocao() {
    const nome = novaEmocao.trim().toLowerCase()
    if (!nome || emocoes.includes(nome)) return

    setEmocoes([...emocoes, nome])
    setNovaEmocao('')
  }

  function addPersonagem() {
    const nome = personagemNome.trim()
    if (!nome) return

    setPersonagens([
      ...personagens,
      { nome, papel: personagemPapel.trim() },
    ])

    setPersonagemNome('')
    setPersonagemPapel('')
  }

  function addCenario() {
    const nome = novoCenario.trim()
    if (!nome) return

    const existe = cenarios.some(
      (item) => item.toLowerCase() === nome.toLowerCase(),
    )

    if (existe) return

    setCenarios([...cenarios, nome])
    setNovoCenario('')
  }

  function addSimbolo() {
    const nome = novoSimbolo.trim()
    if (!nome) return

    const existe = simbolos.some(
      (item) => item.toLowerCase() === nome.toLowerCase(),
    )

    if (existe) return

    setSimbolos([...simbolos, nome])
    setNovoSimbolo('')
  }

  async function registrar() {
    if (!podeRegistrar || !usuarioId || !pseudonimo) return

    setSalvando(true)

    const agora = new Date().toISOString()

    const sonho = {
      titulo: titulo.trim(),
      relato,
      data,
      registradoEm: agora,
      autor: pseudonimo,
      visibilidade: 'publico' as const,
      emocoes,
      personagens,
      cenarios,
      simbolos,
      qualidade,
      lucido: qualidade === 'lucido',
      periodo,
      paralisiaSono,
    }

    try {
      const id = await salvarSonhoSupabase(sonho, usuarioId)
      setRegistroFeito(id)
    } catch (erro) {
      console.error('Erro ao registrar sonho:', erro)
      alert(JSON.stringify(erro))
    } finally {
      setSalvando(false)
    }
  }

  if (registroFeito) {
    return (
      <div className="confirmacao">
        <Ornamento>✶</Ornamento>
        <h2>Sonho confiado ao Arquivo</h2>
        <p className="subtitulo" style={{ margin: 0 }}>
          O relato foi guardado exatamente como foi escrito e agora faz parte
          do Arquivo Onírico. Você também pode encontrá-lo em Meus Sonhos.
        </p>
        <div className="form-acoes" style={{ justifyContent: 'center' }}>
          <button
            type="button"
            className="btn-fantasma"
            onClick={() => navegar('/')}
          >
            Ir ao Arquivo
          </button>
          <button
            type="button"
            className="btn-principal"
            onClick={() => navegar(`/sonho/${registroFeito}`)}
          >
            Ver o sonho
          </button>
        </div>
      </div>
    )
  }

  return (
    <>
      <section className="visao-cab">
        <span className="antetitulo">Registrar uma experiência onírica</span>
        <h1>Registrar</h1>
        <p className="subtitulo">
          Escreva o sonho como você o lembra. O relato original é preservado
          sem alterações — comentários e interpretações ficam sempre separados.
        </p>
      </section>

      {!perfilCarregado ? (
        <p className="aviso-privado" style={{ textAlign: 'center' }}>
          Carregando sua conta...
        </p>
      ) : !usuarioId || !pseudonimo ? (
        <div className="aviso-privado" style={{ textAlign: 'center' }}>
          <p>
            Entre na sua conta e configure seu pseudônimo para registrar sonhos.
          </p>
          <button
            type="button"
            className="btn-principal"
            onClick={() => navegar('/conta')}
          >
            Acessar minha conta
          </button>
        </div>
      ) : null}

      <form
        className="form-sonho"
        onSubmit={(e) => {
          e.preventDefault()
          registrar()
        }}
      >
        <div className="campo">
          <label htmlFor="titulo">Título</label>
          <input
            id="titulo"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            placeholder="Um nome para o sonho"
            maxLength={120}
          />
        </div>

        <div className="campo">
          <label htmlFor="relato">Relato original</label>
          <textarea
            id="relato"
            value={relato}
            onChange={(e) => setRelato(e.target.value)}
            placeholder="Conte o sonho com as suas palavras…"
          />
          <span className="ajuda">
            O texto será preservado exatamente como está aqui.
          </span>
        </div>

        <div className="campo">
          <label htmlFor="data">Data do sonho</label>
          <input
            id="data"
            type="date"
            value={data}
            max={dataHoje()}
            onChange={(e) => setData(e.target.value)}
          />
        </div>

        <div className="campo">
          <label>Em que período acontece o sonho?</label>
          <div className="etiquetas">
            {[
              { valor: 'dia', rotulo: 'Dia' },
              { valor: 'noite', rotulo: 'Noite' },
              { valor: 'indefinido', rotulo: 'Não é possível identificar' },
            ].map((opcao) => (
              <button
                key={opcao.valor}
                type="button"
                className={`etiqueta${periodo === opcao.valor ? ' ativa' : ''}`}
                onClick={() =>
                  setPeriodo(opcao.valor as 'dia' | 'noite' | 'indefinido')
                }
              >
                {opcao.rotulo}
              </button>
            ))}
          </div>
        </div>

        <div className="campo">
          <label>Teve paralisia do sono ao acordar?</label>
          <div className="etiquetas">
            {[
              { valor: 'sim', rotulo: 'Sim' },
              { valor: 'nao', rotulo: 'Não' },
              { valor: 'nao_sei', rotulo: 'Não sei identificar' },
            ].map((opcao) => (
              <button
                key={opcao.valor}
                type="button"
                className={`etiqueta${paralisiaSono === opcao.valor ? ' ativa' : ''}`}
                onClick={() =>
                  setParalisiaSono(opcao.valor as 'sim' | 'nao' | 'nao_sei')
                }
              >
                {opcao.rotulo}
              </button>
            ))}
          </div>
        </div>

        <div className="campo">
          <label>Emoções do sonho</label>
          <div className="etiquetas">
            {[...new Set([...EMOCAO_SUGESTOES, ...emocoes])].map((nome) => (
              <button
                key={nome}
                type="button"
                className={`etiqueta${emocoes.includes(nome) ? ' ativa' : ''}`}
                onClick={() => alternarEmocao(nome)}
              >
                {nome}
              </button>
            ))}
          </div>

          <div className="sugestao-linha">
            <input
              value={novaEmocao}
              onChange={(e) => setNovaEmocao(e.target.value)}
              placeholder="Outra emoção…"
              maxLength={40}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  addEmocao()
                }
              }}
            />
            <button
              type="button"
              className="btn-add"
              onClick={addEmocao}
              disabled={!novaEmocao.trim()}
            >
              Adicionar
            </button>
          </div>
        </div>

        <div className="campo">
          <label>Personagens</label>

          {personagens.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {personagens.map((p, i) => (
                <div key={`${p.nome}-${i}`} className="lista-item">
                  <span>
                    {p.nome}
                    {p.papel ? <small> — {p.papel}</small> : null}
                  </span>
                  <button
                    type="button"
                    aria-label={`Remover ${p.nome}`}
                    onClick={() =>
                      setPersonagens(personagens.filter((_, j) => j !== i))
                    }
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <span className="lista-vazia">
              Nenhum personagem adicionado — opcional.
            </span>
          )}

          <div className="linha-duo">
            <input
              value={personagemNome}
              onChange={(e) => setPersonagemNome(e.target.value)}
              placeholder="Quem apareceu?"
              maxLength={60}
            />
            <input
              value={personagemPapel}
              onChange={(e) => setPersonagemPapel(e.target.value)}
              placeholder="Papel no sonho (opcional)"
              maxLength={60}
            />
          </div>

          <button
            type="button"
            className="btn-add"
            onClick={addPersonagem}
            disabled={!personagemNome.trim()}
            style={{ alignSelf: 'flex-start' }}
          >
            Adicionar personagem
          </button>
        </div>

        <div className="campo">
          <label>Cenários</label>
          <span className="ajuda">
            Lugares e ambientes onde o sonho acontece.
          </span>

          <div className="etiquetas">
            {[...new Set([...CENARIO_SUGESTOES, ...cenarios])].map((nome) => (
              <button
                key={nome}
                type="button"
                className={`etiqueta${cenarios.includes(nome) ? ' ativa' : ''}`}
                onClick={() => alternarCenario(nome)}
              >
                {nome}
              </button>
            ))}
          </div>

          <div className="sugestao-linha">
            <input
              value={novoCenario}
              onChange={(e) => setNovoCenario(e.target.value)}
              placeholder="Adicionar outro cenário..."
              maxLength={60}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  addCenario()
                }
              }}
            />
            <button
              type="button"
              className="btn-add"
              onClick={addCenario}
              disabled={!novoCenario.trim()}
            >
              Adicionar
            </button>
          </div>
        </div>

        <div className="campo">
          <label>Símbolos</label>
          <span className="ajuda">
            Objetos, seres, imagens e elementos que apareceram no sonho.
          </span>

          <div className="etiquetas">
            {[...new Set([...SIMBOLOS.map((s) => s.nome), ...simbolos])].map((nome) => (
              <button
                key={nome}
                type="button"
                className={`etiqueta${simbolos.includes(nome) ? ' ativa' : ''}`}
                onClick={() => alternarSimbolo(nome)}
              >
                {nome}
              </button>
            ))}
          </div>

          <div className="sugestao-linha">
            <input
              value={novoSimbolo}
              onChange={(e) => setNovoSimbolo(e.target.value)}
              placeholder="Adicionar outro símbolo..."
              maxLength={60}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  addSimbolo()
                }
              }}
            />
            <button
              type="button"
              className="btn-add"
              onClick={addSimbolo}
              disabled={!novoSimbolo.trim()}
            >
              Adicionar
            </button>
          </div>

          {simbolosSelecionados.length > 0 && (
            <div className="pilares">
              {simbolosSelecionados.map((s) => (
                <div key={s.id} className="pilar">
                  <em>{s.nome}</em>
                  <small>{s.significados.join(' · ')}</small>
                </div>
              ))}
            </div>
          )}

          {simbolos
            .filter((nome) => !SIMBOLOS.some((s) => s.nome === nome))
            .map((nome) => (
              <div key={nome} className="pilar">
                <em>{nome}</em>
              </div>
            ))}
        </div>

        <div className="campo">
          <label>Qualidade do sonho</label>
          <span className="ajuda">
            Como você identifica a experiência que teve?
          </span>

          <div className="etiquetas">
            {[
              {
                valor: 'comum',
                rotulo: 'Comum',
                descricao: 'Você sonha sem perceber que está sonhando.',
              },
              {
                valor: 'lucido',
                rotulo: 'Lúcido',
                descricao: 'Você percebe, durante o sonho, que está sonhando.',
              },
              {
                valor: 'projecao_astral',
                rotulo: 'Projeção Astral',
                descricao: 'Você vivencia outro mundo com a mesma sensação de realidade da vigília.',
              },
            ].map((opcao) => (
              <button
                key={opcao.valor}
                type="button"
                className={`etiqueta${qualidade === opcao.valor ? ' ativa' : ''}`}
                onClick={() => setQualidade(opcao.valor as QualidadeSonho)}
                aria-pressed={qualidade === opcao.valor}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                  textAlign: 'left',
                  gap: 5,
                  whiteSpace: 'normal',
                }}
              >
                <strong>{opcao.rotulo}</strong>
                <small style={{ fontWeight: 400, lineHeight: 1.4 }}>
                  {opcao.descricao}
                </small>
              </button>
            ))}
          </div>
        </div>

        <div className="form-acoes">
          <button
            type="button"
            className="btn-fantasma"
            onClick={() => navegar('/')}
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="btn-principal"
            disabled={!podeRegistrar}
          >
            {salvando ? 'Salvando...' : 'Registrar sonho'}
          </button>
        </div>
      </form>

      <Ornamento />
    </>
  )
}

