# React Component SSR Bundler

This repository demonstrates how to bundle individual React components into standalone JavaScript SSR functions.  
Each component is compiled from TSX → JS including all dependencies, and can be server-side rendered using a simple Node import.

---

## 🚀 Features

- Convert all `.tsx` components into bundled `.js` files
- Includes **3rd-party libraries** inside each bundle
- Generates `.ssr.js` wrappers that export a `render()` function for HTML output
- Runs automatically before the React build via `npm run pre-build`
- Fully SSR compatible — can plug into any backend (Node, serverless, etc.)

---

## 📁 Project Structure

```bash
react-component-ssr-bundler/
├─ src/
│  ├─ components/
│  │  ├─ Button.tsx
│  │  └─ Card.tsx
│  └─ index.tsx
├─ dist/
│  └─ components/        # Bundles generated here
├─ build-components.js   # Pre-build bundler script
├─ package.json
├─ tsconfig.json
└─ README.md
```

---

## 🔧 Setup

```bash
npm install
```

---

## 📦 Build Process

Runs automatically:

```bash
npm run build
```

Or manually:

```bash
npm run pre-build
```

This will produce:

```
dist/components/
 ├─ Button.js        # Bundled component
 ├─ Button.ssr.js    # HTML render export
 ├─ Card.js
 └─ Card.ssr.js
```

---

## 🧪 Usage Example

```js
import { render } from "./dist/components/Button.ssr.js";

const html = render({ label: "Click Me!" });
console.log(html);
```

Output:

```html
<button>Click Me!</button>
```

---

## 🛠️ Scripts

| Command             | Description                                     |
| ------------------- | ----------------------------------------------- |
| `npm run pre-build` | Bundles components and creates SSR render files |
| `npm run build`     | Runs pre-build then builds React app            |

---

## ⚙️ Tools Used

- **React 18**
- **esbuild** (fast bundling)
- **ReactDOMServer** for rendering

---

## 📌 Use Cases

- Server-renderable UI components for multiple platforms
- React components as CMS templates
- Micro-frontend rendering engines
- Precompiled component store for SaaS builders

---

## 🤝 Contributing

PRs are welcome!
If you have suggestions, feel free to open an issue.

---

## 📄 License

MIT License © 2025
