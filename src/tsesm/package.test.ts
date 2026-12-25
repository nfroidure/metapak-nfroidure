import { describe, test, beforeEach, expect, jest } from '@jest/globals';
import packageTransformer from './package.js';
import { type LogService } from 'metapak';

describe('tsesm', () => {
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
              configs: ['tsesm'],
              data: {},
            },
          },
          { PROJECT_DIR, log },
        ),
      ).toMatchInlineSnapshot(`
       {
         "devDependencies": {
           "@swc/cli": "^0.8.1",
           "@swc/core": "^1.16.32",
           "rimraf": "^6.1.6",
           "typescript": "^6.0.3",
         },
         "exports": {
           ".": {
             "import": "./dist/index.js",
             "types": "./dist/index.d.ts",
           },
         },
         "metapak": {
           "configs": [
             "tsesm",
           ],
           "data": {},
         },
         "scripts": {
           "build": "rimraf 'dist' && tsc --outDir dist",
           "precommit": "node --run build",
           "preversion": "node --run build",
           "rebuild": "swc ./src -s -d dist -C jsc.target=es2022",
         },
         "type": "module",
       }
      `);
    });
  });
});
