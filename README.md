# Coffee Break — Site da Cafeteria Artesanal

Site de página única em português do Brasil (`pt-BR`), otimizado para performance, acessibilidade (WCAG 2.1 AA) e uso imediato no navegador (apenas frontend, sem necessidade de servidor ou banco de dados).

## Estrutura do Projeto

```text
cofe-break-site/
├── index.html                        # Estrutura semântica completa da página
├── css/
│   └── styles.css                    # Design system em OKLCH (claro/escuro), WCAG 2.1 AA
├── js/
│   ├── data.js                       # Dados editáveis (cardápio, galeria e depoimentos)
│   └── app.js                        # Tema, menu mobile, scrollspy, abas, lightbox e Clube
└── assets/
    └── images/
        └── quiche-alho-poro.jpg      # Foto real otimizada da Quiche de Alho-Poró e Queijo Minas
```

## Como abrir

1. Extraia o arquivo `cofe-break-site.zip`.
2. Abra o arquivo `index.html` diretamente em qualquer navegador moderno (Chrome, Edge, Firefox ou Safari).

## Como personalizar

- **Cardápio, preços, fotos e depoimentos:** edite o arquivo `js/data.js`.
- **Endereço, horários, telefone e redes sociais:** edite os trechos marcados com `[SUBSTITUIR]` em `index.html`.
- **Cores e tema claro/escuro:** ajuste os tokens `oklch()` no topo de `css/styles.css`.
