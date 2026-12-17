import { inspect } from 'node:util';
import {
  ApplicationCommandOptionType,
  ApplicationIntegrationType,
  Command,
  InteractionContextType,
  MessageFlags,
} from 'seyfert';

export default class EvalCommand extends Command {
  name = 'eval';
  description = 'Executa código JavaScript (proprietário).';
  contexts = [
    InteractionContextType.Guild,
    InteractionContextType.BotDM,
    InteractionContextType.PrivateChannel,
  ];
  integrationTypes = [ApplicationIntegrationType.GuildInstall];
  options = [
    {
      name: 'code',
      description: 'Código JavaScript a executar',
      type: ApplicationCommandOptionType.String,
      required: true,
    },
  ];

  async run(ctx) {
    if (ctx.author.id !== process.env.OWNER_ID) {
      return ctx.write({
        content: 'Apenas o proprietário do bot pode usar este comando.',
        flags: MessageFlags.Ephemeral,
      });
    }

    const code = ctx.options.code;
    const client = ctx.client;

    try {
      let result = eval(code);
      if (result instanceof Promise) result = await result;

      const output = inspect(result, { depth: 2 });
      const content = `\`\`\`js\n${output}\n\`\`\``;
      await ctx.write({
        content: content.length > 1990 ? `${content.slice(0, 1985)}...\`\`\`` : content,
      });
    } catch (error) {
      const content = `\`\`\`js\n${error.stack ?? error}\n\`\`\``;
      await ctx.write({ content: content.slice(0, 1990) });
    }
  }
}
