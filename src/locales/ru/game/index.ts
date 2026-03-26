import { general } from './general';
import { blitz } from './blitz';
import { final } from './final';
import { editor } from './editor';

export const game = {
  ...general,
  ...blitz,
  ...final,
  ...editor,
};
