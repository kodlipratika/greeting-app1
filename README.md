# Greeting Web Application

A modern greeting web app with dynamic animations (confetti, party popper, glowing burst).

## Features

- **Label**: "Enter Your Name"
- **Input**: Text field with placeholder "Type your name here"
- **Button**: "Greet" triggers the greeting
- **Output**: Displays "Hello [name]" below the button (or "Hello Guest" if empty)
- **Animations**: 3 types—confetti, party popper, glowing burst—one random per click
- **No overlap**: Previous animation is cleared before the next runs
- **UI**: Centered, responsive layout with dark theme

## Commands

### Install dependencies

```bash
npm install
```

### Run development server

```bash
npm run dev
```

Then open **http://localhost:5173** in your browser.

### Build for production

```bash
npm run build
```

Output is in the `dist/` folder.

### Preview production build

```bash
npm run preview
```

Opens the built app at **http://localhost:4173**.

### Run tests

```bash
npm test
```

### Run tests in watch mode

```bash
npm run test:watch
```

## Project structure

```
greet/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.js       # App logic and animations
│   ├── main.test.js  # Test suite
│   └── style.css     # Styles
└── dist/             # Build output (after npm run build)
```
