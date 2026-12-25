
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Ornamento } from '../componentes/Ornamento'
import { CartaoSonho } from '../componentes/CartaoSonho'
import { supabase } from '../supabase'
import type { Sonho } from '../tipos'

export function MeusSonhos() {
  const navegar = useNavigate()
  const [sonhos, setSonhos] = useState<Sonho[]>([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')
  const [conectado, setConectado] = useState(false)

  useEffect(() => {
    let ativo = true

    async function carregar(usuarioId: string | null) {
      if (!usuarioId) {
        if (ativo) {
          setConectado(false)
          setSonhos([])
          setCarregando(false)
        }
        return
      }

      setConectado(true)
      setCarregando(true)
      setErro('')

      const { data, error } = await supabase
        .from('sonhos')
        .select('*')
        .eq('user_id', usuarioId)
        .order('data', { ascending: false })

      if (!ativo) return

      if (error) {
        setErro('Não foi possível carregar seus sonhos.')
      } else {
        setSonhos((data ?? []).map((row: any) => ({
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
          lucido: row.lucido ?? false,
        })))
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

  return (
    <>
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
        <div className="grade-sonhos">
          {sonhos.map((sonho) => (
            <CartaoSonho
              key={sonho.id}
              sonho={sonho}
              onAbrir={(id) => navegar(`/sonho/${id}`)}
            />
          ))}
        </div>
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
