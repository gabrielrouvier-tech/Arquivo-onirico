
import { useNavigate } from 'react-router-dom'

export function Entrada() {
  const navegar = useNavigate()

  return (
    <main className="entrada">
      <style>{`
        .entrada {
          min-height: 100svh;
          position: relative;
          overflow: hidden;
          background: #111a2b;
          color: #d8c9a8;
          font-family: Georgia, serif;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .entrada-marca {
          margin-top: 55px;
          text-align: center;
          letter-spacing: 7px;
          font-size: 20px;
          line-height: 1.5;
          text-transform: uppercase;
          animation: entrada-aparecer 1.5s ease both;
        }

        .entrada-marca span {
          display: block;
          font-size: 10px;
          letter-spacing: 4px;
          margin-top: 8px;
          opacity: .75;
        }

        .entrada-cena {
          width: 100%;
          max-width: 520px;
          height: min(690px, 78svh);
          min-height: 570px;
          position: relative;
          margin-top: 12px;
        }

        .entrada-desenho {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
        }

        .entrada-linha {
          fill: none;
          stroke: #cbb991;
          stroke-width: 1;
          opacity: .65;
          stroke-linecap: round;
        }

        .entrada-corpo {
          fill: none;
          stroke: #dfcba5;
          stroke-width: 1.5;
          stroke-linecap: round;
          stroke-linejoin: round;
          opacity: .9;
        }

        .entrada-menu {
          position: absolute;
          z-index: 2;
          transform: translate(-50%, 18px);
          opacity: 0;
          border: 0;
          background: transparent;
          color: #e2d2b0;
          font-family: Georgia, serif;
          text-transform: uppercase;
          letter-spacing: 2px;
          font-size: 13px;
          padding: 12px 5px;
          cursor: pointer;
          text-align: center;
          animation: entrada-subir .9s ease forwards;
        }

        .entrada-menu span {
          display: block;
          font-size: 25px;
          margin-bottom: 7px;
          line-height: 1;
          color: #d7c39b;
        }

        .entrada-menu:active {
          color: #fff0cf;
          transform: translate(-50%, -3px);
        }

        .entrada-arquivo { left: 19%; top: 32%; animation-delay: .4s; }
        .entrada-atlas { left: 81%; top: 32%; animation-delay: .8s; }
        .entrada-meus { left: 19%; top: 49%; animation-delay: 1.2s; }
        .entrada-registrar { left: 81%; top: 49%; animation-delay: 1.6s; }

        .entrada-estrela {
          fill: #d8c49e;
          opacity: .8;
          animation: entrada-pulsar 3s ease-in-out infinite;
        }

        @keyframes entrada-subir {
          to { opacity: 1; transform: translate(-50%, 0); }
        }

        @keyframes entrada-aparecer {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes entrada-pulsar {
          0%, 100% { opacity: .35; }
          50% { opacity: 1; }
        }

        @media (min-width: 600px) {
          .entrada-marca { margin-top: 45px; }
          .entrada-cena { height: 700px; }
          .entrada-menu { font-size: 15px; }
        }

        @media (max-height: 700px) {
          .entrada-marca { margin-top: 25px; }
          .entrada-cena { min-height: 520px; height: 75svh; }
        }

        @media (prefers-reduced-motion: reduce) {
          .entrada *,
          .entrada *::before,
          .entrada *::after {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>

      <div className="entrada-marca">
        ARQUIVO ONÍRICO
        <span>SONHOS · SÍMBOLOS · CONEXÕES</span>
      </div>

      <section className="entrada-cena" aria-label="Navegação do Arquivo Onírico">
        <svg
          className="entrada-desenho"
          viewBox="0 0 390 700"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {/* Linhas de projeção */}
          <path className="entrada-linha" d="M155 490 C110 410 55 365 74 275" />
          <path className="entrada-linha" d="M185 485 C165 400 160 345 150 270" />
          <path className="entrada-linha" d="M220 490 C240 405 250 345 245 270" />
          <path className="entrada-linha" d="M250 495 C300 410 335 355 316 275" />

          {/* Órbitas */}
          <path className="entrada-linha" d="M20 350 C80 285 300 285 370 350" opacity=".4" />
          <path className="entrada-linha" d="M25 420 C100 485 290 485 365 420" opacity=".35" />

          {/* Corpo deitado de lado */}
          <g className="entrada-corpo">
            {/* Cabeça e perfil */}
            <path d="M64 515 C48 507 43 488 51 473 C57 459 76 453 91 461 C105 468 109 483 103 497 C99 507 91 513 82 517" />
            <path d="M50 482 C42 478 38 473 35 467" />
            <path d="M52 474 C49 458 61 448 78 449 C95 448 108 460 111 475" />

            {/* Pescoço, costas e tronco */}
            <path d="M82 517 C96 530 112 531 126 526 C147 519 158 503 180 501 C206 497 220 512 241 520 C260 528 279 527 298 532" />
            <path d="M104 500 C119 512 133 514 148 508 C164 501 172 489 192 489 C211 489 224 500 242 508" />

            {/* Braço apoiado */}
            <path d="M111 526 C130 543 150 550 175 547 C192 545 207 535 222 535" />
            <path d="M119 530 C136 540 155 542 171 538" />

            {/* Quadril e pernas */}
            <path d="M220 520 C241 536 251 550 270 553 C290 557 309 548 330 550 C348 552 357 560 365 566" />
            <path d="M223 536 C242 553 250 570 271 575 C295 581 321 570 344 576 C354 578 361 582 368 586" />
            <path d="M298 532 C312 540 325 542 338 542" />
            <path d="M365 566 C374 570 378 576 372 582 C365 589 351 590 338 590" />

            {/* Cabelo */}
            <path d="M48 472 C38 457 46 440 62 436 C77 428 96 437 105 450" />
            <path d="M53 458 C63 443 82 440 96 450" />
            <path d="M58 451 C70 438 87 440 99 448" />
          </g>

          {/* Pequenas estrelas */}
          <path className="entrada-estrela" d="M195 180 L198 190 L208 193 L198 196 L195 206 L192 196 L182 193 L192 190 Z" />
          <path className="entrada-estrela" d="M74 390 L76 397 L83 399 L76 401 L74 408 L72 401 L65 399 L72 397 Z" />
          <path className="entrada-estrela" d="M316 390 L318 397 L325 399 L318 401 L316 408 L314 401 L307 399 L314 397 Z" />
        </svg>

        <button
          className="entrada-menu entrada-arquivo"
          onClick={() => navegar('/arquivo')}
        >
          <span>▤</span>
          Arquivo
        </button>

        <button
          className="entrada-menu entrada-atlas"
          onClick={() => navegar('/atlas')}
        >
          <span>✧</span>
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
          <span>✦</span>
          Registrar
        </button>
      </section>
    </main>
  )
}
