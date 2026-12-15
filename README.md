# Portfólio — João Gabriel

Site pessoal que mostra a minha jornada como iniciante em programação: linha do tempo, projetos, habilidades e um diário de desenvolvimento.

Feito com HTML, CSS e JavaScript puros. Não tem build, não tem dependências, não tem banco de dados e não usa chaves de API, então não existe `.env` nem segredo para vazar.

## Como ver no seu computador

Opção simples: dê dois cliques em `index.html`.

Opção melhor (servidor local), na pasta do projeto:

```bash
npx serve .
# ou
python -m http.server 8000
```

Depois abra o endereço que aparecer (por exemplo `http://localhost:8000`).

## Como editar o conteúdo

Tudo que é texto está em **`content.js`**: nome, apresentação, linha do tempo, projetos, habilidades, diário e contatos.
Procure por **"EDITE"** e troque os exemplos pelos seus dados reais. Os links de contato com `"#"` ficam escondidos até você colocar o endereço verdadeiro.

Para adicionar um post no diário, copie um bloco de `devlog` e coloque no topo da lista.

## Arquivos

| Arquivo | Função |
|---|---|
| `index.html` | Estrutura da página |
| `styles.css` | Visual, cores (no topo, em `:root`) e animações |
| `main.js` | Monta o conteúdo e controla as animações de rolagem |
| `content.js` | **Seus textos e dados** |

Para mudar as cores, edite `--accent` e `--accent-2` no início de `styles.css`.

## Publicar de graça

Qualquer hospedagem de site estático serve. Alguns exemplos com plano gratuito: GitHub Pages, Netlify, Vercel e Cloudflare Pages. Os planos e limites mudam com o tempo, então confira o site de cada um antes de escolher.

Passo rápido (GitHub Pages): suba os arquivos para um repositório, vá em Settings → Pages e escolha a branch principal.

## Acessibilidade e desempenho

- Respeita a preferência de "reduzir movimento" do sistema: sem animações, o site continua completo.
- As animações usam apenas `transform` e `opacity`, que são leves.
- Efeitos de mouse (brilho e inclinação dos cards) só aparecem em dispositivos com mouse.
- Menu e botões funcionam por teclado, com foco visível.
