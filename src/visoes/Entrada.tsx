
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
          top: 8%;
          width: 58%;
          height: 78%;
          pointer-events: none;
          filter: blur(35px);
          opacity: .48;
          border-radius: 50%;
        }

        .entrada::before {
          left: -25%;
          background:
            radial-gradient(ellipse at 25% 25%, rgba(117, 139, 159, .42), transparent 48%),
            radial-gradient(ellipse at 75% 48%, rgba(87, 111, 139, .35), transparent 50%),
            radial-gradient(ellipse at 30% 75%, rgba(159, 150, 135, .22), transparent 45%);
        }

        .entrada::after {
          right: -25%;
          background:
            radial-gradient(ellipse at 75% 25%, rgba(117, 139, 159, .42), transparent 48%),
            radial-gradient(ellipse at 25% 52%, rgba(87, 111, 139, .35), transparent 50%),
            radial-gradient(ellipse at 70% 78%, rgba(159, 150, 135, .22), transparent 45%);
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
          width: 100%;
          max-width: 560px;
          height: 590px;
          margin-top: 12px;
          z-index: 1;
        }

        .entrada-fios {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          overflow: visible;
          pointer-events: none;
        }

        .entrada-fios path {
          fill: none;
          stroke: #c9b58e;
          stroke-width: .65;
          stroke-linecap: round;
          opacity: .65;
          stroke-dasharray: 100;
          stroke-dashoffset: 100;
          animation: fio-aparecer 1.8s ease forwards;
        }

        .entrada-fios path:nth-child(1) {
          animation-delay: .3s;
        }

        .entrada-fios path:nth-child(2) {
          animation-delay: .6s;
        }

        .entrada-fios path:nth-child(3) {
          animation-delay: .9s;
        }

        .entrada-fios path:nth-child(4) {
          animation-delay: 1.2s;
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

        @keyframes fio-aparecer {
          to {
            stroke-dashoffset: 0;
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

          .entrada-fios path {
            animation: none;
            stroke-dashoffset: 0;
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
        <svg
          className="entrada-fios"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M 29 30 C 33 28, 37 34, 43 32" />
          <path d="M 71 30 C 67 28, 63 34, 57 32" />
          <path d="M 29 48 C 34 46, 37 52, 43 50" />
          <path d="M 71 48 C 66 46, 63 52, 57 50" />
        </svg>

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
