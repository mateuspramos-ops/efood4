# efood — cardápios com história

Projeto de listagem de restaurantes inspirado no layout [efood do Figma](https://www.figma.com/file/JjduV2Tg713TzYUUsees8b/efood), desenvolvido com **React**, **Styled Components**, **React Router DOM** e **Redux Toolkit**.

## 🎨 Conceito

Em vez do visual genérico de app de delivery, o efood foi desenhado como um **quadro de cardápios editorial**: cada restaurante é apresentado como uma comanda de papel com borda rasgada e um selo de avaliação, e o cardápio de cada casa é tipografado como um menu impresso, com linhas pontilhadas entre nome e preço.

- **Cores:** `--ink` (carvão), `--saffron` (mostarda), `--clay` (terracota), `--sage` (verde-sálvia), `--parchment` (papel)
- **Tipografia:** Fraunces (display), Work Sans (corpo), Space Mono (preços e labels)

## ✅ Funcionalidades

- **Listagem de restaurantes** e **cardápio** carregados via **AJAX** (`fetch`), consumindo a API real:
  `https://api-ebac.vercel.app/api/efood/restaurantes`
- **Modal de compra** — ao clicar em "comprar produto" em qualquer prato, abre uma modal estilo recibo com foto, descrição, porção e preço
- **Carrinho com Redux Toolkit** — gaveta lateral (acessível em qualquer página pelo botão 🛒 no header) que:
  - Lista os produtos adicionados, com foto, nome e preço unitário
  - Permite alterar a quantidade (+ / −) ou remover um item
  - Calcula o **valor total como a soma do preço × quantidade** de cada produto
- **Fluxo de checkout completo, dentro da mesma gaveta:**
  1. **Carrinho** → revisão dos itens e total
  2. **Entrega** → formulário com nome do destinatário e endereço completo
  3. **Pagamento** → formulário com dados do cartão; ao clicar em **"concluir pedido"**, é feito um **POST** para `https://api-ebac.vercel.app/api/efood/checkout`, com um **loader (`react-spinners`)** exibido enquanto a API responde
  4. **Confirmação** → exibe o `orderId` retornado pela API, e limpa o carrinho
- Tratamento de erro: se a API retornar erro (ex: status 400), a mensagem é exibida e o usuário pode corrigir os dados sem perder o que já preencheu
- Estados de **carregando** e **erro** tratados nas páginas de listagem e cardápio
- Cache em memória simples — evita refazer a chamada AJAX ao navegar entre páginas

## 📁 Estrutura

```
src/
├── components/
│   ├── Header/               → logo + botão do carrinho com contador
│   ├── Footer/
│   ├── RestauranteCard/      → card "comanda" com borda rasgada
│   ├── PratoCard/             → linha de cardápio com botão "comprar produto"
│   ├── ModalProduto/          → modal de compra estilo recibo
│   └── Carrinho/               → gaveta lateral: carrinho → entrega → pagamento → confirmação
├── pages/
│   ├── Home/                  → listagem de restaurantes (AJAX)
│   └── Restaurante/           → cardápio do restaurante (AJAX)
├── store/
│   ├── index.ts                → configureStore
│   ├── hooks.ts                → useAppDispatch / useAppSelector tipados
│   └── reducers/
│       └── carrinho.ts          → slice: adicionar, remover, alterar quantidade, limpar
├── hooks/
│   └── useRestaurantes.ts      → hook de fetch com cache e estados de loading/erro
├── services/
│   ├── api.ts                   → GET dos restaurantes
│   └── checkout.ts              → POST do pedido (entrega + pagamento)
├── utils/
│   └── formatarPreco.ts
├── styles/
│   └── GlobalStyle.ts
├── types.ts
├── App.tsx                     → Provider do Redux + rotas
└── main.tsx
```

## 🧭 Rotas

| Rota | Página |
|---|---|
| `/` | Listagem de restaurantes |
| `/restaurante/:id` | Cardápio do restaurante selecionado |

O **carrinho e o checkout** não são rotas separadas — vivem em uma gaveta lateral global, acessível a partir do botão no header em qualquer página, da mesma forma como funciona no layout original do Figma.

## ▶️ Como rodar

```bash
npm install
npm run dev
```
