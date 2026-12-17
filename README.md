<img width="100%" src="https://capsule-render.vercel.app/api?type=waving&color=808080&height=120&section=header"/>

# Base Seyfert

![Stars](https://img.shields.io/github/stars/dorpews/example-bot?style=social)
![Forks](https://img.shields.io/github/forks/dorpews/example-bot)
![License](https://img.shields.io/github/license/dorpews/example-bot)

Este repositório é uma base simples para desenvolvimento de bots no Discord com [Seyfert](https://seyfert.dev), criada para quem quer começar e precisa de uma estrutura inicial.

O projeto já traz configurações essenciais e exemplos básicos. Sinta-se livre para usar e adaptar como quiser.

> Esta é a branch **seyfert**. Também existem as branches `discord.js` e `ezzi`.

---

## Como usar

1. Clone o repositório:
   ```bash
   git clone -b seyfert https://github.com/dorpews/example-bot.git
   ```
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Configure o arquivo `.env` com o token do bot, o id da sua conta e o prefixo.
4. Ative o **Message Content Intent** no Discord Developer Portal (necessário para os comandos por prefixo).
5. Inicie o bot:
   ```bash
   npm run start
   ```

### Comandos

Os comandos funcionam como slash command e também por prefixo (opções no prefixo usam o formato `-opcao valor`).

| Comando | Descrição |
| --- | --- |
| `/ping` ou `!ping` | Mostra a latência do bot |
| `/eval code:<código>` ou `!eval -code <código>` | Executa código JavaScript (proprietário) |
| `/reload [name]` ou `!reload [-name <comando>]` | Recarrega um comando ou todos (proprietário) |

---

## Estrutura do Projeto

```
example-bot/
├── src/
│   ├── index.js
│   └── commands/
│       ├── utily/
│       │   └── ping.js
│       └── owner/
│           ├── eval.js
│           └── reload.js
├── seyfert.config.mjs
├── .env.example
├── package.json
└── README.md
```

---

## Contribuição

Sugestões e melhorias são bem-vindas!  
Abra uma _issue_ ou envie um _pull request_.

## Licença

MIT

<img width="100%" src="https://capsule-render.vercel.app/api?type=waving&color=808080&height=120&section=footer"/>
