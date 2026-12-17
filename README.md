<img width="100%" src="https://capsule-render.vercel.app/api?type=waving&color=808080&height=120&section=header"/>

# Base Discord.js V14

![Stars](https://img.shields.io/github/stars/dorpews/example-bot?style=social)
![Forks](https://img.shields.io/github/forks/dorpews/example-bot)
![License](https://img.shields.io/github/license/dorpews/example-bot)

Este repositório é uma base simples para desenvolvimento de bots no Discord.js v14, criada para quem quer começar e precisa de uma estrutura inicial.

O projeto já traz configurações essenciais e exemplos básicos. Sinta-se livre para usar e adaptar como quiser.

> Esta é a branch **discord.js**. Também existem as branches `seyfert` e `ezzi`.

---

## Como usar

1. Clone o repositório:
   ```bash
   git clone -b discord.js https://github.com/dorpews/example-bot.git
   ```
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Configure o arquivo `.env` com o token do bot, o id da sua conta e o prefixo.  
   O prefixo também pode ser alterado em `src/core/index.js`.

4. Inicie o bot:
   ```bash
   npm run start
   ```

### Comandos

| Comando | Descrição |
| --- | --- |
| `!ping` | Mostra a latência do bot |
| `!eval <código>` | Executa código JavaScript (proprietário) |
| `!reload` | Recarrega os comandos (proprietário) |

---

## Estrutura do Projeto

```
example-bot/
├── src/
│   ├── core/
│   │   └── index.js
│   └── commands/
│       ├── utily/
│       │   └── ping.js
│       └── owner/
│           ├── eval.js
│           └── reload.js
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
