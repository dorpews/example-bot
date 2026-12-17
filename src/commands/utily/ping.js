import { createCommand } from '../../core/creators.js';

export default createCommand({
  name: 'ping',
  description: 'Mostra a latência do bot.',
  aliases: ['p'],
  run(ctx) {
    const ping = Math.round(ctx.client.ws.ping);
    return ctx.reply(`🏓 Pong! ${ping}ms`);
  },
});
