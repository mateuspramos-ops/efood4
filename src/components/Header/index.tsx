import { useState } from 'react'
import styled from 'styled-components'
import { Link } from 'react-router-dom'
import { useAppSelector } from '../../store/hooks'
import Carrinho from '../Carrinho'

const HeaderContainer = styled.header`
  background-color: var(--ink);
  padding: 20px 32px;
  position: sticky;
  top: 0;
  z-index: 100;
  border-bottom: 3px solid var(--saffron);
`

const Wrapper = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
`

const Logo = styled(Link)`
  font-family: var(--display);
  font-size: 1.6rem;
  font-weight: 600;
  color: var(--parchment);
  letter-spacing: -0.01em;

  span {
    color: var(--saffron);
    font-style: italic;
  }
`

const Tagline = styled.span`
  font-family: var(--mono);
  font-size: 0.68rem;
  color: var(--stone-light);
  letter-spacing: 0.04em;
  flex: 1;
  text-align: right;

  @media (max-width: 760px) {
    display: none;
  }
`

const BotaoCarrinho = styled.button`
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: var(--mono);
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  color: var(--ink);
  background-color: var(--saffron);
  border: 1.5px solid var(--ink);
  padding: 9px 14px;
  flex-shrink: 0;
  transition: background-color 0.2s, transform 0.15s;

  &:hover {
    background-color: var(--parchment);
  }

  &:active {
    transform: scale(0.96);
  }
`

const Badge = styled.span`
  background-color: var(--clay);
  color: var(--parchment);
  border-radius: 50%;
  width: 19px;
  height: 19px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.66rem;
  font-weight: 700;
`

const Header = () => {
  const [carrinhoAberto, setCarrinhoAberto] = useState(false)
  const itens = useAppSelector((state) => state.carrinho.itens)

  const totalItens = itens.reduce((acc, item) => acc + item.quantidade, 0)

  return (
    <HeaderContainer>
      <Wrapper>
        <Logo to="/">
          e<span>food</span>
        </Logo>
        <Tagline>cardápios com história — desde a cozinha até você</Tagline>

        <BotaoCarrinho onClick={() => setCarrinhoAberto(true)}>
          🛒 carrinho
          {totalItens > 0 && <Badge>{totalItens}</Badge>}
        </BotaoCarrinho>
      </Wrapper>

      <Carrinho aberto={carrinhoAberto} onFechar={() => setCarrinhoAberto(false)} />
    </HeaderContainer>
  )
}

export default Header
