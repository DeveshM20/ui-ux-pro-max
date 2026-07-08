'use strict';

const useColor = process.stdout.isTTY && !process.env.NO_COLOR;

function paint(code) {
  return (text) => (useColor ? `\x1b[${code}m${text}\x1b[0m` : text);
}

module.exports = {
  green: paint(32),
  yellow: paint(33),
  red: paint(31),
  cyan: paint(36),
  bold: paint(1),
  dim: paint(2),
};
