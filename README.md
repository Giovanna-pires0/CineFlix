# CineFlix — Catálogo de Filmes

Projeto React profissional da **Sprint Única** — Catálogo de filmes.

## Tecnologias

- React + Vite + JavaScript
- Tailwind CSS v4
- Zod (validação de formulário)
- React Icons

## Como rodar

```bash
npm install
npm run dev
```

Abra o endereço que aparecer no terminal (geralmente `http://localhost:5173`).

## Build de produção

```bash
npm run build
npm run preview
```

## Funcionalidades

- Catálogo com 12 filmes em array
- Busca e filtros (gênero + ordenação) com `map`, `filter` e `sort`
- Favoritos (adicionar/remover)
- Modal de detalhes
- Menu responsivo (mobile hamburger)
- Formulário de contato com validação Zod e mensagens de erro por campo
- Componentes reutilizáveis: Header, Footer, MovieCard, Button, SearchBar, ContactForm
- Navegação: Home, Filmes, Favoritos, Sobre, Contato
- Layout responsivo (celular e desktop)
- Interface no estilo Netflix/streaming

## Estrutura

```
src/
├── components/
│   ├── Header.jsx
│   ├── Footer.jsx
│   ├── MovieCard.jsx
│   ├── Button.jsx
│   ├── SearchBar.jsx
│   └── ContactForm.jsx
├── pages/
│   ├── Home.jsx
│   ├── Filmes.jsx
│   ├── Sobre.jsx
│   └── Contato.jsx
├── data/
│   └── movies.js
├── App.jsx
├── main.jsx
└── index.css
```

## Deploy

1. Suba o repositório no GitHub
2. Importe na Vercel e faça o deploy

---

Projeto acadêmico — Sprint React.
