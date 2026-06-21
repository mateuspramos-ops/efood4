import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { Prato } from '../../types'

// ── Tipo de item dentro do carrinho ──
export type ItemCarrinho = {
  prato: Prato
  quantidade: number
}

type CarrinhoState = {
  itens: ItemCarrinho[]
}

const initialState: CarrinhoState = {
  itens: []
}

const carrinhoSlice = createSlice({
  name: 'carrinho',
  initialState,
  reducers: {
    // ── Adiciona um prato; se já existir, incrementa a quantidade ──
    adicionarAoCarrinho: (state, action: PayloadAction<Prato>) => {
      const itemExistente = state.itens.find(
        (item) => item.prato.id === action.payload.id
      )

      if (itemExistente) {
        itemExistente.quantidade += 1
      } else {
        state.itens.push({ prato: action.payload, quantidade: 1 })
      }
    },

    // ── Remove um item do carrinho pelo id do prato ──
    removerDoCarrinho: (state, action: PayloadAction<number>) => {
      state.itens = state.itens.filter(
        (item) => item.prato.id !== action.payload
      )
    },

    // ── Altera a quantidade de um item específico ──
    alterarQuantidade: (
      state,
      action: PayloadAction<{ id: number; quantidade: number }>
    ) => {
      const item = state.itens.find(
        (item) => item.prato.id === action.payload.id
      )
      if (item) {
        item.quantidade = action.payload.quantidade
      }
    },

    // ── Esvazia o carrinho (usado ao finalizar o pedido) ──
    limparCarrinho: (state) => {
      state.itens = []
    }
  }
})

export const {
  adicionarAoCarrinho,
  removerDoCarrinho,
  alterarQuantidade,
  limparCarrinho
} = carrinhoSlice.actions

export default carrinhoSlice.reducer
