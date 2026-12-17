import {
  ApplicationIntegrationType,
  Command,
  InteractionContextType,
} from 'seyfert';

export default class PingCommand extends Command {
  name = 'ping';
  description = 'Mostra a latência do bot.';
  aliases = ['p'];
  contexts = [
    InteractionContextType.Guild,
    InteractionContextType.BotDM,
    InteractionContextType.PrivateChannel,
  ];
  integrationTypes = [ApplicationIntegrationType.GuildInstall];

  async run(ctx) {
    const latency = ctx.client.latency;
    const api = Number.isFinite(latency) ? `${Math.round(latency)}ms` : 'calculando...';
    await ctx.write({ content: `🏓 Pong! ${api}` });
  }
}
