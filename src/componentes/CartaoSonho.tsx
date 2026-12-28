
import type { Sonho, QualidadeSonho } from '../tipos'
import { formatarData, rotuloVisibilidade } from '../dadosLocal'
import { SIMBOLOS } from '../dados'

interface Props {
  sonho: Sonho
  simbolosNome?: string[]
  onAbrir: (id: string) => void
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

const ROTULOS_QUALIDADE: Record<QualidadeSonho, string> = {
  comum: 'Comum',
  lucido: 'Lúcido',
  projecao_astral: 'Projeção Astral',
}

export function CartaoSonho({ sonho, simbolosNome, onAbrir }: Props) {
  const nomes =
    simbolosNome ??
    sonho.simbolos
      .map((id) => SIMBOLOS.find((s) => s.id === id)?.nome)
      .filter((n): n is string => Boolean(n))

  const qualidade = obterQualidade(sonho)

  return (
    <article
      className={`cartao-sonho${sonho.visibilidade === 'privado' ? ' privado' : ''}`}
      onClick={() => onAbrir(sonho.id)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onAbrir(sonho.id)
        }
      }}
    >
      <header className="cartao-topo">
        <span className="cartao-data">{formatarData(sonho.data)}</span>
        <span className="cartao-lacre">
          {rotuloVisibilidade(sonho.visibilidade)}
          {' · '}
          {ROTULOS_QUALIDADE[qualidade]}
        </span>
      </header>

      <h3>{sonho.titulo}</h3>

      <p className="cartao-trecho">
        {sonho.relato.length > 180
          ? sonho.relato.slice(0, 180).trimEnd() + '…'
          : sonho.relato}
      </p>

      <footer className="cartao-pe">
        <span className="cartao-autor">{sonho.autor}</span>

        <span className="cartao-tags">
          {nomes.slice(0, 3).map((n) => (
            <em key={n}>{n}</em>
          ))}
          {nomes.length > 3 && <em className="mais">+{nomes.length - 3}</em>}
        </span>
      </footer>
    </article>
  )
}
