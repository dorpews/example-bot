import { setupCreators } from '@ezzi/base';

export const { createCommand, createEvent, createResponder } = setupCreators({
  commands: {
    prefix: () => [process.env.PREFIX ?? '!'],
  },
});
