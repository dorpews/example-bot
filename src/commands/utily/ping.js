const { version } = require('discord.js');

module.exports = {
  name: 'ping',
  description: 'Mostra a latência do bot.',
  aliases: ['p'],
  async run(message) {
    const sent = await message.reply('Calculando...');
    const latency = sent.createdTimestamp - message.createdTimestamp;

    await sent.edit(
      `🏓 Pong!\n` +
      `Latência: **${latency}ms**\n` +
      `API: **${Math.round(message.client.ws.ping)}ms**\n` +
      `Discord.js: **v${version}**`
    );
  },
};
