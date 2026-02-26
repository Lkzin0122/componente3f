import { SpeedInsights } from '@vercel/speed-insights/react';
import Botao from "./componentes/Botao"
import Caixa from "./componentes/Caixa"
import Etiqueta from "./componentes/Etiqueta"

const App = ()=> {
  
  return (
    <>
    
      <h3>Aula Retomada Componentes</h3>
      <Etiqueta texto="Texto enviado pelo App" />
      <Etiqueta texto="Corinthians meu AMOR"/>
      <Etiqueta />
      <Caixa />
      <Botao />
      <SpeedInsights /> 
    </>
    
  )
}

export default App