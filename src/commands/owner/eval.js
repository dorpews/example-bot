const { inspect } = require('node:util');

module.exports = {
  name: 'eval',
  description: 'Executa código JavaScript (proprietário).',
  ownerOnly: true,
  async run(message, args, client) {
    const code = args.join(' ');
    if (!code) return message.reply('Envie o código: `!eval 1 + 1`');

    try {
      let result = eval(code);
      if (result instanceof Promise) result = await result;

      const output = inspect(result, { depth: 2 });
      const content = `\`\`\`js\n${output}\n\`\`\``;
      await message.reply(content.length > 1990 ? `${content.slice(0, 1985)}...\`\`\`` : content);
    } catch (error) {
      const content = `\`\`\`js\n${error.stack ?? error}\n\`\`\``;
      await message.reply(content.slice(0, 1990));
    }
  },
};
