import { inspect } from 'node:util';
import { ApplicationCommandOptionType, MessageFlags } from 'discord.js';
import { createCommand } from '../../core/creators.js';

export default createCommand({
  name: 'eval',
  description: 'Executa código JavaScript (proprietário).',
  options: [
    {
      type: ApplicationCommandOptionType.String,
      name: 'code',
      description: 'Código JavaScript a executar',
      required: true,
    },
  ],
  async run(ctx) {
    if (ctx.user.id !== process.env.OWNER_ID) {
      return ctx.reply({
        content: 'Apenas o proprietário do bot pode usar este comando.',
        flags: MessageFlags.Ephemeral,
      });
    }

    const code = ctx.options.getString('code', true);
    const client = ctx.client;

    try {
      let result = eval(code);
      if (result instanceof Promise) result = await result;

      const output = inspect(result, { depth: 2 });
      const content = `\`\`\`js\n${output}\n\`\`\``;
      await ctx.reply(content.length > 1990 ? `${content.slice(0, 1985)}...\`\`\`` : content);
    } catch (error) {
      const content = `\`\`\`js\n${error.stack ?? error}\n\`\`\``;
      await ctx.reply(content.slice(0, 1990));
    }
  },
});
