#!/usr/bin/env node
'use strict';

const { createProgram } = require('../src/cli');

createProgram().parse(process.argv);
