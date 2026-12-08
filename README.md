<h1 align="center">Smart Watch Store</h1>

<img width="1260" height="911" alt="ezgif com-gif-maker" src="https://github.com/user-attachments/assets/beb11183-1e19-4151-9b40-25da5cfd3c07" />

<p align="center">
  A modern, interactive, and responsive e-commerce product page for Smart Watch Sport Loops built to practice front-end fundamentals.
</p>

> **Disclaimer:** This is an educational front-end project created solely for study and portfolio purposes. It has no commercial affiliation with Apple Inc.

---

## 📋 Description
**Smart Watch Store** is a fully responsive product customization landing page inspired by modern e-commerce interfaces. The project focuses on **semantic HTML5**, **utility-first styling with Tailwind CSS**, and **vanilla JavaScript (ES6) interactivity**, allowing users to dynamically customize watch band colors, switch viewing angles, resize watch cases, search the store, and manage an interactive shopping bag in real time.

---

## ✨ Features
- Semantic and accessible HTML5 structure
- Fully responsive layout (mobile, tablet, and desktop)
- Dynamic color switcher updating product title, main preview, and gallery thumbnails
- Interactive angle gallery (thumbnails)
- Case size selector (`41 mm` vs. `45 mm`) with smooth visual scaling
- Slide-down mobile navigation menu with backdrop blur overlay
- Expandable search drawer with auto-focus and `ESC` key support
- Interactive shopping bag drawer with live item counter badge, quantity grouping, item removal, and automatic total calculation

---

## 🛠 Built With
- **HTML5** – semantic markup and accessible form controls (`sr-only`, `peer`)
- **Tailwind CSS (v4 CLI)** – responsive Grid, Flexbox, transitions, and utility classes
- **JavaScript (ES6)** – DOM manipulation, event delegation (`event.target`), array methods (`.map()`, `.reduce()`, `.find()`), and state management
- **Inline SVG** – crisp, lightweight UI icons

---

## 📱 Responsiveness
The layout adapts smoothly across all screen sizes using Tailwind CSS breakpoints:
- **Mobile (`< 768px`):** Watch gallery prioritized at the top (`order-1`) with product options stacked below (`order-2`)
- **Tablet & Desktop (`≥ 768px`):** Two-column side-by-side grid with a sticky product preview (`md:sticky`)
- **Navigation (`< 900px`):** Collapsible mobile drawer menu with backdrop overlay

---

## 🎓 Educational Value
This project is ideal for practicing:
- Separating HTML structure from JavaScript behavior using `addEventListener` and `event.target`
- Managing UI state with JavaScript arrays and objects
- Rendering dynamic HTML lists from state data
- Building interactive drawers and overlays without external UI libraries
- Compiling CSS workflows using Tailwind CLI

---

## 🎨 Customization
You can easily customize the project by:
- Adding new band colors or sizes inside `colorOptions` and `sizeOptions` in `src/js/script.js`
- Updating `UNIT_PRICE` in `src/js/script.js` to adjust product pricing
- Replacing product photos inside `src/img/opcoes-cores/`
- Editing custom scale utilities inside `src/css/input.css`

---

<img width="1260" height="911" alt="_C__Users_yurym_OneDrive_Desktop_Smart%20Watch_index html (3)" src="https://github.com/user-attachments/assets/c8779960-757f-4571-b32c-b2b994bcba1d" />

<p align="center">
  Uma página de produto interativa e responsiva para pulseiras de Smart Watch, criada para praticar fundamentos de desenvolvimento front-end.
</p>

> **Aviso:** Este é um projeto educacional desenvolvido exclusivamente para fins de estudo e portfólio, sem qualquer vínculo comercial com a Apple Inc.

---

## 📋 Descrição
**Smart Watch Store** é uma landing page de personalização de produto totalmente responsiva, inspirada em interfaces modernas de e-commerce. O projeto foca na aplicação de **HTML5 semântico**, **estilização utilitária com Tailwind CSS** e **interatividade com JavaScript puro (ES6)**, permitindo ao usuário alternar cores da pulseira, visualizar diferentes ângulos, mudar o tamanho da caixa do relógio, pesquisar na loja e gerenciar uma sacola de compras interativa em tempo real.

---

## ✨ Funcionalidades
- Estrutura HTML5 semântica e acessível
- Layout totalmente responsivo (mobile, tablet e desktop)
- Seletor dinâmico de cores que atualiza o título, a foto principal e as miniaturas da galeria
- Galeria interativa com troca de ângulos pelas miniaturas
- Seletor de tamanho da caixa (`41 mm` vs. `45 mm`) com redução visual suave em escala
- Menu de navegação mobile deslizante com fundo escurecido e desfoque (*backdrop blur*)
- Gaveta de busca expansível com foco automático no campo de texto e fechamento pela tecla `ESC`
- Sacola de compras interativa com contador dinâmico no ícone, agrupamento de quantidades, remoção de itens e cálculo automático do valor total

---

## 🛠 Tecnologias Utilizadas
- **HTML5** – marcação semântica e controles acessíveis (`sr-only`, `peer`)
- **Tailwind CSS (v4 CLI)** – Grid responsivo, Flexbox, transições e classes utilitárias
- **JavaScript (ES6)** – manipulação do DOM, captura de eventos (`event.target`), métodos de array (`.map()`, `.reduce()`, `.find()`) e gerenciamento de estado
- **SVG Inline** – ícones leves e nítidos em qualquer resolução

---

## 📱 Responsividade
O layout se adapta de forma fluida a diferentes tamanhos de tela utilizando os breakpoints do Tailwind CSS:
- **Mobile (`< 768px`):** Galeria do relógio posicionada no topo (`order-1`) com as opções do produto logo abaixo (`order-2`)
- **Tablet e Desktop (`≥ 768px`):** Grade de duas colunas lado a lado com visualização fixa ao rolar (`md:sticky`)
- **Navegação (`< 900px`):** Menu recolhido em gaveta deslizante com sobreposição escura

---

## 🎓 Valor Educacional
Este projeto é ideal para praticar:
- Separação entre estrutura HTML e comportamento JavaScript usando `addEventListener` e `event.target`
- Gerenciamento de estado da interface com arrays e objetos em JavaScript
- Renderização dinâmica de listas HTML a partir de dados em memória
- Criação de gavetas (*drawers*) e sobreposições interativas sem bibliotecas externas
- Compilação de estilos utilizando a CLI do Tailwind CSS

---

## 🎨 Personalização
É possível personalizar o projeto facilmente:
- Adicionando novas cores ou tamanhos nos arrays `colorOptions` e `sizeOptions` em `src/js/script.js`
- Alterando a constante `UNIT_PRICE` em `src/js/script.js` para mudar o valor do produto
- Substituindo as fotos do produto na pasta `src/img/opcoes-cores/`
- Ajustando classes personalizadas em `src/css/input.css`
