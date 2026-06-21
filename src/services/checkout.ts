const CHECKOUT_URL = 'https://api-ebac.vercel.app/api/efood/checkout'

export type CheckoutPayload = {
  products: { id: number; price: number }[]
  delivery: {
    receiver: string
    address: {
      description: string
      city: string
      zipCode: string
      number: number
      complement: string
    }
  }
  payment: {
    card: {
      name: string
      number: string
      code: number
      expires: {
        month: number
        year: number
      }
    }
  }
}

export type CheckoutResposta = {
  orderId: string
}

// ── Envia o pedido via POST e retorna o id do pedido ──
export async function enviarPedido(
  payload: CheckoutPayload
): Promise<CheckoutResposta> {
  const resposta = await fetch(CHECKOUT_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })

  const dados = await resposta.json().catch(() => null)

  if (!resposta.ok) {
    const mensagem =
      dados?.message ?? `Não foi possível concluir o pedido (status ${resposta.status}).`
    throw new Error(mensagem)
  }

  return dados as CheckoutResposta
}
