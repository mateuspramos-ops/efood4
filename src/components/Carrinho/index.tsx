import { useState } from 'react'
import styled from 'styled-components'
import { ClipLoader } from 'react-spinners'
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import {
  removerDoCarrinho,
  alterarQuantidade,
  limparCarrinho
} from '../../store/reducers/carrinho'
import { formatarPreco } from '../../utils/formatarPreco'
import { enviarPedido } from '../../services/checkout'

// ── Etapas do fluxo dentro da gaveta ──
type Etapa = 'carrinho' | 'entrega' | 'pagamento' | 'confirmacao'

// ── Overlay escuro atrás da gaveta ──
const Overlay = styled.div<{ $aberto: boolean }>`
  position: fixed;
  inset: 0;
  background-color: rgba(27, 26, 23, 0.6);
  z-index: 250;
  opacity: ${({ $aberto }) => ($aberto ? 1 : 0)};
  pointer-events: ${({ $aberto }) => ($aberto ? 'auto' : 'none')};
  transition: opacity 0.25s ease;
`

// ── Gaveta lateral — a "página" do carrinho/entrega/confirmação ──
const Gaveta = styled.aside<{ $aberto: boolean }>`
  position: fixed;
  top: 0;
  right: 0;
  height: 100vh;
  width: 100%;
  max-width: 420px;
  background-color: var(--parchment);
  border-left: 1.5px solid var(--ink);
  box-shadow: -6px 0 0 var(--ink);
  z-index: 251;
  display: flex;
  flex-direction: column;
  transform: translateX(${({ $aberto }) => ($aberto ? '0' : '100%')});
  transition: transform 0.3s ease;
`

const Topo = styled.div`
  padding: 22px 24px 18px;
  border-bottom: 3px solid var(--saffron);
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-shrink: 0;
`

const Titulo = styled.h2`
  font-family: var(--display);
  font-size: 1.3rem;
  font-weight: 600;
  color: var(--ink);

  em {
    color: var(--clay);
    font-style: italic;
  }
`

const Fechar = styled.button`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background-color: var(--ink);
  color: var(--parchment);
  border: none;
  font-size: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.2s;
  flex-shrink: 0;

  &:hover {
    background-color: var(--clay);
  }
`

const Corpo = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 8px 24px;
`

// ── Estado vazio ──
const Vazio = styled.div`
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 32px;
`

const VazioTexto = styled.p`
  font-family: var(--mono);
  font-size: 0.82rem;
  color: var(--stone);
  border: 1px dashed var(--stone-light);
  padding: 16px 22px;
`

// ── Itens do carrinho ──
const Item = styled.div`
  display: flex;
  gap: 12px;
  padding: 18px 0;
  border-bottom: 1px dashed var(--stone-light);
`

const ItemFoto = styled.img`
  width: 64px;
  height: 64px;
  object-fit: cover;
  border-radius: 4px;
  border: 1.5px solid var(--ink);
  flex-shrink: 0;
`

const ItemInfo = styled.div`
  flex: 1;
  min-width: 0;
`

const ItemNome = styled.p`
  font-family: var(--display);
  font-size: 0.92rem;
  font-weight: 600;
  color: var(--ink);
  margin-bottom: 4px;
  line-height: 1.25;
`

const ItemPrecoUnidade = styled.span`
  font-family: var(--mono);
  font-size: 0.72rem;
  color: var(--stone);
`

const ItemRodape = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 8px;
`

const QuantidadeControle = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`

const BotaoQtd = styled.button`
  width: 22px;
  height: 22px;
  border: 1.5px solid var(--ink);
  background-color: transparent;
  color: var(--ink);
  font-family: var(--mono);
  font-size: 0.78rem;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.2s, color 0.2s;

  &:hover {
    background-color: var(--ink);
    color: var(--parchment);
  }
`

const QuantidadeValor = styled.span`
  font-family: var(--mono);
  font-size: 0.8rem;
  font-weight: 700;
  min-width: 16px;
  text-align: center;
`

const ItemSubtotal = styled.span`
  font-family: var(--mono);
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--clay);
`

const BotaoRemover = styled.button`
  background: none;
  border: none;
  color: var(--stone);
  font-size: 0.95rem;
  padding: 2px 4px;
  transition: color 0.2s;

  &:hover {
    color: var(--clay);
  }
`

const Rodape = styled.div`
  padding: 18px 24px 24px;
  border-top: 1.5px dashed var(--stone-light);
  flex-shrink: 0;
`

const TotalLinha = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: 16px;
`

const TotalLabel = styled.span`
  font-family: var(--mono);
  font-size: 0.78rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--stone);
`

const TotalValor = styled.span`
  font-family: var(--mono);
  font-size: 1.4rem;
  font-weight: 700;
  color: var(--ink);
`

const BotaoPrimario = styled.button`
  width: 100%;
  font-family: var(--mono);
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  padding: 14px;
  background-color: var(--ink);
  color: var(--parchment);
  border: 1.5px solid var(--ink);
  transition: background-color 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  &:hover:not(:disabled) {
    background-color: var(--clay);
    border-color: var(--clay);
  }

  &:disabled {
    opacity: 0.75;
    cursor: default;
  }
`

// ── Formulários (entrega / pagamento) ──
const FormSecao = styled.form`
  padding: 18px 0 28px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`

const FormEyebrow = styled.p`
  font-family: var(--mono);
  font-size: 0.68rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--sage);
`

const FormTitulo = styled.h3`
  font-family: var(--display);
  font-style: italic;
  font-size: 1.25rem;
  color: var(--ink);
  margin-bottom: 4px;
`

const Linha = styled.div`
  display: flex;
  gap: 10px;
`

const Campo = styled.div<{ $flex?: number }>`
  display: flex;
  flex-direction: column;
  gap: 5px;
  flex: ${({ $flex }) => $flex ?? 1};
`

const Label = styled.label`
  font-family: var(--mono);
  font-size: 0.66rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--stone);
`

const Input = styled.input`
  padding: 10px 12px;
  border: 1.5px solid var(--ink);
  background-color: var(--parchment);
  font-family: var(--body);
  font-size: 0.86rem;
  color: var(--ink);
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;

  &:focus {
    border-color: var(--clay);
    box-shadow: 0 0 0 2px rgba(181, 72, 59, 0.15);
  }

  &::placeholder {
    color: var(--stone-light);
  }
`

const BotaoLink = styled.button`
  background: none;
  border: none;
  font-family: var(--mono);
  font-size: 0.72rem;
  color: var(--stone);
  text-decoration: underline;
  text-align: center;
  padding: 4px;

  &:hover:not(:disabled) {
    color: var(--ink);
  }

  &:disabled {
    opacity: 0.5;
  }
`

const ErroTexto = styled.p`
  font-family: var(--mono);
  font-size: 0.74rem;
  color: var(--clay);
  border: 1px dashed var(--clay);
  padding: 10px 12px;
`

// ── Tela de confirmação ──
const Confirmacao = styled.div`
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 24px 8px;
  gap: 16px;
`

const SeloConfirmado = styled.div`
  width: 76px;
  height: 76px;
  border-radius: 50%;
  border: 2px dashed var(--sage);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.8rem;
  color: var(--sage);
  transform: rotate(-6deg);
`

const ConfirmacaoTitulo = styled.h3`
  font-family: var(--display);
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--ink);
`

const ConfirmacaoTexto = styled.p`
  font-size: 0.88rem;
  color: var(--stone);
  line-height: 1.7;
  max-width: 280px;

  strong {
    color: var(--clay);
    font-family: var(--mono);
  }
`

type Props = {
  aberto: boolean
  onFechar: () => void
}

const Carrinho = ({ aberto, onFechar }: Props) => {
  const dispatch = useAppDispatch()
  const itens = useAppSelector((state) => state.carrinho.itens)

  const [etapa, setEtapa] = useState<Etapa>('carrinho')
  const [enviando, setEnviando] = useState(false)
  const [erro, setErro] = useState<string | null>(null)
  const [orderId, setOrderId] = useState<string | null>(null)

  // ── Dados de entrega ──
  const [receiver, setReceiver] = useState('')
  const [description, setDescription] = useState('')
  const [city, setCity] = useState('')
  const [zipCode, setZipCode] = useState('')
  const [number, setNumber] = useState('')
  const [complement, setComplement] = useState('')

  // ── Dados de pagamento ──
  const [cardName, setCardName] = useState('')
  const [cardNumber, setCardNumber] = useState('')
  const [cardCode, setCardCode] = useState('')
  const [expiresMonth, setExpiresMonth] = useState('')
  const [expiresYear, setExpiresYear] = useState('')

  // ── Soma do preço de todos os produtos (preço × quantidade) ──
  const total = itens.reduce(
    (acc, item) => acc + item.prato.preco * item.quantidade,
    0
  )

  const resetar = () => {
    setEtapa('carrinho')
    setErro(null)
    setOrderId(null)
  }

  const handleFechar = () => {
    if (etapa === 'confirmacao') resetar()
    onFechar()
  }

  const handleAvancarParaPagamento = (e: React.FormEvent) => {
    e.preventDefault()
    setEtapa('pagamento')
  }

  // ── Clicar em "concluir pedido" → POST para a API ──
  const handleConcluirPedido = async (e: React.FormEvent) => {
    e.preventDefault()
    setErro(null)
    setEnviando(true)

    try {
      const produtos = itens.flatMap((item) =>
        Array.from({ length: item.quantidade }, () => ({
          id: item.prato.id,
          price: item.prato.preco
        }))
      )

      const resposta = await enviarPedido({
        products: produtos,
        delivery: {
          receiver,
          address: {
            description,
            city,
            zipCode,
            number: Number(number),
            complement
          }
        },
        payment: {
          card: {
            name: cardName,
            number: cardNumber,
            code: Number(cardCode),
            expires: {
              month: Number(expiresMonth),
              year: Number(expiresYear)
            }
          }
        }
      })

      setOrderId(resposta.orderId)
      dispatch(limparCarrinho())
      setEtapa('confirmacao')
    } catch (erroCapturado) {
      setErro(
        erroCapturado instanceof Error
          ? erroCapturado.message
          : 'Não foi possível concluir o pedido. Tente novamente.'
      )
    } finally {
      setEnviando(false)
    }
  }

  const handleVoltarAoCardapio = () => {
    resetar()
    onFechar()
  }

  const tituloPorEtapa: Record<Etapa, JSX.Element> = {
    carrinho: (
      <>
        seu <em>carrinho</em>
      </>
    ),
    entrega: (
      <>
        <em>entrega</em> do pedido
      </>
    ),
    pagamento: (
      <>
        forma de <em>pagamento</em>
      </>
    ),
    confirmacao: (
      <>
        pedido <em>confirmado</em>
      </>
    )
  }

  return (
    <>
      <Overlay $aberto={aberto} onClick={handleFechar} />

      <Gaveta $aberto={aberto} aria-hidden={!aberto}>
        <Topo>
          <Titulo>{tituloPorEtapa[etapa]}</Titulo>
          <Fechar onClick={handleFechar} aria-label="Fechar carrinho">
            ×
          </Fechar>
        </Topo>

        {/* ── ETAPA: carrinho ── */}
        {etapa === 'carrinho' && (
          <>
            {itens.length === 0 ? (
              <Vazio>
                <VazioTexto>seu carrinho está vazio.</VazioTexto>
              </Vazio>
            ) : (
              <Corpo>
                {itens.map(({ prato, quantidade }) => (
                  <Item key={prato.id}>
                    <ItemFoto src={prato.foto} alt={prato.nome} />
                    <ItemInfo>
                      <ItemNome>{prato.nome}</ItemNome>
                      <ItemPrecoUnidade>
                        {formatarPreco(prato.preco)} / unidade
                      </ItemPrecoUnidade>

                      <ItemRodape>
                        <QuantidadeControle>
                          <BotaoQtd
                            onClick={() =>
                              quantidade > 1
                                ? dispatch(
                                    alterarQuantidade({
                                      id: prato.id,
                                      quantidade: quantidade - 1
                                    })
                                  )
                                : dispatch(removerDoCarrinho(prato.id))
                            }
                            aria-label="Diminuir quantidade"
                          >
                            −
                          </BotaoQtd>
                          <QuantidadeValor>{quantidade}</QuantidadeValor>
                          <BotaoQtd
                            onClick={() =>
                              dispatch(
                                alterarQuantidade({
                                  id: prato.id,
                                  quantidade: quantidade + 1
                                })
                              )
                            }
                            aria-label="Aumentar quantidade"
                          >
                            +
                          </BotaoQtd>
                        </QuantidadeControle>

                        <ItemSubtotal>
                          {formatarPreco(prato.preco * quantidade)}
                        </ItemSubtotal>

                        <BotaoRemover
                          onClick={() => dispatch(removerDoCarrinho(prato.id))}
                          aria-label="Remover item"
                        >
                          🗑
                        </BotaoRemover>
                      </ItemRodape>
                    </ItemInfo>
                  </Item>
                ))}
              </Corpo>
            )}

            <Rodape>
              <TotalLinha>
                <TotalLabel>total do pedido</TotalLabel>
                <TotalValor>{formatarPreco(total)}</TotalValor>
              </TotalLinha>
              <BotaoPrimario
                onClick={() => setEtapa('entrega')}
                disabled={itens.length === 0}
              >
                continuar para a entrega
              </BotaoPrimario>
            </Rodape>
          </>
        )}

        {/* ── ETAPA: entrega ── */}
        {etapa === 'entrega' && (
          <Corpo>
            <FormSecao onSubmit={handleAvancarParaPagamento}>
              <FormEyebrow>passo 1 de 2</FormEyebrow>
              <FormTitulo>Para onde enviamos seu pedido?</FormTitulo>

              <Campo>
                <Label htmlFor="receiver">quem vai receber</Label>
                <Input
                  id="receiver"
                  required
                  placeholder="seu nome completo"
                  value={receiver}
                  onChange={(e) => setReceiver(e.target.value)}
                />
              </Campo>

              <Campo>
                <Label htmlFor="description">endereço</Label>
                <Input
                  id="description"
                  required
                  placeholder="rua, bairro"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </Campo>

              <Linha>
                <Campo $flex={2}>
                  <Label htmlFor="city">cidade</Label>
                  <Input
                    id="city"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                  />
                </Campo>
                <Campo $flex={1}>
                  <Label htmlFor="zipCode">cep</Label>
                  <Input
                    id="zipCode"
                    required
                    placeholder="00000000"
                    value={zipCode}
                    onChange={(e) => setZipCode(e.target.value)}
                  />
                </Campo>
              </Linha>

              <Linha>
                <Campo $flex={1}>
                  <Label htmlFor="number">número</Label>
                  <Input
                    id="number"
                    required
                    type="number"
                    value={number}
                    onChange={(e) => setNumber(e.target.value)}
                  />
                </Campo>
                <Campo $flex={2}>
                  <Label htmlFor="complement">complemento (opcional)</Label>
                  <Input
                    id="complement"
                    placeholder="apto, bloco..."
                    value={complement}
                    onChange={(e) => setComplement(e.target.value)}
                  />
                </Campo>
              </Linha>

              <BotaoPrimario type="submit">
                continuar com o pagamento
              </BotaoPrimario>
              <BotaoLink type="button" onClick={() => setEtapa('carrinho')}>
                voltar para o carrinho
              </BotaoLink>
            </FormSecao>
          </Corpo>
        )}

        {/* ── ETAPA: pagamento ── */}
        {etapa === 'pagamento' && (
          <Corpo>
            <FormSecao onSubmit={handleConcluirPedido}>
              <FormEyebrow>passo 2 de 2</FormEyebrow>
              <FormTitulo>
                Pagamento · {formatarPreco(total)}
              </FormTitulo>

              <Campo>
                <Label htmlFor="cardName">nome no cartão</Label>
                <Input
                  id="cardName"
                  required
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value)}
                />
              </Campo>

              <Linha>
                <Campo $flex={2}>
                  <Label htmlFor="cardNumber">número do cartão</Label>
                  <Input
                    id="cardNumber"
                    required
                    placeholder="0000 0000 0000 0000"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                  />
                </Campo>
                <Campo $flex={1}>
                  <Label htmlFor="cardCode">cvv</Label>
                  <Input
                    id="cardCode"
                    required
                    type="number"
                    placeholder="123"
                    value={cardCode}
                    onChange={(e) => setCardCode(e.target.value)}
                  />
                </Campo>
              </Linha>

              <Linha>
                <Campo>
                  <Label htmlFor="expiresMonth">mês de vencimento</Label>
                  <Input
                    id="expiresMonth"
                    required
                    type="number"
                    min={1}
                    max={12}
                    placeholder="MM"
                    value={expiresMonth}
                    onChange={(e) => setExpiresMonth(e.target.value)}
                  />
                </Campo>
                <Campo>
                  <Label htmlFor="expiresYear">ano de vencimento</Label>
                  <Input
                    id="expiresYear"
                    required
                    type="number"
                    placeholder="AAAA"
                    value={expiresYear}
                    onChange={(e) => setExpiresYear(e.target.value)}
                  />
                </Campo>
              </Linha>

              {erro && <ErroTexto>{erro}</ErroTexto>}

              <BotaoPrimario type="submit" disabled={enviando}>
                {enviando ? (
                  <ClipLoader size={16} color="#f7f3ec" />
                ) : (
                  'concluir pedido'
                )}
              </BotaoPrimario>
              <BotaoLink
                type="button"
                disabled={enviando}
                onClick={() => setEtapa('entrega')}
              >
                voltar para a entrega
              </BotaoLink>
            </FormSecao>
          </Corpo>
        )}

        {/* ── ETAPA: confirmação ── */}
        {etapa === 'confirmacao' && (
          <Confirmacao>
            <SeloConfirmado>✓</SeloConfirmado>
            <ConfirmacaoTitulo>Pedido realizado!</ConfirmacaoTitulo>
            <ConfirmacaoTexto>
              Seu pedido <strong>{orderId}</strong> foi confirmado e já está
              sendo preparado com carinho. Em breve chega até você.
            </ConfirmacaoTexto>
            <BotaoPrimario onClick={handleVoltarAoCardapio}>
              voltar para o cardápio
            </BotaoPrimario>
          </Confirmacao>
        )}
      </Gaveta>
    </>
  )
}

export default Carrinho
