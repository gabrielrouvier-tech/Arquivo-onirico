
import { useNavigate } from 'react-router-dom'

export function Entrada() {
  const navegar = useNavigate()

  return (
    <main className="entrada">
      <style>{`
        .entrada {
          min-height: 100svh;
          overflow: hidden;
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          color: #dfcfad;
          background: #111a2b;
          font-family: Georgia, serif;
          isolation: isolate;
        }

        .entrada::before,
        .entrada::after {
          content: "";
          position: absolute;
          z-index: 0;
          top: 0;
          width: 75%;
          height: 100%;
          pointer-events: none;
          filter: blur(48px);
          opacity: .85;
          border-radius: 50%;
        }

        .entrada::before {
          left: -38%;
          background:
            radial-gradient(
              ellipse at 30% 25%,
              rgba(133, 153, 174, .55),
              transparent 55%
            ),
            radial-gradient(
              ellipse at 75% 50%,
              rgba(91, 119, 151, .48),
              transparent 52%
            ),
            radial-gradient(
              ellipse at 35% 80%,
              rgba(160, 151, 137, .32),
              transparent 48%
            );
        }

        .entrada::after {
          right: -38%;
          background:
            radial-gradient(
              ellipse at 70% 25%,
              rgba(133, 153, 174, .55),
              transparent 55%
            ),
            radial-gradient(
              ellipse at 25% 50%,
              rgba(91, 119, 151, .48),
              transparent 52%
            ),
            radial-gradient(
              ellipse at 65% 80%,
              rgba(160, 151, 137, .32),
              transparent 48%
            );
        }

        .entrada-marca {
          position: relative;
          z-index: 1;
          margin-top: 105px;
          text-align: center;
          font-size: clamp(19px, 5vw, 25px);
          letter-spacing: 7px;
          line-height: 1.5;
          color: #e0d1ae;
        }

        .entrada-marca span {
          display: block;
          margin-top: 12px;
          font-size: 9px;
          letter-spacing: 2px;
          opacity: .75;
        }

        .entrada-cena {
          position: relative;
          z-index: 1;
          width: 100%;
          max-width: 560px;
          height: 590px;
          margin-top: 12px;
        }

        .entrada-menu {
          position: absolute;
          z-index: 2;
          transform: translate(-50%, 12px);
          opacity: 0;
          border: 0;
          background: transparent;
          color: #e2d2b0;
          font-family: Georgia, serif;
          text-transform: uppercase;
          letter-spacing: 2px;
          font-size: 12px;
          padding: 12px 5px;
          cursor: pointer;
          text-align: center;
          white-space: nowrap;
          animation: entrada-subir .9s ease forwards;
        }

        .entrada-menu span {
          display: block;
          font-size: 23px;
          margin-bottom: 8px;
          line-height: 1;
          color: #d9c49b;
        }

        .entrada-menu:active {
          color: #fff0cf;
        }

        .entrada-arquivo {
          left: 19%;
          top: 25%;
          animation-delay: .3s;
        }

        .entrada-atlas {
          left: 81%;
          top: 25%;
          animation-delay: .6s;
        }

        .entrada-meus {
          left: 19%;
          top: 43%;
          animation-delay: .9s;
        }

        .entrada-registrar {
          left: 81%;
          top: 43%;
          animation-delay: 1.2s;
        }

        @keyframes entrada-subir {
          to {
            opacity: 1;
            transform: translate(-50%, 0);
          }
        }

        @media (min-width: 600px) {
          .entrada-marca {
            margin-top: 75px;
          }

          .entrada-cena {
            height: 650px;
          }

          .entrada-menu {
            font-size: 14px;
          }
        }

        @media (max-height: 750px) {
          .entrada-marca {
            margin-top: 55px;
          }

          .entrada-cena {
            height: 540px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .entrada-menu {
            animation: none;
            opacity: 1;
            transform: translate(-50%, 0);
          }
        }
      `}</style>

      <div className="entrada-marca">
        ARQUIVO ONÍRICO
        <span>BIBLIOTECA DE SONHOS COMPARTILHADOS</span>
      </div>

      <section
        className="entrada-cena"
        aria-label="Navegação do Arquivo Onírico"
      >
        <button
          className="entrada-menu entrada-arquivo"
          onClick={() => navegar('/arquivo')}
        >
          <span>✧</span>
          Arquivo
        </button>

        <button
          className="entrada-menu entrada-atlas"
          onClick={() => navegar('/atlas')}
        >
          <span>▤</span>
          Atlas
        </button>

        <button
          className="entrada-menu entrada-meus"
          onClick={() => navegar('/meus-sonhos')}
        >
          <span>☾</span>
          Meus sonhos
        </button>

        <button
          className="entrada-menu entrada-registrar"
          onClick={() => navegar('/registrar')}
        >
          <span>✎</span>
          Registrar
        </button>
      </section>
    </main>
  )
}
