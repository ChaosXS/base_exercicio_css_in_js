import { useState } from 'react'
import FormVagas from './components/FormVagas'
import Header from './components/Cabecalho'
import Hero from './components/Hero'
import ListaVagas from './containers/ListaVagas'

import './global.css'

function App() {
  const [termo, setTermo] = useState('')
  return (
    <>
      <Header />
      <Hero />
      <div className="container">
        <FormVagas aoPesquisar={setTermo} />
        <ListaVagas termo={termo} />
      </div>
    </>
  )
}

export default App
