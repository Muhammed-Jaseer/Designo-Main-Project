#!/bin/bash

# DESIGNO Project Setup Guide

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### 3. Build for Production
```bash
npm run build
```

## 📁 Project Structure

```
DESIGNO/
├── src/
│   ├── components/
│   │   ├── canvas/          # Canvas editor, shape renderer, selection
│   │   ├── toolbar/         # Top toolbar with tools and actions
│   │   ├── sidebar/         # Layers panel and assets
│   │   ├── properties/      # Shape properties editor
│   │   └── collaboration/   # Collaboration panel
│   ├── context/
│   │   ├── editorStore.ts   # Zustand store for editor state
│   │   └── collaborationStore.ts  # Zustand store for collaboration
│   ├── hooks/
│   │   └── useEditor.ts     # Custom hooks for state access
│   ├── types/
│   │   └── index.ts         # TypeScript type definitions
│   ├── utils/
│   │   └── canvas.ts        # Canvas utilities and helpers
│   ├── styles/
│   │   └── index.css        # Global styles
│   ├── App.tsx              # Main application component
│   └── main.tsx             # Application entry point
├── index.html               # HTML entry point
├── package.json             # Dependencies and scripts
├── vite.config.ts           # Vite configuration
├── tailwind.config.js       # Tailwind CSS configuration
├── tsconfig.json            # TypeScript configuration
└── README.md                # Project documentation
```

## 🎯 Key Features

### Drawing Tools
- ✅ Rectangle Tool - Create rectangular shapes
- ✅ Circle Tool - Create circular shapes
- ✅ Line Tool - Draw lines
- ✅ Text Tool - Add text elements
- ✅ Pen Tool - Freehand drawing
- ✅ Select Tool - Select and manipulate shapes
- ✅ Hand Tool - Pan canvas
- ✅ Zoom Tool - Zoom controls

### Editor Features
- ✅ Multi-select with Ctrl/Cmd + Click
- ✅ Selection box for batch selection
- ✅ Shape properties editor
- ✅ Undo/Redo functionality
- ✅ Layers panel with layer management
- ✅ Position and size controls
- ✅ Color picker for fill and stroke
- ✅ Opacity and rotation controls

### Collaboration
- ✅ Real-time collaborator presence
- ✅ User list with online status
- ✅ Collaborator invitation system
- ✅ Comments support (ready for implementation)
- ✅ User color assignment

### UI/UX
- ✅ Dark theme (black and electric blue)
- ✅ Responsive layout
- ✅ Intuitive toolbar
- ✅ Organized panels
- ✅ Modern design aesthetic

## 🛠️ Technology Stack

### Core
- React 18 - UI framework
- TypeScript - Type safety
- Vite - Build tool
- Tailwind CSS - Styling

### State Management
- Zustand - Lightweight state management

### Development
- ESLint - Code quality
- PostCSS - CSS processing

## 📦 Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview production build |

## 🎨 Color Palette

- **Primary Black**: `#0a0a0a`
- **Dark**: `#1a1a1a`
- **Darker**: `#0f0f0f`
- **Electric Blue**: `#00d9ff`
- **Blue Dark**: `#0099cc`
- **Gray**: `#2a2a2a`

## 🔑 Keyboard Shortcuts

- `V` - Select Tool
- `R` - Rectangle Tool
- `C` - Circle Tool
- `T` - Text Tool
- `H` - Hand Tool
- `Ctrl/Cmd + Z` - Undo
- `Ctrl/Cmd + Shift + Z` - Redo

## 🚦 Getting Help

1. Check the [README.md](./README.md) for detailed documentation
2. Review component code in `src/components/`
3. Check TypeScript types in `src/types/index.ts`
4. Review Zustand stores in `src/context/`

## 📝 Next Steps

1. **Install dependencies**: `npm install`
2. **Start dev server**: `npm run dev`
3. **Explore the app**: Click tools and create shapes
4. **Customize theme**: Edit `tailwind.config.js`
5. **Add features**: Extend components and stores

## 🎉 You're All Set!

DESIGNO is ready for development. Start building amazing design tools!

---

**Made with ⚡ by the DESIGNO team**
