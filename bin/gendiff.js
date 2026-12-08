#!/usr/bin/env node

import { parseArgs } from 'node:util';
import genDiff from '../src/index.js';
import pkg from '../package.json' with { type: 'json'}


const options = {
  help: { type: 'boolean', short: 'h' },
  version: { type: 'boolean', short: 'V' },
};

const { values } = parseArgs({ options });

if (values.help) {
  console.log(`  Usage: gendiff [options]

  Compares two configuration files and shows a difference.

  Options:
    -V, --version        output the version number
    -h, --help           display help for command`);
  process.exit(0);
}

if (values.version) {
  console.log(pkg.version);
  process.exit(0);
}

const  _ = genDiff