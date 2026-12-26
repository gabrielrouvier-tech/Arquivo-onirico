
import { useEffect } from 'react'
import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom'

import { Cabecalho } from './componentes/Cabecalho'
import { Entrada } from './visoes/Entrada'
import { Arquivo } from './visoes/Arquivo'
import { Registrar } from './visoes/Registrar'
import { Atlas } from './visoes/Atlas'
import { DetalheSonho } from './visoes/DetalheSonho'
import { DetalheSimbolo } from './visoes/DetalheSimbolo'
import { MeusSonhos } from './visoes/MeusSonhos'
import { Conta } from './visoes/Conta'

import './app.css'

function RolarTopo() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

function Rodape() {
  return (
    <footer className="rodape">
      <span>ARQUIVO ONÍRICO</span>
      <span className="rodape-nota">
        Os relatos são preservados como foram escritos. As interpretações
        pertencem a quem as assina.
      </span>
    </footer>
  )
}

function AppConteudo() {
  const { pathname } = useLocation()
  const telaEntrada = pathname === '/'

  return (
    <>
      {!telaEntrada && <Cabecalho />}

      <main className={telaEntrada ? '' : 'conteudo'}>
        <Routes>
          <Route path="/" element={<Entrada />} />
          <Route path="/arquivo" element={<Arquivo />} />
          <Route path="/registrar" element={<Registrar />} />
          <Route path="/meus-sonhos" element={<MeusSonhos />} />
          <Route path="/conta" element={<Conta />} />
          <Route path="/atlas" element={<Atlas />} />
          <Route path="/atlas/:id" element={<DetalheSimbolo />} />
          <Route path="/sonho/:id" element={<DetalheSonho />} />
          <Route path="*" element={<Entrada />} />
        </Routes>
      </main>

      {!telaEntrada && <Rodape />}
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <RolarTopo />
      <AppConteudo />
    </BrowserRouter>
  )
}
