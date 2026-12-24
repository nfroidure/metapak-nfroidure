import { ensureScript, ensureVersion } from '../lib.js';
import { type PackageJSONTransformer } from 'metapak';

const BUILD_COMMAND = 'node --run build';

const transformer: PackageJSONTransformer<
  { childPackage?: boolean; rootPackage?: boolean },
  object
> = (packageConf) => {
  const {
    metapak: { data },
  } = packageConf;

  // Declare an ESM module
  packageConf.type = 'module';
  packageConf.exports =
    typeof packageConf.exports === 'object'
      ? packageConf.exports
      : {
          '.': {
            import: './dist/index.js',
            types: './dist/index.d.ts',
          },
        };
  delete packageConf.main;
  delete packageConf.types;

  // Add the dev dependencies
  packageConf.devDependencies = packageConf.devDependencies || {};

  // Switch progressively to the native TypeScript compiler
  packageConf.devDependencies.typescript =
    packageConf.devDependencies.typescript?.startsWith('^7')
      ? ensureVersion('^7.1.2', packageConf.devDependencies.typescript)
      : ensureVersion('^6.0.3', packageConf.devDependencies.typescript);
  packageConf.devDependencies.rimraf = ensureVersion(
    '^6.1.6',
    packageConf.devDependencies.rimraf,
  );
  packageConf.devDependencies['@swc/cli'] = ensureVersion(
    '^0.8.1',
    packageConf.devDependencies['@swc/cli'],
  );
  packageConf.devDependencies['@swc/core'] = ensureVersion(
    '^1.16.32',
    packageConf.devDependencies['@swc/core'],
  );
  delete packageConf.devDependencies['@swc/helpers'];

  packageConf.scripts = packageConf.scripts || {};
  packageConf.scripts.build = data.rootPackage
    ? 'lerna run build'
    : "rimraf 'dist' && tsc --outDir dist";
  // Currently SWC do not emit types which makes it usefull only
  // to quickly rebuild a module project...
  if (!data.rootPackage) {
    packageConf.scripts.rebuild = 'swc ./src -s -d dist -C jsc.target=es2022';
  }
  packageConf.scripts['types'] = data.rootPackage
    ? 'lerna run type-check'
    : 'tsc --pretty --noEmit';
  delete packageConf.scripts['type-check'];

  // Install mandatory scripts
  if (!data.childPackage) {
    packageConf.scripts.precommit = ensureScript(
      packageConf.scripts.precommit,
      BUILD_COMMAND,
      'npm run build',
    );
    packageConf.scripts.preversion = ensureScript(
      packageConf.scripts.preversion,
      BUILD_COMMAND,
      'npm run build',
    );
  }

  // Remove eventual old dependencies
  delete packageConf.devDependencies['babel-plugin-knifecycle'];
  Object.keys(packageConf.devDependencies || {}).forEach((key) => {
    if (key.startsWith('@babel')) {
      delete packageConf?.devDependencies?.[key];
    }
  });

  // Remove eventual old configurations
  delete packageConf.module;
  delete packageConf.scripts.compile;
  delete packageConf.scripts['compile:cjs'];
  delete packageConf.scripts['compile:mjs'];
  delete packageConf.scripts.types;

  return packageConf;
};

export default transformer;
