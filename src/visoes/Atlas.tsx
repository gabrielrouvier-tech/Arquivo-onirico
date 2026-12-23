import { useMemo } from 'react'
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
  const sonhos = useMemo(() => [...SONHOS, ...carregarSonhosProprios()], [])

  const usosPorSimbolo = useMemo(() => {
    const mapa = new Map<string, number>()
    for (const s of sonhos) {
      for (const id of s.simbolos) {
        mapa.set(id, (mapa.get(id) ?? 0) + 1)
      }
    }
    return mapa
  }, [sonhos])

  const dominios = useMemo(() => {
    const grupos = new Map<string, typeof SIMBOLOS>()
    for (const s of SIMBOLOS) {
      const lista = grupos.get(s.dominio) ?? []
      lista.push(s)
      grupos.set(s.dominio, lista)
    }
    for (const lista of grupos.values()) {
      lista.sort(
        (a, b) =>
          (usosPorSimbolo.get(b.id) ?? 0) - (usosPorSimbolo.get(a.id) ?? 0) ||
          a.nome.localeCompare(b.nome),
      )
    }
    return [...grupos.entries()]
  }, [usosPorSimbolo])

  return (
    <>
      <section className="visao-cab">
        <span className="antetitulo">Catálogo de símbolos recorrentes</span>
        <h1>Atlas</h1>
        <p className="subtitulo">
          Os símbolos que mais retornam pelos relatos do Arquivo, agrupados por
          domínio. Cada carta reúne sentidos observados, não definições
          fechadas.
        </p>
      </section>

      <div className="dominios">
        {dominios.map(([dominio, simbolos]) => (
          <section key={dominio} className="dominio-bloco">
            <h2>{ROTULO_DOMINIO[dominio] ?? dominio}</h2>
            <div className="atlas-grade">
              {simbolos.map((s) => (
                <article key={s.id} className="atlas-carta">
                  <h3>{s.nome}</h3>
                  <span className="atlas-usos">
                    {usosPorSimbolo.get(s.id) ?? 0}{' '}
                    {(usosPorSimbolo.get(s.id) ?? 0) === 1
                      ? 'sonho registrado'
                      : 'sonhos registrados'}
                  </span>
                  <div className="atlas-significados">
                    {s.significados.map((m) => (
                      <em key={m}>{m}</em>
                    ))}
                  </div>
                  <p className="atlas-nota">{s.nota}</p>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>

      <Ornamento />
    </>
  )
}
