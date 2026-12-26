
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
          background:
            radial-gradient(ellipse at 50% 62%, #1b2940 0%, #111a2b 62%);
          color: #dfcfaa;
          font-family: Georgia, serif;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .entrada-marca {
          margin-top: 82px;
          text-align: center;
          letter-spacing: 7px;
          font-size: clamp(19px, 5vw, 25px);
          line-height: 1.5;
          color: #e0d1ae;
          animation: entrada-aparecer 1.5s ease both;
        }

        .entrada-marca span {
          display: block;
          font-size: 9px;
          letter-spacing: 2.5px;
          margin-top: 13px;
          opacity: .75;
        }

        .entrada-cena {
          width: 100%;
          max-width: 560px;
          height: 570px;
          position: relative;
          margin-top: 5px;
        }

        .entrada-desenho {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
        }

        .entrada-linha {
          fill: none;
          stroke: #bba77e;
          stroke-width: 1;
          opacity: .48;
          stroke-linecap: round;
        }

        .entrada-corpo {
          fill: none;
          stroke: #dfcba5;
          stroke-width: 1.65;
          stroke-linecap: round;
          stroke-linejoin: round;
          opacity: .94;
        }

        .entrada-detalhe {
          fill: none;
          stroke: #c9b58d;
          stroke-width: 1;
          stroke-linecap: round;
          opacity: .8;
        }

        .entrada-menu {
          position: absolute;
          z-index: 2;
          transform: translate(-50%, 14px);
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
          font-size: 27px;
          margin-bottom: 8px;
          line-height: 1;
          color: #ddc99e;
        }

        .entrada-menu:active {
          color: #fff0cf;
          transform: translate(-50%, -2px);
        }

        .entrada-arquivo { left: 18%; top: 27%; animation-delay: .5s; }
        .entrada-atlas { left: 82%; top: 27%; animation-delay: .8s; }
        .entrada-meus { left: 18%; top: 46%; animation-delay: 1.1s; }
        .entrada-registrar { left: 82%; top: 46%; animation-delay: 1.4s; }

        .entrada-estrela {
          fill: #d8c49e;
          opacity: .8;
          animation: entrada-pulsar 3s ease-in-out infinite;
        }

        .entrada-orbita {
          fill: none;
          stroke: #bba77e;
          stroke-width: .8;
          opacity: .32;
          stroke-dasharray: 2 7;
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
          .entrada-marca { margin-top: 65px; }
          .entrada-cena { height: 620px; }
          .entrada-menu { font-size: 14px; }
        }

        @media (max-height: 750px) {
          .entrada-marca { margin-top: 45px; }
          .entrada-cena { height: 530px; }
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
        <span>BIBLIOTECA DE SONHOS COMPARTILHADOS</span>
      </div>

      <section className="entrada-cena" aria-label="Navegação do Arquivo Onírico">
        <svg
          className="entrada-desenho"
          viewBox="0 0 390 570"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
        >
          {/* Caminhos de projeção */}
          <g className="entrada-linha">
            <path d="M145 385 C105 325 78 275 70 205" />
            <path d="M185 390 C160 320 155 270 155 205" />
            <path d="M225 390 C250 320 255 270 250 205" />
            <path d="M260 390 C300 325 325 275 320 205" />
          </g>

          {/* Órbita delicada */}
          <path
            className="entrada-orbita"
            d="M24 300 C85 230 305 230 366 300 C320 370 75 370 24 300 Z"
          />

          {/* Corpo humano deitado de lado */}
          <g className="entrada-corpo">
            {/* Travesseiro */}
            <path d="M45 405 C38 390 48 374 65 371 C82 367 102 374 113 388" />
            <path d="M46 407 C61 416 89 418 111 407" />

            {/* Cabeça e rosto em perfil */}
            <path d="M83 379 C69 371 65 353 70 338 C75 319 94 308 112 315 C131 322 138 341 131 358 C127 369 118 378 106 382" />
            <path d="M70 345 C62 337 61 328 66 318 C73 300 94 293 112 300 C128 306 138 319 139 333" />
            <path d="M74 318 C84 301 104 296 121 309" />
            <path d="M78 312 C94 298 114 303 128 317" />
            <path d="M72 326 C67 339 70 353 79 363" />
            <path d="M130 346 C136 349 139 353 135 357" />
            <path d="M129 357 C126 361 122 362 118 361" />
            <path d="M119 367 C114 371 108 373 103 372" />

            {/* Pescoço e costas */}
            <path d="M105 381 C119 385 132 390 144 402 C157 416 174 424 194 424" />
            <path d="M131 373 C143 378 154 387 165 395 C183 408 205 409 225 399" />

            {/* Tronco e cintura */}
            <path d="M139 389 C153 370 174 359 197 359 C218 358 233 370 250 380" />
            <path d="M144 403 C166 423 194 434 220 424 C238 417 250 399 266 393" />

            {/* Braço próximo ao corpo */}
            <path d="M143 390 C129 400 119 412 111 425 C106 434 112 443 123 440 C140 436 154 419 169 411" />
            <path d="M150 400 C137 411 129 423 123 433" />

            {/* Braço repousando sobre o tronco */}
            <path d="M178 375 C190 386 204 393 218 395 C231 397 242 391 250 383" />
            <path d="M183 383 C198 393 211 400 224 400" />

            {/* Quadril e pernas recolhidas */}
            <path d="M220 424 C237 432 252 428 263 416 C275 403 280 385 294 378 C309 370 328 378 332 391 C335 403 324 412 311 417" />
            <path d="M220 424 C237 443 255 451 274 446 C291 442 303 426 316 422 C329 418 342 425 345 437" />
            <path d="M263 416 C278 429 293 438 309 438 C325 438 339 429 345 437" />
            <path d="M294 378 C308 367 326 365 338 374" />
            <path d="M311 417 C326 413 340 417 350 428" />
            <path d="M345 437 C353 446 346 455 332 457" />

            {/* Contorno suave do lençol */}
            <path d="M90 449 C145 472 215 470 267 456 C310 445 342 453 365 466" />
            <path d="M113 461 C168 485 238 486 291 470" />
          </g>

          {/* Linhas de detalhe do cabelo, roupa e corpo */}
          <g className="entrada-detalhe">
            <path d="M77 334 C83 319 99 311 114 318" />
            <path d="M88 375 C96 381 106 383 115 379" />
            <path d="M157 397 C175 411 191 415 207 412" />
            <path d="M246 407 C259 397 267 387 274 376" />
            <path d="M275 448 C292 453 312 448 326 441" />
          </g>

          {/* Pequenos pontos de luz */}
          <g>
            <path className="entrada-estrela" d="M195 82 L199 94 L211 98 L199 102 L195 114 L191 102 L179 98 L191 94 Z" />
            <path className="entrada-estrela" d="M55 255 L58 263 L66 266 L58 269 L55 277 L52 269 L44 266 L52 263 Z" />
            <path className="entrada-estrela" d="M335 255 L338 263 L346 266 L338 269 L335 277 L332 269 L324 266 L332 263 Z" />
            <circle cx="105" cy="220" r="1.5" fill="#d8c49e" />
            <circle cx="285" cy="220" r="1.5" fill="#d8c49e" />
            <circle cx="195" cy="245" r="1.5" fill="#d8c49e" />
          </g>
        </svg>

        <button className="entrada-menu entrada-arquivo" onClick={() => navegar('/arquivo')}>
          <span>▤</span>Arquivo
        </button>

        <button className="entrada-menu entrada-atlas" onClick={() => navegar('/atlas')}>
          <span>✧</span>Atlas
        </button>

        <button className="entrada-menu entrada-meus" onClick={() => navegar('/meus-sonhos')}>
          <span>☾</span>Meus sonhos
        </button>

        <button className="entrada-menu entrada-registrar" onClick={() => navegar('/registrar')}>
          <span>✦</span>Registrar
        </button>
      </section>
    </main>
  )
}
