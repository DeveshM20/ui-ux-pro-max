'use strict';

const fs = require('fs');
const path = require('path');

function getRulesContent() {
  const templatePath = path.join(__dirname, 'templates', 'ui-ux-pro-max.md');
  return fs.readFileSync(templatePath, 'utf8');
}

module.exports = { getRulesContent };
