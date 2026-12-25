
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Ornamento } from '../componentes/Ornamento'
import { supabase } from '../supabase'

export function Conta() {
  const navegar = useNavigate()

  const [modo, setModo] = useState<'entrar' | 'criar'>('criar')
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [usuarioId, setUsuarioId] = useState<string | null>(null)
  const [pseudonimo, setPseudonimo] = useState('')
  const [perfilCarregado, setPerfilCarregado] = useState(false)
  const [mensagem, setMensagem] = useState('')
  const [erro, setErro] = useState('')
  const [carregando, setCarregando] = useState(false)

  useEffect(() => {
    let ativo = true

    supabase.auth.getSession().then(({ data }) => {
      if (ativo) setUsuarioId(data.session?.user.id ?? null)
    })

    const { data } = supabase.auth.onAuthStateChange(
      (_evento, sessao) => {
        if (ativo) setUsuarioId(sessao?.user.id ?? null)
      },
    )

    return () => {
      ativo = false
      data.subscription.unsubscribe()
    }
  }, [])

  useEffect(() => {
    if (!usuarioId) {
      setPerfilCarregado(false)
      return
    }

    let ativo = true

    async function buscarPerfil() {
      const { data, error } = await supabase
        .from('perfis')
        .select('pseudonimo')
        .eq('id', usuarioId)
        .maybeSingle()

      if (!ativo) return

      if (error) {
        setErro('Não foi possível carregar seu perfil.')
      } else if (data) {
        setPseudonimo(data.pseudonimo)
      }

      setPerfilCarregado(true)
    }

    buscarPerfil()

    return () => {
      ativo = false
    }
  }, [usuarioId])

  async function autenticar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setErro('')
    setMensagem('')
    setCarregando(true)

    try {
      if (modo === 'criar') {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password: senha,
          options: {
            emailRedirectTo: `${window.location.origin}/conta`,
          },
        })

        if (error) throw error

        if (data.session) {
          setUsuarioId(data.session.user.id)
        } else {
          setMensagem(
            'Enviamos um link de confirmação para seu e-mail. Depois de confirmar, volte a esta página para escolher seu pseudônimo.',
          )
        }
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password: senha,
        })

        if (error) throw error
        setUsuarioId(data.user.id)
      }
    } catch (e) {
      setErro(e instanceof Error ? e.message : 'Não foi possível continuar.')
    } finally {
      setCarregando(false)
    }
  }

  async function salvarPseudonimo(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!usuarioId || !pseudonimo.trim()) return

    setErro('')
    setMensagem('')
    setCarregando(true)

    try {
      const { error } = await supabase
        .from('perfis')
        .upsert({
          id: usuarioId,
          pseudonimo: pseudonimo.trim(),
        })

      if (error) throw error

      setMensagem('Pseudônimo salvo. Sua conta está pronta.')
    } catch (e) {
      setErro(
        e instanceof Error
          ? e.message
          : 'Não foi possível salvar o pseudônimo.',
      )
    } finally {
      setCarregando(false)
    }
  }

  async function sair() {
    await supabase.auth.signOut()
    setPseudonimo('')
    setMensagem('')
    navegar('/')
  }

  return (
    <>
      <section className="visao-cab">
        <span className="antetitulo">Seu espaço no Arquivo</span>
        <h1>Conta</h1>
        <p className="subtitulo">
          Crie sua conta para guardar e acompanhar seus registros oníricos.
          Seu e-mail não será exibido publicamente.
        </p>
      </section>

      {!usuarioId ? (
        <form className="form-sonho" onSubmit={autenticar}>
          <div className="campo">
            <label htmlFor="conta-email">E-mail</label>
            <input
              id="conta-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Seu e-mail"
              required
            />
          </div>

          <div className="campo">
            <label htmlFor="conta-senha">Senha</label>
            <input
              id="conta-senha"
              type="password"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              placeholder="Mínimo de 8 caracteres"
              minLength={8}
              required
            />
          </div>

          <div className="form-acoes">
            <button
              type="button"
              className="btn-fantasma"
              onClick={() => {
                setModo(modo === 'criar' ? 'entrar' : 'criar')
                setErro('')
                setMensagem('')
              }}
            >
              {modo === 'criar' ? 'Já tenho conta' : 'Criar conta'}
            </button>

            <button
              type="submit"
              className="btn-principal"
              disabled={carregando}
            >
              {carregando
                ? 'Aguarde...'
                : modo === 'criar'
                  ? 'Criar minha conta'
                  : 'Entrar'}
            </button>
          </div>
        </form>
      ) : (
        <form className="form-sonho" onSubmit={salvarPseudonimo}>
          {perfilCarregado ? (
            <>
              <div className="campo">
                <label htmlFor="conta-pseudonimo">
                  Seu pseudônimo público
                </label>
                <input
                  id="conta-pseudonimo"
                  value={pseudonimo}
                  onChange={(e) => setPseudonimo(e.target.value)}
                  placeholder="Como deseja aparecer no Arquivo?"
                  maxLength={40}
                  required
                />
                <span className="ajuda">
                  Este será o nome exibido nos sonhos compartilhados.
                </span>
              </div>

              <div className="form-acoes">
                <button
                  type="button"
                  className="btn-fantasma"
                  onClick={sair}
                >
                  Sair da conta
                </button>
                <button
                  type="submit"
                  className="btn-principal"
                  disabled={carregando || !pseudonimo.trim()}
                >
                  Salvar pseudônimo
                </button>
              </div>
            </>
          ) : (
            <p className="subtitulo">Carregando seu perfil...</p>
          )}
        </form>
      )}

      {mensagem && <p className="aviso-privado">{mensagem}</p>}
      {erro && <p className="aviso-privado">{erro}</p>}

      <Ornamento />
    </>
  )
}
