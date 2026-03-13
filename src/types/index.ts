export type ShapeType = 'rectangle' | 'circle' | 'line' | 'text' | 'image' | 'group' | 'artboard' | 'star' | 'polygon';
export type ToolType = 'select' | 'rectangle' | 'circle' | 'line' | 'text' | 'pen' | 'hand' | 'zoom' | 'eyedropper' | 'artboard' | 'star' | 'polygon';
export type AlignType = 'left' | 'center-x' | 'right' | 'top' | 'center-y' | 'bottom';
export type DistributeType = 'horizontal' | 'vertical';
export type BlendMode = 'normal' | 'multiply' | 'screen' | 'overlay' | 'darken' | 'lighten';

export interface Position {
  x: number;
  y: number;
}

export interface Size {
  width: number;
  height: number;
}

export interface Color {
  r: number;
  g: number;
  b: number;
  a: number;
}

export interface TextStyle {
  fontSize: number;
  fontFamily: string;
  fontWeight: 'normal' | 'bold' | '300' | '400' | '500' | '600' | '700' | '800' | '900';
  fontStyle: 'normal' | 'italic';
  textDecoration: 'none' | 'underline' | 'line-through';
  textAlign: 'left' | 'center' | 'right' | 'justify';
  lineHeight: number;
  letterSpacing: number;
}

export interface Shadow {
  id: string;
  offsetX: number;
  offsetY: number;
  blurRadius: number;
  color: string;
  opacity: number;
}

export interface Blur {
  type: 'gaussian' | 'motion' | 'background-blur';
  radius: number;
}

export interface Shape {
  id: string;
  type: ShapeType;
  position: Position;
  size: Size;
  rotation: number;
  fill: string;
  stroke: string;
  strokeWidth: number;
  opacity: number;
  locked: boolean;
  hidden: boolean;
  zIndex: number;
  name: string;
  parentId?: string;  // For grouped elements
  groupedShapeIds?: string[];  // If this is a group
  blendMode: BlendMode;
  shadows: Shadow[];
  blur?: Blur;
  properties?: Record<string, unknown>;
  imageData?: string;  // Base64 image data for image shapes
  textContent?: string;  // Text content for text shapes
  textStyle?: TextStyle;  // Advanced text styling
  cornerRadius?: number;  // Border radius for shapes
  strokeDashArray?: number[];  // Dashed stroke pattern
  fontSize?: number;  // Font size for text shapes
  fontFamily?: string;  // Font family for text shapes
  fontWeight?: 'normal' | 'bold' | '300' | '400' | '500' | '600' | '700' | '800' | '900';  // Font weight for text shapes
}

export interface Page {
  id: string;
  name: string;
  shapes: Shape[];
  backgroundColor: string;
  width: number;
  height: number;
  gridSize?: number;
  snapToGrid?: boolean;
  showGrid?: boolean;
}

export interface Project {
  id: string;
  name: string;
  pages: Page[];
  currentPageId: string;
  createdAt: Date;
  updatedAt: Date;
  owner: User;
  collaborators: User[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  color: string;
  isOnline: boolean;
  lastSeen: Date;
}

export interface Comment {
  id: string;
  author: User;
  content: string;
  shapeId?: string;
  position?: Position;
  createdAt: Date;
  updatedAt: Date;
  resolved: boolean;
}

export interface SelectionState {
  selectedShapeIds: string[];
  isMultiSelect: boolean;
  selectionBox?: {
    start: Position;
    end: Position;
  };
}

export interface CanvasState {
  zoom: number;
  panOffset: Position;
  viewportSize: Size;
}

export interface EditorState {
  currentTool: ToolType;
  currentPage: Page | null;
  selections: SelectionState;
  canvas: CanvasState;
  isDrawing: boolean;
  isDragging: boolean;
  history: Page[];
  historyIndex: number;
  primaryColor?: string;
  secondaryColor?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}
