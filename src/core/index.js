require('dotenv/config');
const { readdirSync } = require('node:fs');
const { join } = require('node:path');
const { Client, Collection, Events, GatewayIntentBits } = require('discord.js');

const PREFIX = process.env.PREFIX ?? '!';
const OWNER_ID = process.env.OWNER_ID;
const TOKEN = process.env.TOKEN;

if (!TOKEN) {
  console.error('Defina o TOKEN no arquivo .env');
  process.exit(1);
}

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

client.commands = new Collection();

function commandFiles(dir) {
  const files = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...commandFiles(full));
    else if (entry.name.endsWith('.js')) files.push(full);
  }
  return files;
}

function loadCommands() {
  client.commands.clear();
  let total = 0;

  for (const file of commandFiles(join(__dirname, '..', 'commands'))) {
    delete require.cache[require.resolve(file)];
    const command = require(file);

    if (!command?.name) {
      console.warn(`[comandos] ${file} não exporta um comando válido.`);
      continue;
    }

    client.commands.set(command.name, command);
    for (const alias of command.aliases ?? []) {
      client.commands.set(alias, command);
    }
    total++;
  }

  return total;
}

client.loadCommands = loadCommands;
loadCommands();

client.once(Events.ClientReady, (c) => {
  console.log(`Bot conectado como ${c.user.tag}`);
});

client.on(Events.MessageCreate, async (message) => {
  if (message.author.bot || !message.guild) return;
  if (!message.content.startsWith(PREFIX)) return;

  const [name, ...args] = message.content.slice(PREFIX.length).trim().split(/\s+/);
  if (!name) return;

  const command = client.commands.get(name.toLowerCase());
  if (!command) return;

  if (command.ownerOnly && message.author.id !== OWNER_ID) {
    return message.reply('Apenas o proprietário do bot pode usar este comando.');
  }

  try {
    await command.run(message, args, client);
  } catch (error) {
    console.error(`[comando:${command.name}]`, error);
    await message.reply('Ocorreu um erro ao executar o comando.').catch(() => {});
  }
});

client.on(Events.Error, (error) => console.error('[discord.js]', error));
process.on('unhandledRejection', (error) => console.error('[unhandledRejection]', error));

client.login(TOKEN);
