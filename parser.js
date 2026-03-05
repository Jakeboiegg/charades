import {wordlist} from "/wordlist.js"

export function parseWordlist(text) {
  const lines = text.split(/\r?\n/);
  const result = {};
  let currentTheme = null;

  for (const line of lines) {
    const trimmed = line.trim();

    if (trimmed === "") continue; // skip empty lines

    if (trimmed.startsWith("#")) {
      // new theme
      currentTheme = trimmed.slice(1).trim();
      result[currentTheme] = [];
    } else if (currentTheme) {
      // add word under current theme
      result[currentTheme].push(trimmed);
    }
  }

  return result;
}

export function init_wordlist() {
  if (!localStorage.getItem("wordlist")) {
    localStorage.setItem("wordlist", wordlist)
  }
}
