import { describe, test, beforeEach, expect, jest } from '@jest/globals';
import packageTransformer from './package.js';
import { type LogService } from 'metapak';

describe('jest', () => {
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
              configs: ['jest'],
              data: {},
            },
            scripts: {
              test: '',
            },
            dependencies: {},
          },
          { PROJECT_DIR, log },
        ),
      ).toMatchInlineSnapshot(`
       {
         "dependencies": {},
         "devDependencies": {
           "jest": "^30.5.2",
         },
         "jest": {
           "coverageReporters": [
             "lcov",
           ],
           "roots": [
             "<rootDir>/src",
           ],
           "testPathIgnorePatterns": [
             "/node_modules/",
           ],
         },
         "metapak": {
           "configs": [
             "jest",
           ],
           "data": {},
         },
         "scripts": {
           "cover": "node --run jest -- --coverage",
           "jest": "NODE_ENV=test jest",
           "test": "node --run jest",
         },
       }
      `);
    });

    test('should work with child packages', () => {
      expect(
        packageTransformer(
          {
            metapak: {
              configs: ['jest', 'tsesm'],
              data: {
                childPackage: true,
              },
            },
            jest: {
              moduleNameMapper: {
                '#(.*)': '<rootDir>/../../node_modules/$1',
              },
            },
            dependencies: {
              '@types/jest': '^28.1.1',
            },
          },
          { PROJECT_DIR, log },
        ),
      ).toMatchInlineSnapshot(`
       {
         "dependencies": {
           "@types/jest": "^28.1.1",
         },
         "devDependencies": {
           "@swc/jest": "^0.2.39",
           "jest": "^30.5.2",
         },
         "jest": {
           "coverageReporters": [
             "lcov",
           ],
           "extensionsToTreatAsEsm": [
             ".ts",
           ],
           "globals": undefined,
           "moduleNameMapper": {
             "#(.*)": "<rootDir>/../../node_modules/$1",
             "^(\\.{1,2}/.*)\\.js$": "$1",
           },
           "preset": undefined,
           "roots": [
             "<rootDir>/src",
           ],
           "testEnvironment": "node",
           "testPathIgnorePatterns": [
             "/node_modules/",
           ],
           "transform": {
             "^.+\\.tsx?$": [
               "@swc/jest",
               {},
             ],
           },
         },
         "metapak": {
           "configs": [
             "jest",
             "tsesm",
           ],
           "data": {
             "childPackage": true,
           },
         },
         "scripts": {
           "cover": "node --run jest -- --coverage",
           "jest": "NODE_OPTIONS=--experimental-vm-modules NODE_ENV=test jest",
           "test": "node --run jest",
         },
       }
      `);
    });
  });
});
