import styled from 'styled-components'

// 1. Criamos o componente estilizado para substituir o <header>
const CabecalhoEstilizado = styled.header`
  background-color: var(--cor-secundaria);
  color: var(--cor-principal);
  text-align: center;
  padding: 24px 0;
`

// 2. Opcional: Você também pode criar um estilo para o <h1> se desejar
// const Titulo = styled.h1`
//   margin: 0;
// `

const Cabecalho = () => (
  <CabecalhoEstilizado>
    <h1>EBAC Jobs</h1>
  </CabecalhoEstilizado>
)

export default Cabecalho
