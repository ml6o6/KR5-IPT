const UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LOWER = "abcdefghijklmnopqrstuvwxyz";
const DIGITS = "0123456789";
const SYMBOLS = "!@#$%^&*()_+-={}[]:;,.<>?";

function pick(str) {
  return str[Math.floor(Math.random() * str.length)];
}

export function generatePassword(config) {
  const { length, useUpper, useLower, useDigits, useSymbols } = config;

  let pool = "";
  const guaranteed = [];

  if (useUpper) {
    pool += UPPER;
    guaranteed.push(pick(UPPER));
  }
  if (useLower) {
    pool += LOWER;
    guaranteed.push(pick(LOWER));
  }
  if (useDigits) {
    pool += DIGITS;
    guaranteed.push(pick(DIGITS));
  }
  if (useSymbols) {
    pool += SYMBOLS;
    guaranteed.push(pick(SYMBOLS));
  }

  const remaining = length - guaranteed.length;
  const chars = [...guaranteed];

  for (let i = 0; i < remaining; i++) {
    chars.push(pick(pool));
  }

  for (let i = chars.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }

  return chars.join("");
}
