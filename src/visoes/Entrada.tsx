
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
          opacity: .48;
          background-repeat: no-repeat;
          background-size: 100% 100%;
        }

        .entrada::before {
          left: -20%;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 500 800'%3E%3Cg fill='none' stroke='%23b9b19c' stroke-width='1.2' opacity='.8'%3E%3Cpath d='M-80 180 C20 80 90 120 130 75 S240 30 280 100 S390 160 530 70'/%3E%3Cpath d='M-90 195 C10 95 100 140 140 95 S250 50 290 120 S400 180 540 90'/%3E%3Cpath d='M-100 210 C0 110 110 160 150 115 S260 70 300 140 S410 200 550 110'/%3E%3Cpath d='M-100 225 C0 125 120 180 160 135 S270 90 310 160 S420 220 550 130'/%3E%3Cpath d='M-80 500 C30 400 100 440 150 390 S260 350 300 420 S410 480 530 390'/%3E%3Cpath d='M-90 515 C20 415 110 455 160 405 S270 365 310 435 S420 495 540 405'/%3E%3Cpath d='M-100 530 C10 430 120 470 170 420 S280 380 320 450 S430 510 550 420'/%3E%3Cpath d='M-100 545 C10 445 130 485 180 435 S290 395 330 465 S440 525 550 435'/%3E%3Cpath d='M-90 690 C20 600 100 625 160 580 S270 550 320 610 S420 670 540 590'/%3E%3Cpath d='M-100 705 C10 615 110 640 170 595 S280 565 330 625 S430 685 550 605'/%3E%3C/g%3E%3C/svg%3E");
        }

        .entrada::after {
          right: -20%;
          transform: scaleX(-1);
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 500 800'%3E%3Cg fill='none' stroke='%23b9b19c' stroke-width='1.2' opacity='.8'%3E%3Cpath d='M-80 180 C20 80 90 120 130 75 S240 30 280 100 S390 160 530 70'/%3E%3Cpath d='M-90 195 C10 95 100 140 140 95 S250 50 290 120 S400 180 540 90'/%3E%3Cpath d='M-100 210 C0 110 110 160 150 115 S260 70 300 140 S410 200 550 110'/%3E%3Cpath d='M-100 225 C0 125 120 180 160 135 S270 90 310 160 S420 220 550 130'/%3E%3Cpath d='M-80 500 C30 400 100 440 150 390 S260 350 300 420 S410 480 530 390'/%3E%3Cpath d='M-90 515 C20 415 110 455 160 405 S270 365 310 435 S420 495 540 405'/%3E%3Cpath d='M-100 530 C10 430 120 470 170 420 S280 380 320 450 S430 510 550 420'/%3E%3Cpath d='M-100 545 C10 445 130 485 180 435 S290 395 330 465 S440 525 550 435'/%3E%3Cpath d='M-90 690 C20 600 100 625 160 580 S270 550 320 610 S420 670 540 590'/%3E%3Cpath d='M-100 705 C10 615 110 640 170 595 S280 565 330 625 S430 685 550 605'/%3E%3C/g%3E%3C/svg%3E");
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
