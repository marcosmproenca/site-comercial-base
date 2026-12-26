# Site Comercial Base

Modelo estático de site institucional para pequenos negócios de serviço, feito em HTML, CSS e JavaScript puros.

*English summary: A static business website template configured through a single `config.js` file, with a webhook-ready contact form and native HTML FAQ.*

## Arquivos

- `index.html`: estrutura semântica (cabeçalho, apresentação, serviços, sobre, dúvidas com `<details>`, contato e rodapé).
- `styles.css`: layout responsivo e minimalista em tema claro, com variáveis de cor em `:root`.
- `config.js`: objeto único com os dados do cliente, serviços, perguntas frequentes e URL do webhook.
- `app.js`: renderiza o conteúdo a partir de `config.js`, valida o formulário e envia o JSON via `fetch`.
- `.nojekyll`: evita processamento pelo Jekyll ao publicar no GitHub Pages.
- `LICENSE`: licença MIT.

## Como adaptar para um cliente

1. Abra `config.js` e substitua os dados fictícios da "Oficina Norte" (nome, cidade, WhatsApp, e-mail, horário, serviços e perguntas frequentes).
2. Em `styles.css`, ajuste `--color-accent` e `--color-accent-hover` no bloco `:root` para usar a cor principal da marca.
3. Atualize o `<title>` e a meta tag `description` iniciais em `index.html` para manter coerência antes do carregamento do JavaScript.

## Como conectar o formulário

Defina `webhookUrl` em `config.js` com o endpoint que receberá um `POST` em `application/json`:

```json
{
  "name": "Nome do contato",
  "contact": "(51) 99999-9999",
  "message": "Descrição do serviço.",
  "business": "Oficina Norte",
  "sourceUrl": "https://exemplo.com/",
  "submittedAt": "2026-01-01T12:00:00.000Z"
}
```

Compatível com webhooks do **n8n**, **Make**, **Formspree** ou uma API própria (desde que o destino aceite requisições CORS do domínio onde o site estiver publicado). Enquanto `webhookUrl` estiver vazio, o formulário opera em modo demonstração: valida os campos e exibe aviso de que nenhum dado foi enviado.

## Como publicar

- **GitHub Pages**: envie os arquivos para a branch principal, ative *Pages* em *Settings > Pages* e selecione a raiz do repositório. O arquivo `.nojekyll` já está incluído.
- **Vercel / Netlify**: conecte o repositório sem comando de build e defina o diretório de saída como a raiz (`.`).

## Limitações

- Não inclui backend próprio, painel administrativo ou envio de e-mail nativo.
- O campo `honeypot` ajuda contra bots básicos, mas não substitui validação ou limitação de taxa no servidor/webhook.
- Como os textos principais são injetados via JavaScript a partir de `config.js`, recomenda-se manter o texto inicial de `index.html` atualizado para indexação básica e acessibilidade sem JS.

## Licença

MIT — Copyright (c) 2026 Marcos Proença.
