import { useEffect, useState } from 'react'
import { Restaurante } from '../types'
import { fetchRestaurantes } from '../services/api'

// ── Cache simples em memória — evita refazer a chamada AJAX
//    toda vez que o usuário navega entre Home e Restaurante ──
let cache: Restaurante[] | null = null

export function useRestaurantes() {
  const [restaurantes, setRestaurantes] = useState<Restaurante[]>(cache ?? [])
  const [carregando, setCarregando] = useState(!cache)
  const [erro, setErro] = useState<string | null>(null)

  useEffect(() => {
    if (cache) {
      setRestaurantes(cache)
      setCarregando(false)
      return
    }

    let ativo = true

    async function carregar() {
      try {
        setCarregando(true)
        setErro(null)
        const dados = await fetchRestaurantes()
        if (ativo) {
          cache = dados
          setRestaurantes(dados)
        }
      } catch (e) {
        if (ativo) {
          setErro(
            e instanceof Error
              ? e.message
              : 'Erro desconhecido ao carregar os restaurantes.'
          )
        }
      } finally {
        if (ativo) setCarregando(false)
      }
    }

    carregar()

    return () => {
      ativo = false
    }
  }, [])

  return { restaurantes, carregando, erro }
}
