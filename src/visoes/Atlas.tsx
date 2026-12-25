
import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { Ornamento } from '../componentes/Ornamento'
import { SIMBOLOS, SONHOS } from '../dados'
import { carregarSonhosProprios } from '../dadosLocal'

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

  const sonhos = useMemo(
    () => [...SONHOS, ...carregarSonhosProprios()],
    [],
  )

  const usosPorSimbolo = useMemo(() => {
    const mapa = new Map<string, number>()

    for (const sonho of sonhos) {
      for (const id of sonho.simbolos) {
        mapa.set(id, (mapa.get(id) ?? 0) + 1)
      }
    }

    return mapa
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
        <span className="antetitulo">
          Catálogo de símbolos recorrentes
        </span>
        <h1>Atlas</h1>
        <p className="subtitulo">
          Os símbolos que mais retornam pelos relatos do Arquivo, agrupados
          por domínio. Cada carta reúne sentidos observados, não definições
          fechadas.
        </p>
      </section>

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
                      {usos}{' '}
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

      <Ornamento />
    </>
  )
}
