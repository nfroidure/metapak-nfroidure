import { describe, test, beforeEach, expect, jest } from '@jest/globals';
import packageTransformer from './package.js';
import { type LogService } from 'metapak';

describe('private', () => {
  describe('Package transformer', () => {
    const PROJECT_DIR = '/lol/';
    const log = jest.fn<LogService>();

    beforeEach(() => {
      log.mockReset();
    });

    test('should work', () => {
      expect(
        packageTransformer(
          {
            metapak: {
              configs: ['private'],
              data: {},
            },
          },
          { PROJECT_DIR, log },
        ),
      ).toMatchInlineSnapshot(`
        {
          "metapak": {
            "configs": [
              "private",
            ],
            "data": {},
          },
          "private": true,
        }
      `);
    });
  });
});
