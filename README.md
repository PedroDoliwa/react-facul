# 🎮 Catálogo de Pokémons

Uma aplicação web interativa desenvolvida com React que consome a PokéAPI para exibir, buscar e visualizar informações detalhadas sobre Pokémons. Desenvolvida com componente reutilizáveis, gerenciamento de estado, custom hooks e estilização moderna com Tailwind CSS.

## 📋 Descrição

Este projeto foi desenvolvido como uma atividade avaliativa que demonstra competências em:

- **Componentização**: Criação de componentes React modulares e reutilizáveis
- **Props e comunicação**: Passagem de dados entre componentes via props
- **Gerenciamento de estado**: Uso do hook `useState` para controle de estados
- **Efeitos colaterais**: Implementação do `useEffect` para requisições HTTP
- **Custom Hooks**: Criação de hooks personalizados para lógica reutilizável
- **Formulários controlados**: Inputs controlados por estado do React
- **Estilização moderna**: Uso de Tailwind CSS com design responsivo

## 🚀 Tecnologias Utilizadas

- **React 18** - Biblioteca para construção da interface
- **Vite** - Build tool e dev server
- **Tailwind CSS** - Framework CSS para estilização
- **Axios** - Cliente HTTP para requisições à API
- **PokéAPI** - API REST pública de Pokémons

## 📦 Instalação e Execução

### Pré-requisitos

- Node.js (versão 16 ou superior)
- npm ou yarn

### Passos para instalação

1. Clone ou baixe o repositório:

```bash
git clone <url-do-repositorio>
cd react-pokemon-catalog
```

2. Instale as dependências:

```bash
npm install
```

3. Execute a aplicação em modo de desenvolvimento:

```bash
npm run dev
```

4. Acesse a aplicação em seu navegador:

```
http://localhost:5173
```

### Build para produção

```bash
npm run build
```

### Preview da build de produção

```bash
npm run preview
```

## 🌐 API Utilizada

Este projeto consome a **PokéAPI** - uma API REST pública que fornece dados sobre Pokémons.

- **Website**: https://pokeapi.co/
- **Documentação**: https://pokeapi.co/docs/v2
- **Base URL**: `https://pokeapi.co/api/v2`

### Endpoints Utilizados

1. **Lista de Pokémons**
   - `GET https://pokeapi.co/api/v2/pokemon?limit=1000`
   - Retorna lista completa de pokémons (até 1000 resultados)
   - Utilizado para carregar a lista completa e realizar buscas

2. **Detalhes de um Pokémon**
   - `GET https://pokeapi.co/api/v2/pokemon/{id}`
   - Retorna informações completas de um pokémon específico
   - `{id}` pode ser o número ou nome do pokémon
   - Utilizado para exibir detalhes nos cards e no modal

## 📁 Estrutura do Projeto

```
src/
├── components/
│   ├── PokemonCard.jsx            # Card individual de Pokémon
│   ├── PokemonList.jsx            # Container da lista de Pokémons
│   ├── PokemonDetails.jsx         # Modal com detalhes completos
│   └── SearchForm.jsx             # Formulário de busca (controlado)
├── hooks/
│   └── useFetch.js                # Custom hook para requisições HTTP
├── services/
│   └── api.js                     # Configuração e funções da API
├── pages/
│   └── Home.jsx                   # Página principal com gerenciamento de estado
├── App.jsx                        # Componente raiz
└── index.css                      # Configuração do Tailwind CSS
```

## ✨ Funcionalidades

### 1. Listagem de Pokémons
- Exibição de cards com informações básicas (nome, imagem, tipo, estatísticas)
- Grid responsivo que se adapta a diferentes tamanhos de tela
- Carregamento inicial dos primeiros 10 Pokémons (reduzido para evitar rate limiting do GitHub)

### 2. Sistema de Busca
- Campo de busca que filtra Pokémons por nome
- Busca em tempo real com suporte a autocomplete
- Botão para limpar o campo de busca

### 3. Detalhes do Pokémon
- Modal com informações completas ao clicar em um card
- Estatísticas base com barras de progresso
- Informações sobre altura, peso e habilidades
- Design visual atrativo com cores baseadas no tipo do Pokémon

### 4. Formulário Controlado
- Input de busca totalmente controlado por estado React
- Validação e feedback visual

### 5. Gerenciamento de Estado
- Múltiplos estados gerenciados com `useState`:
  - `pokemons`: Array completo de Pokémons
  - `filteredPokemons`: Pokémons filtrados pela busca
  - `loading`: Estado de carregamento
  - `searchTerm`: Termo de busca atual
  - `selectedPokemon`: Pokémon selecionado para detalhes
  - `showDetails`: Controle de exibição do modal

### 6. Custom Hook
- **useFetch**: Hook reutilizável para requisições HTTP
  - Retorna: `data`, `loading`, `error`, `refetch`
  - Configurável com opções de axios

### 7. Design Responsivo
- Layout adaptável para desktop, tablet e mobile
- Tailwind CSS com classes utilitárias
- Animações e transições suaves
- Gradientes e cores temáticas

## 🎨 Características de Design

- **Tailwind CSS**: Uso proficiente de classes utilitárias
- **Responsividade**: Grid que se adapta de 1 a 4 colunas
- **Animações**: Hover effects, transitions e loading spinner animado
- **Cores temáticas**: Gradientes em azul, índigo e roxo
- **Tipografia**: Tamanhos e pesos variados para hierarquia visual
- **Cards**: Shadow effects e hover states

## 📊 Competências Demonstradas

| Critério | Implementação |
|----------|---------------|
| **Props e comunicação entre componentes** | Passagem de dados via props em todos os componentes (PokemonCard, PokemonList, SearchForm, PokemonDetails) |
| **useState** | Múltiplos estados gerenciados na página Home para controle completo da aplicação |
| **useEffect e consumo de API** | useEffect implementado com array de dependências correto para carregamento inicial e filtros |
| **Custom Hook** | Hook `useFetch` criado para abstrair lógica de requisições HTTP |
| **Formulário controlado** | Input de busca totalmente controlado com estado e handlers |
| **Tailwind CSS** | Estilização completa e responsiva com classes utilitárias |
| **Organização** | Estrutura de pastas clara e código legível |

## 🖼️ Screenshots (Opcional)

Para adicionar screenshots ou GIFs demonstrando a aplicação, você pode:

1. Criar uma pasta `screenshots/` no diretório raiz
2. Adicionar imagens ou GIFs capturados da aplicação
3. Referenciá-las nesta seção usando markdown:

```markdown
![Desktop](./screenshots/desktop.png)
![Mobile](./screenshots/mobile.png)
![GIF Demo](./screenshots/demo.gif)
```

**Características visuais principais:**
- Layout em grid responsivo (1-4 colunas dependendo do tamanho da tela)
- Cards interativos com informações de Pokémon
- Modal de detalhes com estatísticas e habilidades
- Design moderno com gradientes e animações suaves

## 👤 Autor

Desenvolvido como atividade avaliativa para demonstração de competências técnicas em React.

## 📄 Licença

Este projeto é de uso educacional. Pokémons são marcas registradas da Nintendo.

## 🙏 Agradecimentos

- [PokéAPI](https://pokeapi.co/) - Fornecimento de dados públicos
- [Tailwind CSS](https://tailwindcss.com/) - Framework CSS
- [React](https://react.dev/) - Biblioteca JavaScript

