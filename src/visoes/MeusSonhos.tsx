
import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { Ornamento } from '../componentes/Ornamento'
import { CartaoSonho } from '../componentes/CartaoSonho'
import { carregarSonhosProprios } from '../dadosLocal'

export function MeusSonhos() {
  const navegar = useNavigate()

  const sonhos = useMemo(
    () => carregarSonhosProprios()
      .filter((sonho) => sonho.visibilidade === 'privado')
      .sort((a, b) => b.data.localeCompare(a.data)),
    [],
  )

  return (
    <>
      <section className="visao-cab">
        <span className="antetitulo">Seu espaço pessoal</span>
        <h1>Meus sonhos</h1>
        <p className="subtitulo">
          Seus relatos privados, guardados neste dispositivo.
        </p>
      </section>

      {sonhos.length > 0 ? (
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
          <p>Nenhum sonho privado encontrado neste dispositivo.</p>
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
