/**
 * ROT13 Cipher — logic & interactions
 *
 * ROT13 is a Caesar cipher with a fixed shift of 13. Because the Latin
 * alphabet has 26 letters, applying it twice returns the original text,
 * which makes encode and decode the exact same operation.
 */

"use strict";

/**
 * Apply the ROT13 transform to a string.
 * Non-alphabetic characters are passed through untouched.
 *
 * @param {string} text - Input text.
 * @returns {string} The ROT13-transformed text.
 */
function rot13(text) {
  return text.replace(/[a-z]/gi, (char) => {
    const base = char <= "Z" ? 65 : 97; // 'A' or 'a'
    const offset = char.charCodeAt(0) - base;
    return String.fromCharCode(base + ((offset + 13) % 26));
  });
}

/** Pluralise the character counter label. */
const charLabel = (n) => `${n} char${n === 1 ? "" : "s"}`;

// --- Element references -------------------------------------------------
const els = {
  input: document.getElementById("input"),
  output: document.getElementById("output"),
  counters: {
    input: document.querySelector('[data-counter="input"]'),
    output: document.querySelector('[data-counter="output"]'),
  },
  toast: document.querySelector(".toast"),
};

let toastTimer = null;

/**
 * Flash a transient message at the bottom of the screen.
 * @param {string} message
 */
function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.add("toast--show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    els.toast.classList.remove("toast--show");
  }, 1800);
}

/** Recompute the output from the current input and refresh counters. */
function render() {
  const value = els.input.value;
  els.output.value = rot13(value);
  els.counters.input.textContent = charLabel(value.length);
  els.counters.output.textContent = charLabel(els.output.value.length);
}

// --- Action handlers ----------------------------------------------------
const actions = {
  async copy() {
    if (!els.output.value) return showToast("Nothing to copy yet");
    try {
      await navigator.clipboard.writeText(els.output.value);
      showToast("Copied to clipboard ✓");
    } catch {
      // Fallback for browsers without the async clipboard API.
      els.output.select();
      document.execCommand("copy");
      showToast("Copied ✓");
    }
  },

  async paste() {
    try {
      const text = await navigator.clipboard.readText();
      els.input.value = text;
      render();
      els.input.focus();
      showToast("Pasted from clipboard");
    } catch {
      showToast("Clipboard access blocked — paste manually");
      els.input.focus();
    }
  },

  clear() {
    if (!els.input.value) return;
    els.input.value = "";
    render();
    els.input.focus();
    showToast("Cleared");
  },

  sample() {
    els.input.value = "The quick brown fox jumps over 13 lazy dogs!";
    render();
    els.input.focus();
    showToast("Sample loaded — edit away");
  },
};

// --- Wiring -------------------------------------------------------------
els.input.addEventListener("input", render);

document.querySelectorAll("[data-action]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const handler = actions[btn.dataset.action];
    if (handler) handler();
  });
});

// Initial paint.
render();
