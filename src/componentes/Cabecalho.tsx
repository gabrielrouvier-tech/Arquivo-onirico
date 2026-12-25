
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { carregarPerfil, salvarPerfil } from '../dadosLocal'

export function Cabecalho() {
  const navegar = useNavigate()
  const perfil = carregarPerfil()
  const [aberto, setAberto] = useState(false)
  const [nome, setNome] = useState(perfil?.pseudonimo ?? '')

  function guardar() {
    const limpo = nome.trim()
    if (!limpo) return
    salvarPerfil({
      pseudonimo: limpo,
      criadoEm: perfil?.criadoEm ?? new Date().toISOString(),
    })
    setAberto(false)
    navegar('/registrar')
  }

  return (
    <header className="cabecalho">
      <div className="cabecalho-int">
        <button className="marca" onClick={() => navegar('/')} type="button">
          <span className="marca-sigla" aria-hidden="true">
            AO
          </span>
          <span className="marca-nome">
            Arquivo
            <strong>Onírico</strong>
          </span>
        </button>

        <nav className="nav">
          <button type="button" onClick={() => navegar('/')} className="nav-item">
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

        <button
          type="button"
          className="pseudonimo"
          onClick={() => setAberto(true)}
          title="Definir pseudônimo"
        >
          {perfil ? perfil.pseudonimo : 'Escolher pseudônimo'}
        </button>
      </div>

      {aberto && (
        <div
          className="veu"
          onClick={(e) => {
            if (e.target === e.currentTarget) setAberto(false)
          }}
        >
          <div className="modal" role="dialog" aria-modal="true">
            <h2>Pseudônimo</h2>
            <p className="modal-nota">
              No Arquivo Onírico você é conhecido apenas pelo seu pseudônimo.
              Nenhum e-mail é exibido publicamente.
            </p>
            <input
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              placeholder="Ex.: Agathe V."
              maxLength={40}
              autoFocus
              onKeyDown={(e) => {
                if (e.key === 'Enter') guardar()
              }}
            />
            <div className="modal-acoes">
              <button
                type="button"
                className="btn-fantasma"
                onClick={() => setAberto(false)}
              >
                Cancelar
              </button>
              <button
                type="button"
                className="btn-principal"
                onClick={guardar}
                disabled={!nome.trim()}
              >
                Guardar
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
