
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

.entrada-marca,
.entrada-cena {
  position: relative;
  z-index: 1;
}


        .entrada-marca {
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
        }

        .entrada-desenho {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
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

        .entrada-arquivo { left: 19%; top: 25%; animation-delay: .3s; }
        .entrada-atlas { left: 81%; top: 25%; animation-delay: .6s; }
        .entrada-meus { left: 19%; top: 43%; animation-delay: .9s; }
        .entrada-registrar { left: 81%; top: 43%; animation-delay: 1.2s; }

        @keyframes entrada-subir {
          to { opacity: 1; transform: translate(-50%, 0); }
        }

        @media (min-width: 600px) {
          .entrada-marca { margin-top: 75px; }
          .entrada-cena { height: 650px; }
          .entrada-menu { font-size: 14px; }
        }

        @media (max-height: 750px) {
          .entrada-marca { margin-top: 55px; }
          .entrada-cena { height: 540px; }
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

      <section className="entrada-cena" aria-label="Navegação do Arquivo Onírico">
        <svg
          className="entrada-desenho"
          viewBox="0 0 390 590"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="pele" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#e4d3b2" />
              <stop offset="55%" stopColor="#c6ad87" />
              <stop offset="100%" stopColor="#927b62" />
            </linearGradient>

            <linearGradient id="tecido" x1="0" y1="0" x2="0.8" y2="1">
              <stop offset="0%" stopColor="#536079" />
              <stop offset="100%" stopColor="#25354c" />
            </linearGradient>

            <linearGradient id="cabelo" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#b9a47f" />
              <stop offset="100%" stopColor="#665b50" />
            </linearGradient>
          </defs>

          {/* Superfície de repouso */}
          <path
            d="M28 486 C90 466 151 477 203 480 C267 485 320 469 365 486"
            fill="none"
            stroke="#8f806b"
            strokeWidth="1.2"
            opacity=".45"
          />

          {/* Travesseiro */}
          <path
            d="M34 408 C40 384 73 375 111 385 C139 392 151 416 139 435 C126 456 84 458 51 443 C34 436 28 423 34 408Z"
            fill="#29364a"
            stroke="#c5b18d"
            strokeWidth="1.4"
          />
          <path
            d="M45 410 C67 395 104 395 128 412"
            fill="none"
            stroke="#9c8b70"
            strokeWidth="1"
            opacity=".65"
          />

          {/* Cabelo atrás da cabeça */}
          <path
            d="M49 396 C31 374 39 339 65 322 C91 302 126 310 141 335
              C153 355 142 386 124 403 C112 416 94 423 75 417Z"
            fill="url(#cabelo)"
            stroke="#d3bd97"
            strokeWidth="1.5"
          />

          {/* Cabeça */}
          <path
            d="M65 359 C66 336 85 321 108 325 C132 329 143 351 135 373
              C131 387 119 397 105 400 C91 403 77 393 70 379Z"
            fill="url(#pele)"
            stroke="#e2cfaa"
            strokeWidth="1.5"
          />

          {/* Perfil do rosto */}
          <path
            d="M132 354 C139 358 143 364 139 369
              C136 372 131 371 128 375
              C126 383 119 389 110 390"
            fill="none"
            stroke="#756650"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M123 347 C127 345 131 347 133 350"
            fill="none"
            stroke="#6f604f"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M119 382 C123 383 126 381 129 379"
            fill="none"
            stroke="#8c705d"
            strokeWidth="1.2"
            strokeLinecap="round"
          />

          {/* Mechas de cabelo */}
          <g fill="none" stroke="#554e47" strokeWidth="2" strokeLinecap="round" opacity=".85">
            <path d="M51 377 C43 351 58 326 81 319" />
            <path d="M59 388 C48 367 58 341 78 329" />
            <path d="M70 397 C57 379 67 350 91 333" />
            <path d="M80 401 C70 383 80 356 104 337" />
            <path d="M92 402 C86 382 100 358 120 347" />
          </g>

          {/* Pescoço */}
          <path
            d="M113 393 C122 403 133 410 147 412 L166 397
              C156 385 146 377 135 374"
            fill="url(#pele)"
            stroke="#d6c29e"
            strokeWidth="1.2"
          />

          {/* Corpo e roupa: tronco, quadril e pernas */}
          <path
            d="M139 397
              C157 390 177 389 194 398
              C216 409 232 421 254 419
              C277 416 289 401 306 399
              C326 397 345 410 344 426
              C343 443 326 449 308 448
              C288 447 274 438 257 440
              C238 443 222 461 198 463
              C174 466 154 455 135 448
              C119 442 106 435 95 430
              C113 419 128 407 139 397Z"
            fill="url(#tecido)"
            stroke="#d5c19b"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />

          {/* Ombro e braço de cima */}
          <path
            d="M151 403 C165 394 180 398 190 410
              C200 422 211 431 224 432
              C238 433 248 423 258 417
              C266 412 275 416 275 424
              C275 434 260 444 246 449
              C224 457 205 448 189 438
              C173 428 160 420 151 403Z"
            fill="url(#pele)"
            stroke="#e0cba5"
            strokeWidth="1.4"
          />

          {/* Mão repousada */}
          <path
            d="M258 417 C267 407 276 404 282 409
              C287 414 281 421 276 426
              C271 432 264 437 256 437"
            fill="url(#pele)"
            stroke="#e0cba5"
            strokeWidth="1.2"
          />

          {/* Braço de baixo, apoiado */}
          <path
            d="M146 414 C133 425 119 435 108 445
              C100 452 102 462 112 465
              C125 469 140 458 151 448
              C163 437 174 429 187 426"
            fill="url(#pele)"
            stroke="#dfcba6"
            strokeWidth="1.5"
          />

          {/* Mão próxima ao rosto */}
          <path
            d="M108 445 C101 438 94 435 89 440
              C84 445 91 452 98 456
              C103 460 108 462 114 461"
            fill="url(#pele)"
            stroke="#dfcba6"
            strokeWidth="1.2"
          />

          {/* Dobras do tecido */}
          <g fill="none" stroke="#b8a17c" strokeWidth="1" opacity=".65">
            <path d="M151 414 C169 425 184 439 202 442" />
            <path d="M172 401 C187 411 200 420 215 423" />
            <path d="M204 452 C223 447 236 435 249 432" />
            <path d="M272 435 C290 427 306 424 321 430" />
            <path d="M124 435 C138 442 150 449 161 453" />
          </g>

          {/* Perna dobrada em primeiro plano */}
          <path
            d="M195 458
              C217 465 233 477 248 488
              C265 501 286 502 305 495
              C322 489 339 489 350 500
              C360 511 353 523 338 526
              C313 532 286 521 265 522
              C239 523 218 510 199 493
              C185 481 173 469 165 464Z"
            fill="url(#tecido)"
            stroke="#d4c09a"
            strokeWidth="1.6"
          />

          {/* Pé */}
          <path
            d="M338 526 C349 528 360 523 364 516
              C367 509 361 501 350 500"
            fill="url(#pele)"
            stroke="#d8c39f"
            strokeWidth="1.3"
          />

          {/* Contorno sutil da roupa e das pernas */}
          <g fill="none" stroke="#bba782" strokeWidth="1" opacity=".7">
            <path d="M214 469 C230 479 246 495 263 501" />
            <path d="M267 516 C289 511 310 516 330 520" />
            <path d="M147 447 C163 454 178 459 193 461" />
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
          <span>♧</span>Registrar
        </button>
      </section>
    </main>
  )
}
