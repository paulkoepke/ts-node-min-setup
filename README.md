# Modern Node.js + TypeScript Setup

A modern Node.js project with TypeScript and ES Modules.

## 🚀 Features

- **TypeScript 5.3+** with strict configuration
- **ES Modules** (ESM) instead of CommonJS
- **tsx** for fast development
- **ESLint & Prettier** for code quality
- Type-safe development with full TypeScript support

## 📦 Installation

```bash
npm install
```

## 🛠️ Scripts

### Development
```bash
npm run dev
```
Runs the project once in development mode (using tsx).

### Build
```bash
npm run build
```
Compiles TypeScript to JavaScript in the `dist/` folder.

### Production
```bash
npm start
```
Starts the compiled version from `dist/`.

### Code Quality
```bash
npm run lint        # Run ESLint
npm run format      # Format code with Prettier
npm run type-check  # TypeScript type-checking without build
```

## 📁 Project Structure

```
.
├── src/
│   ├── index.ts          # Entry Point
│   └── utils/
│       └── greet.ts      # Example Module
├── dist/                 # Build Output (after npm run build)
├── package.json
├── tsconfig.json
└── README.md
```

## ⚙️ Important Configurations

### ES Modules
This project uses ES Modules (`type: "module"` in package.json). Important:
- Imports must have `.js` extensions, even for `.ts` files
- Example: `import { greet } from './utils/greet.js'`

### TypeScript
- Target: ES2022
- Strict mode enabled
- Module resolution: bundler (modern)

## 🔧 Customization

### Add dependencies
```bash
npm install <package-name>
```

### Add dev dependencies
```bash
npm install -D <package-name>
```

## 📝 License

MIT