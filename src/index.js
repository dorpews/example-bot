import 'dotenv/config';
import { Client } from 'seyfert';

const client = new Client({
  commands: {
    prefix: () => [process.env.PREFIX ?? '!'],
  },
});

client
  .start()
  .then(() => client.uploadCommands({ cachePath: './commands.json' }))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });

process.on('unhandledRejection', (error) => console.error('[unhandledRejection]', error));
