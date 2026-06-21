import { Restaurante } from '../types'

const API_URL = 'https://api-ebac.vercel.app/api/efood/restaurantes'

// ── Busca os restaurantes (com cardápio aninhado) via AJAX ──
export async function fetchRestaurantes(): Promise<Restaurante[]> {
  const resposta = await fetch(API_URL)

  if (!resposta.ok) {
    throw new Error(`Não foi possível carregar os restaurantes (status ${resposta.status}).`)
  }

  const dados = (await resposta.json()) as Restaurante[]
  return dados
}
