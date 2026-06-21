import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import styled from 'styled-components'
import { useRestaurantes } from '../../hooks/useRestaurantes'
import PratoCard from '../../components/PratoCard'
import ModalProduto from '../../components/ModalProduto'
import { Prato } from '../../types'

const Banner = styled.section<{ $imagem: string }>`
  position: relative;
  height: 280px;
  background-image:
    linear-gradient(to bottom, rgba(27, 26, 23, 0.35), rgba(27, 26, 23, 0.92)),
    url(${({ $imagem }) => $imagem});
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: flex-end;
  padding: 32px;
`

const VoltarLink = styled(Link)`
  position: absolute;
  top: 20px;
  left: 32px;
  font-family: var(--mono);
  font-size: 0.74rem;
  color: var(--parchment);
  background-color: rgba(27, 26, 23, 0.6);
  border: 1px solid var(--parchment);
  padding: 6px 14px;
  border-radius: 20px;
  transition: background-color 0.2s;

  &:hover {
    background-color: var(--ink);
  }
`

const BannerConteudo = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  width: 100%;
`

const Tipo = styled.span`
  font-family: var(--mono);
  font-size: 0.72rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--saffron);
`

const Nome = styled.h1`
  font-family: var(--display);
  font-size: clamp(2rem, 5vw, 3rem);
  font-weight: 600;
  color: var(--parchment);
  margin: 6px 0 10px;
`

const Meta = styled.div`
  display: flex;
  gap: 18px;
  flex-wrap: wrap;
`

const MetaItem = styled.span`
  font-family: var(--mono);
  font-size: 0.78rem;
  color: var(--stone-light);
`

const CardapioSecao = styled.section`
  max-width: 760px;
  margin: 0 auto;
  padding: 48px 32px 80px;
`

const CardapioHeader = styled.div`
  text-align: center;
  margin-bottom: 36px;
`

const CardapioEyebrow = styled.p`
  font-family: var(--mono);
  font-size: 0.7rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--sage);
  margin-bottom: 8px;
`

const CardapioTitulo = styled.h2`
  font-family: var(--display);
  font-style: italic;
  font-size: 1.7rem;
  color: var(--ink);
`

const EstadoBox = styled.div`
  max-width: 760px;
  margin: 0 auto;
  padding: 64px 32px;
  text-align: center;
`

const EstadoTexto = styled.p`
  font-family: var(--mono);
  font-size: 0.85rem;
  color: var(--stone);
  border: 1px dashed var(--stone-light);
  display: inline-block;
  padding: 18px 28px;
`

const VoltarTexto = styled(Link)`
  display: block;
  margin-top: 18px;
  font-family: var(--mono);
  font-size: 0.78rem;
  color: var(--ink);
  text-decoration: underline;
`

const Restaurante = () => {
  const { id } = useParams()
  const { restaurantes, carregando, erro } = useRestaurantes()
  const [pratoSelecionado, setPratoSelecionado] = useState<Prato | null>(null)

  if (carregando) {
    return (
      <EstadoBox>
        <EstadoTexto>carregando cardápio…</EstadoTexto>
      </EstadoBox>
    )
  }

  if (erro) {
    return (
      <EstadoBox>
        <EstadoTexto>não foi possível carregar este restaurante. {erro}</EstadoTexto>
        <VoltarTexto to="/">← voltar para a lista de restaurantes</VoltarTexto>
      </EstadoBox>
    )
  }

  const restaurante = restaurantes.find((r) => r.id === Number(id))

  if (!restaurante) {
    return (
      <EstadoBox>
        <EstadoTexto>restaurante não encontrado.</EstadoTexto>
        <VoltarTexto to="/">← voltar para a lista de restaurantes</VoltarTexto>
      </EstadoBox>
    )
  }

  return (
    <>
      <Banner $imagem={restaurante.capa}>
        <VoltarLink to="/">← voltar</VoltarLink>
        <BannerConteudo>
          <Tipo>{restaurante.tipo}</Tipo>
          <Nome>{restaurante.titulo}</Nome>
          <Meta>
            <MetaItem>★ {restaurante.avaliacao} de avaliação</MetaItem>
            <MetaItem>{restaurante.cardapio.length} pratos no cardápio</MetaItem>
          </Meta>
        </BannerConteudo>
      </Banner>

      <CardapioSecao>
        <CardapioHeader>
          <CardapioEyebrow>o cardápio</CardapioEyebrow>
          <CardapioTitulo>Pratos selecionados pela casa</CardapioTitulo>
        </CardapioHeader>

        {restaurante.cardapio.map((prato) => (
          <PratoCard
            key={prato.id}
            prato={prato}
            onComprar={setPratoSelecionado}
          />
        ))}
      </CardapioSecao>

      {pratoSelecionado && (
        <ModalProduto
          prato={pratoSelecionado}
          restauranteNome={restaurante.titulo}
          onClose={() => setPratoSelecionado(null)}
        />
      )}
    </>
  )
}

export default Restaurante
