import { describe, test, expect } from '@jest/globals';
import packageTransformer from './package.js';

describe('private', () => {
  describe('Package transformer', () => {
    test('should work', () => {
      expect(
        packageTransformer({
          metapak: {
            configs: ['tsesm'],
            data: {},
          },
        }),
      ).toMatchInlineSnapshot(`
       {
         "devDependencies": {
           "@swc/cli": "^0.8.1",
           "@swc/core": "^1.16.31",
           "rimraf": "^6.1.5",
           "typescript": "^6.0.3",
         },
         "exports": "./dist/index.js",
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
         "types": "./dist/index.d.ts",
       }
      `);
    });
  });
});
