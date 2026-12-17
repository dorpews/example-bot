import {
  ApplicationCommandOptionType,
  ApplicationIntegrationType,
  Command,
  InteractionContextType,
  MessageFlags,
} from 'seyfert';

export default class ReloadCommand extends Command {
  name = 'reload';
  description = 'Recarrega um comando ou todos (proprietário).';
  contexts = [
    InteractionContextType.Guild,
    InteractionContextType.BotDM,
    InteractionContextType.PrivateChannel,
  ];
  integrationTypes = [ApplicationIntegrationType.GuildInstall];
  options = [
    {
      name: 'name',
      description: 'Nome do comando para recarregar',
      type: ApplicationCommandOptionType.String,
      required: false,
    },
  ];

  async run(ctx) {
    if (ctx.author.id !== process.env.OWNER_ID) {
      return ctx.write({
        content: 'Apenas o proprietário do bot pode usar este comando.',
        flags: MessageFlags.Ephemeral,
      });
    }

    const name = ctx.options.name;

    try {
      if (name) {
        const reloaded = await ctx.client.commands.reload(name);
        if (!reloaded) {
          return ctx.write({ content: `❌ Comando \`${name}\` não encontrado.` });
        }
        await ctx.client.uploadCommands();
        return ctx.write({ content: `✅ Comando \`${name}\` recarregado.` });
      }

      await ctx.client.commands.reloadAll();
      await ctx.client.uploadCommands();
      await ctx.write({ content: '✅ Todos os comandos foram recarregados.' });
    } catch (error) {
      await ctx.write({ content: `❌ Erro ao recarregar: ${error.message}` });
    }
  }
}
