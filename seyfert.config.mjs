import 'dotenv/config';
import { config } from 'seyfert';

export default config.bot({
  token: process.env.TOKEN ?? '',
  intents: ['Guilds', 'GuildMessages', 'MessageContent'],
  locations: {
    base: 'src',
    commands: 'commands',
  },
});
