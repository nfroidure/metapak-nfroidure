import { describe, test, beforeEach, expect, jest } from '@jest/globals';
import packageTransformer from './package.js';
import { type LogService } from 'metapak';

describe('eslint', () => {
  describe('Package transformer', () => {
    const PROJECT_DIR = '/lol/';
    const log = jest.fn<LogService>();

    beforeEach(() => {
      log.mockReset();
    });

    test('should work with some files', () => {
      expect(
        packageTransformer(
          {
            metapak: {
              configs: ['eslint'],
              data: {
                files: 'src/*.js src/**/*.js',
              },
            },
          },
          { PROJECT_DIR, log },
        ),
      ).toMatchInlineSnapshot(`
       {
         "devDependencies": {
           "@eslint/js": "^10.0.1",
           "eslint": "^10.17.0",
           "eslint-config-prettier": "^10.2.0",
           "eslint-plugin-jest": "^29.18.3",
           "eslint-plugin-prettier": "^5.5.7",
           "prettier": "^3.10.3",
         },
         "metapak": {
           "configs": [
             "eslint",
           ],
           "data": {
             "files": "src/*.js src/**/*.js",
           },
         },
         "prettier": {
           "printWidth": 80,
           "proseWrap": "always",
           "semi": true,
           "singleQuote": true,
           "trailingComma": "all",
         },
         "scripts": {
           "format": "node --run prettier",
           "lint": "eslint src/*.js src/**/*.js",
           "prettier": "prettier --write src/*.js src/**/*.js",
         },
       }
      `);
    });

    test('should work with child packages', () => {
      expect(
        packageTransformer(
          {
            metapak: {
              configs: ['eslint'],
              data: {
                childPackage: true,
                files: 'src/*.js src/**/*.js',
              },
            },
          },
          { PROJECT_DIR, log },
        ),
      ).toMatchInlineSnapshot(`
       {
         "devDependencies": {
           "@eslint/js": "^10.0.1",
           "eslint": "^10.17.0",
           "eslint-config-prettier": "^10.2.0",
           "eslint-plugin-jest": "^29.18.3",
           "eslint-plugin-prettier": "^5.5.7",
           "prettier": "^3.10.3",
         },
         "metapak": {
           "configs": [
             "eslint",
           ],
           "data": {
             "childPackage": true,
             "files": "src/*.js src/**/*.js",
           },
         },
         "prettier": {
           "printWidth": 80,
           "proseWrap": "always",
           "semi": true,
           "singleQuote": true,
           "trailingComma": "all",
         },
         "scripts": {
           "format": "node --run prettier",
           "lint": "eslint src/*.js src/**/*.js",
           "prettier": "prettier --write src/*.js src/**/*.js",
         },
       }
      `);
    });

    test('should work with typescript configs', () => {
      expect(
        packageTransformer(
          {
            metapak: {
              configs: ['eslint', 'typescript'],
              data: {
                childPackage: true,
                files: 'src/*.js src/**/*.js',
              },
            },
          },
          { PROJECT_DIR, log },
        ),
      ).toMatchInlineSnapshot(`
       {
         "devDependencies": {
           "@eslint/js": "^10.0.1",
           "eslint": "^10.17.0",
           "eslint-config-prettier": "^10.2.0",
           "eslint-plugin-jest": "^29.18.3",
           "eslint-plugin-prettier": "^5.5.7",
           "prettier": "^3.10.3",
         },
         "metapak": {
           "configs": [
             "eslint",
             "typescript",
           ],
           "data": {
             "childPackage": true,
             "files": "src/*.js src/**/*.js",
           },
         },
         "prettier": {
           "printWidth": 80,
           "proseWrap": "always",
           "semi": true,
           "singleQuote": true,
           "trailingComma": "all",
         },
         "scripts": {
           "format": "node --run prettier",
           "lint": "eslint src/*.js src/**/*.js",
           "prettier": "prettier --write src/*.js src/**/*.js",
         },
       }
      `);
    });
  });
});
