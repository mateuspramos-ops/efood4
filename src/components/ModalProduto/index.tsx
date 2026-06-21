import { useState, useEffect } from 'react'
import styled from 'styled-components'
import { Prato } from '../../types'
import { formatarPreco } from '../../utils/formatarPreco'
import { useAppDispatch } from '../../store/hooks'
import { adicionarAoCarrinho } from '../../store/reducers/carrinho'

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background-color: rgba(27, 26, 23, 0.78);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  z-index: 200;
`

const Recibo = styled.div`
  background-color: var(--parchment);
  width: 100%;
  max-width: 380px;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;
  border: 1.5px solid var(--ink);
  box-shadow: 6px 6px 0 var(--ink);
`

const Fechar = styled.button`
  position: absolute;
  top: 10px;
  right: 10px;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background-color: var(--ink);
  color: var(--parchment);
  border: none;
  font-size: 0.95rem;
  line-height: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2;
  transition: background-color 0.2s;

  &:hover {
    background-color: var(--clay);
  }
`

const Foto = styled.img`
  width: 100%;
  height: 190px;
  object-fit: cover;
`

// ── Perfuração — mesma assinatura visual do RestauranteCard ──
const Perfuracao = styled.div`
  height: 12px;
  background-color: var(--ink);
  clip-path: polygon(
    0% 0%, 4% 100%, 8% 0%, 12% 100%, 16% 0%, 20% 100%,
    24% 0%, 28% 100%, 32% 0%, 36% 100%, 40% 0%, 44% 100%,
    48% 0%, 52% 100%, 56% 0%, 60% 100%, 64% 0%, 68% 100%,
    72% 0%, 76% 100%, 80% 0%, 84% 100%, 88% 0%, 92% 100%,
    96% 0%, 100% 100%, 100% 0%
  );
`

const Conteudo = styled.div`
  padding: 22px 24px 26px;
`

const Eyebrow = styled.p`
  font-family: var(--mono);
  font-size: 0.68rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--sage);
  margin-bottom: 8px;
`

const Nome = styled.h3`
  font-family: var(--display);
  font-size: 1.4rem;
  font-weight: 600;
  color: var(--ink);
  line-height: 1.2;
  margin-bottom: 12px;
`

const Descricao = styled.p`
  font-size: 0.86rem;
  color: var(--stone);
  line-height: 1.65;
  margin-bottom: 20px;
`

const Rodape = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-top: 16px;
  border-top: 1px dashed var(--stone-light);
`

const Preco = styled.span`
  font-family: var(--mono);
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--clay);
`

const BotaoComprar = styled.button<{ $adicionado: boolean }>`
  font-family: var(--mono);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  padding: 11px 18px;
  border: 1.5px solid var(--ink);
  background-color: ${({ $adicionado }) =>
    $adicionado ? 'var(--sage)' : 'var(--ink)'};
  border-color: ${({ $adicionado }) => ($adicionado ? 'var(--sage)' : 'var(--ink)')};
  color: var(--parchment);
  transition: background-color 0.2s, transform 0.15s;
  white-space: nowrap;

  &:hover:not(:disabled) {
    background-color: var(--clay);
    border-color: var(--clay);
  }

  &:active:not(:disabled) {
    transform: scale(0.96);
  }

  &:disabled {
    cursor: default;
  }
`

type Props = {
  prato: Prato
  restauranteNome: string
  onClose: () => void
}

const ModalProduto = ({ prato, restauranteNome, onClose }: Props) => {
  const [adicionado, setAdicionado] = useState(false)
  const dispatch = useAppDispatch()

  // Fecha a modal com a tecla Esc
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  const handleAdicionar = () => {
    dispatch(adicionarAoCarrinho(prato))
    setAdicionado(true)
    setTimeout(onClose, 1100)
  }

  return (
    <Overlay onClick={onClose}>
      <Recibo onClick={(e) => e.stopPropagation()}>
        <Fechar onClick={onClose} aria-label="Fechar">
          ×
        </Fechar>

        <Foto src={prato.foto} alt={prato.nome} />
        <Perfuracao />

        <Conteudo>
          <Eyebrow>
            {restauranteNome} · serve {prato.porcao}
          </Eyebrow>
          <Nome>{prato.nome}</Nome>
          <Descricao>{prato.descricao}</Descricao>

          <Rodape>
            <Preco>{formatarPreco(prato.preco)}</Preco>
            <BotaoComprar
              $adicionado={adicionado}
              onClick={handleAdicionar}
              disabled={adicionado}
            >
              {adicionado ? '✓ adicionado' : 'adicionar ao carrinho'}
            </BotaoComprar>
          </Rodape>
        </Conteudo>
      </Recibo>
    </Overlay>
  )
}

export default ModalProduto
