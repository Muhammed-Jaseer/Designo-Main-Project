# DESIGNO - Collaborative Design & Prototyping Tool

> **Welcome to DESIGNO!**
> 
> 🎨 **Quick Start Banner — How to Use the Tools**
> 
> - **Select (V)**: Click or drag around objects to highlight them. Hold Ctrl/Cmd to add/remove from the selection, then drag to move or use the resize handles.
> - **Rectangle (R)** / **Circle (C)** / **Line (L)**: Click and drag anywhere on the canvas to create shapes. Release to finish.
> - **Text (T)**: Click a point on the canvas, type your text in the popup dialog, and press **Ctrl+Enter** or click *Add*.
> - **Pen**: Drag across the canvas to create a freeform shape (behaves like a rectangle for now).
> - **Hand (H)**: Click and drag the canvas background to pan around.
> - **Zoom**: Use the toolbar 100% button or scroll while holding **Ctrl/Cmd**; keyboard shortcuts **Ctrl/Cmd + +/-/0** also work.
> - **Eyedropper**: Click to sample the primary color, right-click to sample secondary. Use on any part of the canvas.
> - **Resizing**: Select any shape and drag one of the blue handles on its corners or edges. You can also change width/height numerically in the Properties panel.
> 
> _All tools are accessible from the top toolbar or via the corresponding keyboard shortcut. The sidebar and properties panel update dynamically based on your selection._
> 
> Refer to the full **User Guide** below for detailed instructions on layers, properties, collaboration, plugins, and shortcuts.

A modern, dark-themed web application for collaborative design and prototyping, inspired by Figma but with its own unique approach to design tools.

## Features

### 🎨 Design Canvas
- **Intuitive Canvas Editor**: Draw and design with ease using a responsive canvas
- **Shape Tools**: Rectangle, Circle, Line, and Text tools
- **Selection Tools**: Select individual shapes or multiple shapes with selection box
- **Pan & Zoom**: Navigate your design with smooth panning and zoom controls
- **Grid System**: Built-in grid system for precise alignment

### 🎯 Drawing Tools
- **Select Tool**: Select and manipulate shapes on the canvas
- **Rectangle Tool**: Draw rectangular shapes
- **Circle Tool**: Create circular shapes
- **Line Tool**: Draw lines and paths
- **Text Tool**: Add text elements to your designs
- **Pen Tool**: Freehand drawing capabilities
- **Hand Tool**: Pan across the canvas
- **Zoom Tool**: Quickly zoom in and out

### 🎨 Design Properties
- **Position & Size**: Adjust X, Y, width, and height
- **Colors**: Fill and stroke color pickers with hex input
- **Opacity**: Control shape transparency
- **Rotation**: Rotate shapes 360 degrees
- **Stroke Control**: Customize stroke width and color
- **Lock & Hide**: Lock shapes or hide them from view

### 📑 Layers Panel
- **Layer Management**: View all shapes as a layer list
- **Layer Selection**: Click to select layers
- **Layer Properties**: Lock, hide, and manage layer properties
- **Layer Organization**: Automatic z-index management

### 👥 Collaboration Features
- **Real-time Collaboration**: Work with team members simultaneously
- **User Presence**: See who's online and currently collaborating
- **User Colors**: Each collaborator has a unique color
- **Comments**: Leave feedback and discuss design decisions
- **Invite System**: Easily invite team members via email
- **Collaborator Status**: Track last seen and online status

### 🔧 Editor Features
- **Undo/Redo**: Full undo and redo history support
- **Keyboard Shortcuts**: Quick access to tools and actions
- **Responsive UI**: Beautiful dark theme with electric blue accents
- **Project Management**: Create and manage design projects
- **Pages**: Organize designs across multiple pages

## Technology Stack

### Frontend
- **React 18**: Modern UI framework
- **TypeScript**: Type-safe code
- **Vite**: Fast build tool and dev server
- **Tailwind CSS**: Utility-first CSS framework
- **Zustand**: Lightweight state management
- **Konva.js**: Canvas rendering library (optional)

### Development Tools
- **ESLint**: Code quality linting
- **PostCSS**: CSS processing
- **Autoprefixer**: CSS vendor prefixes

## Project Structure

```
src/
├── components/          # React components
│   ├── canvas/         # Canvas and shape rendering
│   ├── toolbar/        # Top toolbar
│   ├── sidebar/        # Layers panel
│   ├── properties/     # Properties panel
│   └── collaboration/  # Collaboration features
├── context/            # Zustand stores
│   ├── editorStore.ts  # Editor state management
│   └── collaborationStore.ts  # Collaboration state
├── hooks/              # Custom React hooks
├── types/              # TypeScript type definitions
├── utils/              # Utility functions
├── styles/             # CSS and styling
├── App.tsx             # Main app component
└── main.tsx            # Application entry point
```

## Getting Started

### Prerequisites
- Node.js 16+ and npm/yarn
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start development server**
   ```bash
   npm run dev
   ```

3. **Open in browser**
   Navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

This creates an optimized build in the `dist/` directory.

## Usage Guide

## Hosting the Application

The project produces a static build that can be deployed anywhere that serves HTML/CSS/JS. Here are a few common approaches:

1. **Netlify**
   - Run `npm run build`.
   - Drag the `dist` folder to the Netlify dashboard or connect the Git repo and set the build command to `npm run build` and publish directory to `dist`.

2. **Vercel**
   - Install the [Vercel CLI](https://vercel.com/docs/cli) (`npm i -g vercel`).
   - Run `vercel` in the project root and follow the prompts (build command `npm run build`, output `dist`).

3. **GitHub Pages**
   - Install `gh-pages` as a dev dependency: `npm install --save-dev gh-pages`.
   - Add a script to `package.json`:
     ```json
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
     ```
   - Run `npm run deploy` to publish to the `gh-pages` branch.

4. **Any Static Host**
   - Build with `npm run build` and upload the contents of `dist/` to the server of your choice (S3, Azure Static Web Apps, Firebase Hosting, etc.).

> After deploying, verify the site on mobile and tablet devices to ensure the responsive layout works properly.


## Usage Guide

### Creating Shapes

1. **Select a Tool**: Click the desired tool from the toolbar (Rectangle, Circle, Line, or Text)
2. **Draw on Canvas**: Click and drag on the canvas to create the shape
3. **Shape Created**: Your shape appears with the default electric blue fill

### Selecting Shapes

1. **Click Tool**: Use the Select tool (arrow icon)
2. **Single Selection**: Click on a shape to select it
3. **Multiple Selection**: Ctrl/Cmd + Click to select multiple shapes
4. **Selection Box**: Click and drag to create a selection box around multiple shapes

### Editing Properties

1. **Select a Shape**: Click on it or in the Layers panel
2. **Properties Panel**: Modify properties in the right panel:
   - Name, Position (X, Y), Size (W, H)
   - Fill and Stroke colors
   - Opacity and Rotation
   - Lock and Hide toggles

### Collaboration

1. **Invite Collaborators**: Click the "+" button in the Collaboration panel
2. **Enter Email**: Type collaborator's email and press Enter
3. **Share Link**: Send the design link to collaborators
4. **Real-time Updates**: See changes as collaborators work

### Layers Management

1. **View Layers**: Check the Layers panel on the left
2. **Select Layer**: Click a layer to select it
3. **Lock/Hide**: Use icons to lock or hide layers
4. **Reorder**: Drag layers to change z-index (coming soon)

## Recommended Figma Plugins

While DESIGNO aims to replicate many of Figma’s core editing features, professional teams often rely on a handful of community plugins to supercharge their workflow. If you use Figma alongside DESIGNO or are migrating files between the two, the following plugins are worth installing:

1. **Motion & Animation**
   - **LottieFiles** – add lightweight vector animations (Lotties) to your UI.
   - **Jitter** – create complex motion graphics and export as video, GIF, or Lottie.
   - **Figmotion** – a keyframe‑based animation tool that mimics After Effects inside Figma.

2. **Assets & Content Filling**
   - **Unsplash** – search and drop high‑resolution photos directly into frames.
   - **Iconify** – browse Google Material, FontAwesome, Phosphor and more from one search bar.
   - **Content Reel** – populate mockups with realistic names, avatars, addresses, etc.
   - **Blush** – customize and insert illustrations from professional artists.

3. **Utility & Workflow Efficiency**
   - **Autoflow** – automatically draw connecting arrows between selected frames.
   - **Rename It** – batch rename layers and frames using smart patterns.
   - **Stark** – accessibility checks, color‑blind simulations, contrast analysis.
   - **Clean Document** – delete hidden layers, unsmash groups, and tidy up files.

4. **Advanced Visual Effects**
   - **Remove BG** – one‑click background removal for photos.
   - **Mesh Gradient** – create fluid, multi‑coloured gradients not possible with the default tool.
   - **Beautiful Shadows** – generate softer, more realistic shadows by stacking layers.

5. **Developer & Production Tools**
   - **Locofy / Anima** – export designs as clean, responsive React/HTML/CSS code.
   - **Google Sheets Sync** – bind your design to a spreadsheet and update live.
   - **Tokens Studio** – manage design tokens for system‑wide style consistency with GitHub sync.


## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `V` | Select Tool |
| `R` | Rectangle Tool |
| `C` | Circle Tool |
| `T` | Text Tool |
| `H` | Hand Tool |
| `Ctrl/Cmd + Z` | Undo |
| `Ctrl/Cmd + Shift + Z` | Redo |
| `Ctrl/Cmd + D` | Duplicate |
| `Delete` | Delete Selected |
| `Ctrl/Cmd + A` | Select All |
| `Escape` | Deselect |

## Design System

### Color Palette

- **Black**: `#0a0a0a` (Primary)
- **Dark**: `#1a1a1a` (Background)
- **Darker**: `#0f0f0f` (Canvas)
- **Electric Blue**: `#00d9ff` (Accent)
- **Blue Dark**: `#0099cc` (Secondary)
- **Gray**: `#2a2a2a` (Borders)

### Typography

- **Font Family**: System fonts (San Francisco, Segoe UI, Roboto)
- **Primary Font Size**: 14px
- **Heading Font Size**: 16px
- **Code Font Size**: 12px

## State Management

### Editor Store (Zustand)
Manages:
- Current tool selection
- Page and shape data
- Selection state
- Canvas zoom and pan
- Drawing state
- Undo/Redo history

### Collaboration Store (Zustand)
Manages:
- Current user
- Collaborators list
- Comments
- Collaboration status

## API Hooks

### useCanvasState()
Access canvas zoom, pan, and viewport size

### useSelection()
Manage shape selection state

### useShapes()
Add, update, delete shapes

### useCollaboration()
Manage collaborators and collaboration status

### useComments()
Create, update, delete comments

## Performance Optimizations

- **Lazy Rendering**: Shapes only render when visible
- **Debounced Updates**: Property changes are debounced
- **Efficient State**: Zustand for minimal re-renders
- **Canvas API**: Direct canvas rendering for performance

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+

## Roadmap

- [ ] Component Library
- [ ] Design System Panel
- [ ] Version History
- [ ] Comments & Annotations
- [ ] Export (PNG, SVG, PDF)
- [ ] Plugins System
- [ ] Mobile App
- [ ] Advanced Layouts
- [ ] Animation Tools
- [ ] Prototyping Features

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - see LICENSE file for details

## Support

For support, please open an issue on GitHub or contact the team.

---

**Made with ⚡ by the DESIGNO team**
