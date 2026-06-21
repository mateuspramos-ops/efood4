export type Prato = {
  id: number
  nome: string
  descricao: string
  preco: number
  foto: string
  porcao: string
}

export type Restaurante = {
  id: number
  titulo: string
  tipo: string
  avaliacao: number
  destacado: boolean
  descricao: string
  capa: string
  cardapio: Prato[]
}
