
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'

export function Cabecalho() {
  const navegar = useNavigate()
  const [pseudonimo, setPseudonimo] = useState('')
  const [carregando, setCarregando] = useState(true)
  const [conectado, setConectado] = useState(false)
  const [saindo, setSaindo] = useState(false)

  useEffect(() => {
    let ativo = true

    async function carregarPerfil(usuarioId: string | null) {
      if (!usuarioId) {
        if (ativo) {
          setPseudonimo('')
          setConectado(false)
          setCarregando(false)
        }
        return
      }

      const { data: perfil } = await supabase
        .from('perfis')
        .select('pseudonimo')
        .eq('id', usuarioId)
        .maybeSingle()

      if (!ativo) return

      setPseudonimo(perfil?.pseudonimo ?? '')
      setConectado(true)
      setCarregando(false)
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

  async function sairDaConta() {
    setSaindo(true)

    const { error } = await supabase.auth.signOut()

    setSaindo(false)

    if (error) {
      alert('Não foi possível sair da conta. Tente novamente.')
      return
    }

    navegar('/conta')
  }

  return (
    <header className="cabecalho">
      <div className="cabecalho-int">
        <button
          className="marca"
          onClick={() => navegar('/')}
          type="button"
        >
          <span className="marca-sigla" aria-hidden="true">AO</span>
          <span className="marca-nome">
            Arquivo
            <strong>Onírico</strong>
          </span>
        </button>

        <nav className="nav">
          <button
            type="button"
            onClick={() => navegar('/')}
            className="nav-item"
          >
            Arquivo
          </button>

          <button
            type="button"
            onClick={() => navegar('/registrar')}
            className="nav-item"
          >
            Registrar
          </button>

          <button
            type="button"
            onClick={() => navegar('/meus-sonhos')}
            className="nav-item"
          >
            Meus sonhos
          </button>

          <button
            type="button"
            onClick={() => navegar('/atlas')}
            className="nav-item"
          >
            Atlas
          </button>
        </nav>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          flexWrap: 'wrap',
        }}>
          <button
            type="button"
            className="pseudonimo"
            onClick={() => navegar('/conta')}
            title="Acessar minha conta"
          >
            {carregando
              ? 'Carregando...'
              : conectado
                ? pseudonimo
                  ? `Conectado como ${pseudonimo}`
                  : 'Configurar pseudônimo'
                : 'Entrar / Criar conta'}
          </button>

          {conectado && (
            <button
              type="button"
              className="nav-item"
              onClick={sairDaConta}
              disabled={saindo}
            >
              {saindo ? 'Saindo...' : 'Sair'}
            </button>
          )}
        </div>
      </div>
    </header>
  )
}
