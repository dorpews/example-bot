import 'dotenv/config';
import { GatewayIntentBits } from 'discord.js';
import { bootstrap } from '@ezzi/base';
import './core/creators.js';

await bootstrap({
  meta: import.meta,
  token: process.env.TOKEN,
  modules: ['./commands/**/*.js'],
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});
