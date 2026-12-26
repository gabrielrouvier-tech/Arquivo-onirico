
import { useNavigate } from 'react-router-dom'

export function Entrada() {
  const navegar = useNavigate()

  return (
    <main className="entrada">
      <style>{`
        .entrada {
          min-height: 100svh;
          box-sizing: border-box;
          overflow: hidden;
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          color: #dfcfad;
          background: #111a2b;
          font-family: Georgia, serif;
          isolation: isolate;
          padding: 0 22px;
        }

        .entrada::before,
        .entrada::after {
          content: "";
          position: absolute;
          z-index: -1;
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
          margin-top: clamp(110px, 20vh, 180px);
          text-align: center;
          font-size: clamp(27px, 7vw, 38px);
          letter-spacing: 7px;
          line-height: 1.4;
          color: #e0d1ae;
          white-space: nowrap;
        }

        .entrada-marca span {
          display: block;
          margin-top: 16px;
          font-size: 10px;
          letter-spacing: 2.5px;
          opacity: .75;
          white-space: normal;
        }

        .entrada-menu {
          position: relative;
          z-index: 1;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 18px;
          width: 100%;
          max-width: 390px;
          margin-top: clamp(75px, 13vh, 115px);
        }

        .entrada-botao {
          min-height: 112px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 12px;
          border: 1px solid rgba(201, 181, 142, .42);
          border-radius: 3px;
          background: rgba(20, 31, 49, .38);
          color: #e2d2b0;
          font-family: Georgia, serif;
          font-size: 12px;
          letter-spacing: 2px;
          text-transform: uppercase;
          cursor: pointer;
          transition:
            background .3s ease,
            border-color .3s ease,
            transform .3s ease;
          animation: botao-aparecer .8s ease both;
        }

        .entrada-botao:nth-child(1) {
          animation-delay: .2s;
        }

        .entrada-botao:nth-child(2) {
          animation-delay: .4s;
        }

        .entrada-botao:nth-child(3) {
          animation-delay: .6s;
        }

        .entrada-botao:nth-child(4) {
          animation-delay: .8s;
        }

        .entrada-botao span {
          font-size: 25px;
          line-height: 1;
          color: #d9c49b;
        }

        .entrada-botao:active {
          transform: scale(.97);
          background: rgba(201, 181, 142, .12);
        }

        @keyframes botao-aparecer {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (min-width: 600px) {
          .entrada-menu {
            margin-top: 100px;
            gap: 22px;
          }

          .entrada-botao {
            min-height: 135px;
            font-size: 14px;
          }
        }

        @media (max-height: 700px) {
          .entrada-marca {
            margin-top: 65px;
          }

          .entrada-menu {
            margin-top: 55px;
          }

          .entrada-botao {
            min-height: 90px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .entrada-botao {
            animation: none;
          }
        }
      `}</style>

      <div className="entrada-marca">
        ARQUIVO ONÍRICO
        <span>BIBLIOTECA DE SONHOS COMPARTILHADOS</span>
      </div>

      <nav className="entrada-menu">
        <button
          className="entrada-botao"
          onClick={() => navegar('/arquivo')}
        >
          <span>✧</span>
          Arquivo
        </button>

        <button
          className="entrada-botao"
          onClick={() => navegar('/atlas')}
        >
          <span>▤</span>
          Atlas
        </button>

        <button
          className="entrada-botao"
          onClick={() => navegar('/meus-sonhos')}
        >
          <span>☾</span>
          Meus sonhos
        </button>

        <button
          className="entrada-botao"
          onClick={() => navegar('/registrar')}
        >
          <span>✎</span>
          Registrar
        </button>
      </nav>
    </main>
  )
}
