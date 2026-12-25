import { describe, test, beforeEach, expect, jest } from '@jest/globals';
import packageTransformer from './package.js';
import { type LogService } from 'metapak';

describe('jsarch', () => {
  describe('Package transformer', () => {
    const PROJECT_DIR = '/lol/';
    const log = jest.fn<LogService>();

    beforeEach(() => {
      log.mockReset();
    });

    test('should work with an empty package.json', () => {
      expect(
        packageTransformer(
          {
            metapak: {
              configs: ['jsarch'],
              data: {
                files: 'yolo.js',
              },
            },
            greenkeeper: {
              ignore: [],
            },
          },
          { PROJECT_DIR, log },
        ),
      ).toMatchInlineSnapshot(`
     {
       "devDependencies": {
         "jsarch": "^7.1.2",
       },
       "greenkeeper": {
         "ignore": [],
       },
       "metapak": {
         "configs": [
           "jsarch",
         ],
         "data": {
           "files": "yolo.js",
         },
       },
       "scripts": {
         "architecture": "jsarch yolo.js > ARCHITECTURE.md && git add ARCHITECTURE.md",
         "precommit": "node --run architecture",
         "preversion": "node --run architecture",
       },
     }
    `);
    });

    test('should work with child package', () => {
      expect(
        packageTransformer(
          {
            metapak: {
              configs: ['jsarch'],
              data: {
                childPackage: true,
                files: 'yolo.js',
              },
            },
            greenkeeper: {
              ignore: [],
            },
          },
          { PROJECT_DIR, log },
        ),
      ).toMatchInlineSnapshot(`
     {
       "devDependencies": {
         "jsarch": "^7.1.2",
       },
       "greenkeeper": {
         "ignore": [],
       },
       "metapak": {
         "configs": [
           "jsarch",
         ],
         "data": {
           "childPackage": true,
           "files": "yolo.js",
         },
       },
       "scripts": {
         "architecture": "jsarch yolo.js > ARCHITECTURE.md && git add ARCHITECTURE.md",
       },
     }
    `);
    });

    test('should work with typescrit configs', () => {
      expect(
        packageTransformer(
          {
            metapak: {
              configs: ['jsarch', 'typescript'],
              data: {
                childPackage: true,
                files: 'yolo.js',
              },
            },
            greenkeeper: {
              ignore: [],
            },
          },
          { PROJECT_DIR, log },
        ),
      ).toMatchInlineSnapshot(`
     {
       "devDependencies": {
         "jsarch": "^7.1.2",
       },
       "greenkeeper": {
         "ignore": [],
       },
       "metapak": {
         "configs": [
           "jsarch",
           "typescript",
         ],
         "data": {
           "childPackage": true,
           "files": "yolo.js",
         },
       },
       "scripts": {
         "architecture": "jsarch yolo.js > ARCHITECTURE.md && git add ARCHITECTURE.md",
       },
     }
    `);
    });
  });
});
