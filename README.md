# 🔐 ROT13 Cipher

A clean, elegant ROT13 calculator that runs entirely in your browser. Type on one side, read the transformed text on the other — instantly, with no build step and no dependencies.

> **ROT13** rotates each letter 13 places through the alphabet. Because the Latin alphabet has 26 letters, applying it twice returns the original text. That symmetry means **encoding and decoding are the exact same operation**.

## ✨ Features

- **Live transformation** — output updates as you type
- **Symmetric** — the same field encodes and decodes; ROT13 is its own inverse
- **Copy & paste helpers** — one-tap clipboard buttons
- **Character counters** for both panels
- **Glassy aurora UI** — dark, calm, responsive, and motion-reduced friendly
- **Zero dependencies** — plain HTML, CSS, and JavaScript

## 🚀 Usage

Just open `index.html` in any modern browser. That's it.

Or serve it locally:

```bash
# Python 3
python3 -m http.server 8000

# or Node
npx serve .
```

Then visit <http://localhost:8000>.

## 🧠 How it works

The whole cipher is a handful of lines:

```js
function rot13(text) {
  return text.replace(/[a-z]/gi, (char) => {
    const base = char <= "Z" ? 65 : 97;       // 'A' (65) or 'a' (97)
    const offset = char.charCodeAt(0) - base;  // position in the alphabet
    return String.fromCharCode(base + ((offset + 13) % 26));
  });
}
```

Only ASCII letters are shifted; digits, punctuation, whitespace, and other
characters pass through untouched.

## 📁 Project structure

```
rot13-calculator/
├── index.html   # markup
├── style.css    # glassy dark theme
├── script.js    # ROT13 logic + interactions
└── README.md
```

## 📜 License

Released under the [MIT License](LICENSE).
