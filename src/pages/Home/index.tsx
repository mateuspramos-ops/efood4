import styled from 'styled-components'
import { useRestaurantes } from '../../hooks/useRestaurantes'
import RestauranteCard from '../../components/RestauranteCard'

const Hero = styled.section`
  background-color: var(--ink);
  padding: 64px 32px 56px;
  text-align: center;
  border-bottom: 3px solid var(--saffron);
`

const Eyebrow = styled.p`
  font-family: var(--mono);
  font-size: 0.74rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--saffron);
  margin-bottom: 14px;
`

const Titulo = styled.h1`
  font-family: var(--display);
  font-size: clamp(2.2rem, 5.5vw, 3.6rem);
  font-weight: 600;
  color: var(--parchment);
  line-height: 1.12;
  max-width: 640px;
  margin: 0 auto 18px;

  em {
    color: var(--saffron);
    font-style: italic;
  }
`

const Subtitulo = styled.p`
  color: var(--stone-light);
  font-size: 1rem;
  max-width: 460px;
  margin: 0 auto;
  line-height: 1.7;
`

const Secao = styled.section`
  max-width: 1100px;
  margin: 0 auto;
  padding: 56px 32px 40px;
`

const SecaoHeader = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: 32px;
  flex-wrap: wrap;
  gap: 8px;
`

const SecaoTitulo = styled.h2`
  font-family: var(--display);
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--ink);
`

const Contagem = styled.span`
  font-family: var(--mono);
  font-size: 0.76rem;
  color: var(--stone);
`

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`

const EstadoBox = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  padding: 56px 32px;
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

const BotaoRetry = styled.button`
  display: block;
  margin: 18px auto 0;
  font-family: var(--mono);
  font-size: 0.74rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  padding: 10px 22px;
  border: 1.5px solid var(--ink);
  background-color: var(--ink);
  color: var(--parchment);
  transition: background-color 0.2s;

  &:hover {
    background-color: var(--clay);
    border-color: var(--clay);
  }
`

const Home = () => {
  const { restaurantes, carregando, erro } = useRestaurantes()

  return (
    <>
      <Hero>
        <Eyebrow>
          seleção do dia
          {!carregando && !erro && ` · ${restaurantes.length} cozinhas`}
        </Eyebrow>
        <Titulo>
          Cada prato carrega <em>uma história</em>. A sua começa aqui.
        </Titulo>
        <Subtitulo>
          Reunimos cozinhas com identidade — dos fornos a lenha às panelas de
          família — para chegar até a sua mesa.
        </Subtitulo>
      </Hero>

      <Secao>
        <SecaoHeader>
          <SecaoTitulo>Restaurantes em destaque</SecaoTitulo>
          {!carregando && !erro && (
            <Contagem>{restaurantes.length} cardápios disponíveis</Contagem>
          )}
        </SecaoHeader>

        {carregando && (
          <EstadoBox>
            <EstadoTexto>carregando cardápios…</EstadoTexto>
          </EstadoBox>
        )}

        {erro && !carregando && (
          <EstadoBox>
            <EstadoTexto>não foi possível carregar os restaurantes. {erro}</EstadoTexto>
            <BotaoRetry onClick={() => window.location.reload()}>
              tentar novamente
            </BotaoRetry>
          </EstadoBox>
        )}

        {!carregando && !erro && (
          <Grid>
            {restaurantes.map((restaurante) => (
              <RestauranteCard key={restaurante.id} restaurante={restaurante} />
            ))}
          </Grid>
        )}
      </Secao>
    </>
  )
}

export default Home
