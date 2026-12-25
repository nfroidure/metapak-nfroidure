import { describe, test, beforeEach, expect, jest } from '@jest/globals';
import packageTransformer from './package.js';
import { type LogService } from 'metapak';

describe('jsdocs', () => {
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
              configs: ['jsdocs'],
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
    "jsdoc-to-markdown": "^9.1.3",
  },
  "greenkeeper": {
    "ignore": [],
  },
  "metapak": {
    "configs": [
      "jsdocs",
    ],
    "data": {
      "files": "yolo.js",
    },
  },
  "scripts": {
    "doc": "echo "# API" > API.md; jsdoc2md yolo.js >> API.md && git add API.md",
    "precommit": "node --run doc",
    "preversion": "node --run doc",
  },
}
`);
    });

    test('should work with a typescript setup', () => {
      expect(
        packageTransformer(
          {
            metapak: {
              configs: ['jsdocs', 'typescript'],
              data: {
                files: 'yolo.ts',
                distFiles: 'yolo.js',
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
    "jsdoc-to-markdown": "^9.1.3",
  },
  "greenkeeper": {
    "ignore": [],
  },
  "metapak": {
    "configs": [
      "jsdocs",
      "typescript",
    ],
    "data": {
      "distFiles": "yolo.js",
      "files": "yolo.ts",
    },
  },
  "scripts": {
    "doc": "echo "# API" > API.md; jsdoc2md yolo.ts >> API.md && git add API.md",
    "precommit": "node --run doc",
    "preversion": "node --run doc",
  },
}
`);
    });
  });
});
