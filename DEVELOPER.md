# DESIGNO - Developer Quick Reference

## State Management with Zustand

### Editor Store
```typescript
import { useEditorStore } from '@context/editorStore';

// Access state
const { currentTool, currentPage, selections } = useEditorStore();

// Dispatch actions
const { setCurrentTool, addShape, selectShape } = useEditorStore();
```

### Collaboration Store
```typescript
import { useCollaborationStore } from '@context/collaborationStore';

// Access state
const { currentUser, collaborators, comments } = useCollaborationStore();

// Dispatch actions
const { addCollaborator, addComment, updateComment } = useCollaborationStore();
```

## Custom Hooks

### useCanvasState()
```typescript
import { useCanvasState } from '@hooks/useEditor';

const { canvas, setZoom, setPanOffset, setViewportSize } = useCanvasState();
```

### useSelection()
```typescript
import { useSelection } from '@hooks/useEditor';

const { selections, selectShape, clearSelection } = useSelection();
```

### useShapes()
```typescript
import { useShapes } from '@hooks/useEditor';

const { shapes, addShape, updateShape, deleteShape } = useShapes();
```

### useCollaboration()
```typescript
import { useCollaboration } from '@hooks/useEditor';

const { currentUser, collaborators, isCollaborating } = useCollaboration();
```

## Utility Functions

### Canvas Utilities
```typescript
import { 
  generateId,
  calculateDistance,
  isPointInShape,
  getShapeBounds,
  getShapesInBounds,
  hexToRgb,
  rgbToHex,
  downloadJSON
} from '@utils/canvas';
```

## Adding a New Tool

1. **Add to ToolType** in `src/types/index.ts`
2. **Add to tools array** in `src/components/toolbar/Toolbar.tsx`
3. **Handle tool logic** in `src/components/canvas/Canvas.tsx`
4. **Create shape handler** if needed

Example:
```typescript
// In Canvas.tsx
if (currentTool === 'newTool') {
  const newShape: Shape = {
    id: generateId(),
    type: 'rectangle', // or your type
    // ... other properties
  };
  addShape(newShape);
}
```

## Adding a New Property

1. **Extend Shape interface** in `src/types/index.ts`
2. **Add input field** in `src/components/properties/PropertiesPanel.tsx`
3. **Handle change** with `handlePropertyChange`

Example:
```typescript
interface Shape {
  // ... existing properties
  newProperty: string;
}
```

## Creating a New Component

1. **Create component file** in appropriate `src/components/` subdirectory
2. **Use TypeScript** for type safety
3. **Import hooks** as needed
4. **Export as default**

Example:
```typescript
import React from 'react';
import { useEditorStore } from '@context/editorStore';

const MyComponent: React.FC = () => {
  const state = useEditorStore((state) => ({
    // Access state
  }));

  return (
    <div>
      {/* Component JSX */}
    </div>
  );
};

export default MyComponent;
```

## Shape Properties Structure

```typescript
interface Shape {
  id: string;                          // Unique identifier
  type: ShapeType;                     // 'rectangle' | 'circle' | etc
  position: { x: number; y: number };  // Top-left corner
  size: { width: number; height: number };
  rotation: number;                    // Degrees 0-360
  fill: string;                        // Hex color
  stroke: string;                      // Hex color
  strokeWidth: number;                 // Border width
  opacity: number;                     // 0-1
  locked: boolean;                     // Can't be edited
  hidden: boolean;                     // Not visible
  zIndex: number;                      // Stacking order
  name: string;                        // Display name
  properties?: Record<string, any>;    // Custom properties
}
```

## Page Structure

```typescript
interface Page {
  id: string;
  name: string;
  shapes: Shape[];
  backgroundColor: string;
  width: number;
  height: number;
}
```

## User Structure

```typescript
interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  color: string;                       // Unique color
  isOnline: boolean;
  lastSeen: Date;
}
```

## Styling Guidelines

### Using Tailwind Classes
```typescript
className="w-full h-16 bg-designo-dark border-b border-designo-gray flex items-center px-4"
```

### Custom Colors
- `bg-designo-black` - Primary black
- `bg-designo-dark` - Dark background
- `bg-designo-darker` - Canvas background
- `bg-designo-blue` - Electric blue accent
- `bg-designo-gray` - Border and secondary

### Interactive States
```typescript
className={`${
  isActive 
                        ? 'bg-designo-blue text-black' 
                        : 'bg-transparent text-gray-400 hover:text-designo-blue'
}`}
```

## Common Patterns

### Conditional Styling
```typescript
className={conditions ? 'active-class' : 'inactive-class'}
```

### Event Handling
```typescript
onClick={(e) => {
  e.stopPropagation();
  // Handle action
}}
```

### State Updates
```typescript
// Single property
updateShape(id, { fill: '#00d9ff' });

// Nested property
updateShape(id, { 
  position: { ...shape.position, x: 100 } 
});
```

## Testing

Run linter:
```bash
npm run lint
```

## Performance Tips

1. **Use useCallback** for handlers passed as props
2. **Memoize components** that receive many props
3. **Debounce** frequent updates
4. **Use Zustand selectors** to minimize re-renders

Example:
```typescript
// Bad - causes re-render on any store change
const store = useEditorStore();

// Good - only re-render if these change
const { shapes, selections } = useEditorStore((state) => ({
  shapes: state.shapes,
  selections: state.selections,
}));
```

## Debugging

### Check State
```typescript
const state = useEditorStore();
console.log(state);
```

### Check Events
```typescript
const handleClick = (e: React.MouseEvent) => {
  console.log('Click event:', e);
};
```

### Browser DevTools
- React DevTools: Check component state and props
- Redux DevTools: Monitor Zustand state (with middleware)

## Resources

- [React Docs](https://react.dev)
- [TypeScript Docs](https://www.typescriptlang.org)
- [Vite Docs](https://vitejs.dev)
- [Tailwind CSS Docs](https://tailwindcss.com)
- [Zustand Docs](https://github.com/pmndrs/zustand)

---

Happy coding! 🚀
