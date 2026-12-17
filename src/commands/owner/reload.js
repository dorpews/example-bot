import { readdir } from 'node:fs/promises';
import { basename, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { ApplicationCommandOptionType, MessageFlags } from 'discord.js';
import { createCommand } from '../../core/creators.js';
import { app } from '../../core/app.js';

const COMMANDS_DIR = join(import.meta.dirname, '..');

async function listCommandFiles(dir) {
  const files = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await listCommandFiles(full)));
    else if (entry.name.endsWith('.js')) files.push(full);
  }
  return files;
}

export default createCommand({
  name: 'reload',
  description: 'Recarrega um comando ou todos (proprietário).',
  options: [
    {
      type: ApplicationCommandOptionType.String,
      name: 'name',
      description: 'Nome do arquivo do comando (ex: ping)',
      required: false,
    },
  ],
  async run(ctx) {
    if (ctx.user.id !== process.env.OWNER_ID) {
      return ctx.reply({
        content: 'Apenas o proprietário do bot pode usar este comando.',
        flags: MessageFlags.Ephemeral,
      });
    }

    const target = ctx.options.getString('name');
    const files = await listCommandFiles(COMMANDS_DIR);
    const selected = target
      ? files.filter((file) => basename(file, '.js') === target)
      : files;

    if (!selected.length) {
      return ctx.reply(`❌ Comando \`${target}\` não encontrado.`);
    }

    try {
      for (const file of selected) {
        await import(`${pathToFileURL(file).href}?update=${Date.now()}`);
      }

      await app.commands.register(ctx.client);

      const label = target ? `\`${target}\`` : 'todos os comandos';
      await ctx.reply(`✅ Recarregado: ${label}.`);
    } catch (error) {
      await ctx.reply(`❌ Erro ao recarregar: ${error.message}`);
    }
  },
});
