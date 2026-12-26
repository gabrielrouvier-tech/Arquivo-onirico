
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
          periodo: row.periodo ?? 'indefinido',
          paralisiaSono: row.paralisia_sono ?? 'nao_sei',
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
        <>
          {erroExclusao && (
            <div className="vazio">
              <p>{erroExclusao}</p>
            </div>
          )}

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
