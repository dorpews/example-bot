module.exports = {
  name: 'reload',
  description: 'Recarrega os comandos (proprietário).',
  ownerOnly: true,
  async run(message, _args, client) {
    try {
      const total = client.loadCommands();
      await message.reply(`✅ Comandos recarregados (${total}).`);
    } catch (error) {
      await message.reply(`❌ Erro ao recarregar: ${error.message}`);
    }
  },
};
