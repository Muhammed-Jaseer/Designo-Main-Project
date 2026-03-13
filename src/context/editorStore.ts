import { create } from 'zustand';
import type { EditorState, Page, Shape, ToolType, Position } from '../types/index';
import { bringToFront, sendToBack, bringForward, sendBackward } from '../utils/designTools';

interface EditorStore extends EditorState {
  setCurrentTool: (tool: ToolType) => void;
  setCurrentPage: (page: Page) => void;
  setPrimaryColor: (hex: string) => void;
  setSecondaryColor: (hex: string) => void;
  addShape: (shape: Shape) => void;
  updateShape: (id: string, updates: Partial<Shape>) => void;
  deleteShape: (id: string) => void;
  selectShape: (id: string, multiSelect?: boolean) => void;
  clearSelection: () => void;
  selectAllShapes: () => void;
  deleteSelectedShapes: () => void;
  setZoom: (zoom: number) => void;
  zoomIn: () => void;
  zoomOut: () => void;
  resetZoom: () => void;
  fitToScreen: () => void;
  setPanOffset: (offset: Position) => void;
  setViewportSize: (size: { width: number; height: number }) => void;
  setIsDrawing: (isDrawing: boolean) => void;
  setIsDragging: (isDragging: boolean) => void;
  undo: () => void;
  redo: () => void;
  bringToFrontSelected: () => void;
  sendToBackSelected: () => void;
  bringForwardSelected: () => void;
  sendBackwardSelected: () => void;
  importImage: (imageData: string, fileName: string) => void;
}

const initialState: EditorState = {
  currentTool: 'select',
  currentPage: null,
  selections: {
    selectedShapeIds: [],
    isMultiSelect: false,
  },
  canvas: {
    zoom: 1,
    panOffset: { x: 0, y: 0 },
    viewportSize: { width: 1920, height: 1080 },
  },
  isDrawing: false,
  isDragging: false,
  history: [],
  historyIndex: 0,
  primaryColor: '#00d9ff',
  secondaryColor: '#ffffff',
};

export const useEditorStore = create<EditorStore>((set) => ({
  ...initialState,

  setCurrentTool: (tool) => set({ currentTool: tool }),

  setPrimaryColor: (hex) => set({ primaryColor: hex }),
  setSecondaryColor: (hex) => set({ secondaryColor: hex }),

  setCurrentPage: (page) =>
    set({
      currentPage: page,
      history: [page],
      historyIndex: 0,
    }),

  addShape: (shape) =>
    set((state) => {
      if (!state.currentPage) return state;
      const newPage = {
        ...state.currentPage,
        shapes: [...state.currentPage.shapes, shape],
      };
      const newHistory = state.history.slice(0, state.historyIndex + 1);
      newHistory.push(newPage);
      const slicedHistory = newHistory.slice(-50);
      return {
        currentPage: newPage,
        history: slicedHistory,
        historyIndex: slicedHistory.length - 1,
      };
    }),

  updateShape: (id, updates) =>
    set((state) => {
      if (!state.currentPage) return state;
      const newPage = {
        ...state.currentPage,
        shapes: state.currentPage.shapes.map((shape) =>
          shape.id === id ? { ...shape, ...updates } : shape
        ),
      };
      const newHistory = state.history.slice(0, state.historyIndex + 1);
      newHistory.push(newPage);
      const slicedHistory = newHistory.slice(-50);
      return {
        currentPage: newPage,
        history: slicedHistory,
        historyIndex: slicedHistory.length - 1,
      };
    }),

  deleteShape: (id) =>
    set((state) => {
      if (!state.currentPage) return state;
      const newPage = {
        ...state.currentPage,
        shapes: state.currentPage.shapes.filter((shape) => shape.id !== id),
      };
      const newHistory = state.history.slice(0, state.historyIndex + 1);
      newHistory.push(newPage);
      const slicedHistory = newHistory.slice(-50);
      return {
        currentPage: newPage,
        history: slicedHistory,
        historyIndex: slicedHistory.length - 1,
        selections: { selectedShapeIds: [], isMultiSelect: false },
      };
    }),

  selectShape: (id, multiSelect = false) =>
    set((state) => {
      const selectedShapeIds = multiSelect
        ? state.selections.selectedShapeIds.includes(id)
          ? state.selections.selectedShapeIds.filter((sid) => sid !== id)
          : [...state.selections.selectedShapeIds, id]
        : [id];

      return {
        selections: {
          selectedShapeIds,
          isMultiSelect: multiSelect,
        },
      };
    }),

  clearSelection: () =>
    set({
      selections: {
        selectedShapeIds: [],
        isMultiSelect: false,
      },
    }),

  selectAllShapes: () =>
    set((state) => {
      if (!state.currentPage) return state;
      return {
        selections: {
          selectedShapeIds: state.currentPage.shapes.map((s) => s.id),
          isMultiSelect: true,
        },
      };
    }),

  deleteSelectedShapes: () =>
    set((state) => {
      if (!state.currentPage || state.selections.selectedShapeIds.length === 0) return state;
      const newPage = {
        ...state.currentPage,
        shapes: state.currentPage.shapes.filter(
          (shape) => !state.selections.selectedShapeIds.includes(shape.id)
        ),
      };
      const newHistory = state.history.slice(0, state.historyIndex + 1);
      newHistory.push(newPage);
      return {
        currentPage: newPage,
        history: newHistory.slice(-50),
        historyIndex: newHistory.length - 1,
        selections: {
          selectedShapeIds: [],
          isMultiSelect: false,
        },
      };
    }),

  setZoom: (zoom) =>
    set((state) => ({
      canvas: { ...state.canvas, zoom: Math.max(0.1, Math.min(zoom, 400)) },
    })),

  zoomIn: () =>
    set((state) => {
      const newZoom = Math.min(state.canvas.zoom * 1.2, 400);
      return {
        canvas: { ...state.canvas, zoom: newZoom },
      };
    }),

  zoomOut: () =>
    set((state) => {
      const newZoom = Math.max(state.canvas.zoom / 1.2, 0.1);
      return {
        canvas: { ...state.canvas, zoom: newZoom },
      };
    }),

  resetZoom: () =>
    set((state) => ({
      canvas: { ...state.canvas, zoom: 1, panOffset: { x: 0, y: 0 } },
    })),

  fitToScreen: () =>
    set((state) => {
      if (!state.currentPage) return state;
      const ratio = 0.85;
      const zoom = Math.min(
        (state.canvas.viewportSize.width / state.currentPage.width) * ratio,
        (state.canvas.viewportSize.height / state.currentPage.height) * ratio
      );
      return {
        canvas: {
          ...state.canvas,
          zoom: Math.max(0.1, Math.min(zoom, 400)),
          panOffset: { x: 0, y: 0 },
        },
      };
    }),

  setPanOffset: (offset) =>
    set((state) => ({
      canvas: { ...state.canvas, panOffset: offset },
    })),

  setViewportSize: (size) =>
    set((state) => ({
      canvas: { ...state.canvas, viewportSize: size },
    })),

  setIsDrawing: (isDrawing) => set({ isDrawing }),

  setIsDragging: (isDragging) => set({ isDragging }),

  undo: () =>
    set((state) => {
      if (state.historyIndex > 0) {
        const newIndex = state.historyIndex - 1;
        return {
          historyIndex: newIndex,
          currentPage: state.history[newIndex],
          selections: { selectedShapeIds: [], isMultiSelect: false },
        };
      }
      return state;
    }),

  redo: () =>
    set((state) => {
      if (state.historyIndex < state.history.length - 1) {
        const newIndex = state.historyIndex + 1;
        return {
          historyIndex: newIndex,
          currentPage: state.history[newIndex],
          selections: { selectedShapeIds: [], isMultiSelect: false },
        };
      }
      return state;
    }),

  bringToFrontSelected: () =>
    set((state) => {
      if (!state.currentPage || state.selections.selectedShapeIds.length === 0) return state;
      const shape = state.currentPage.shapes.find(s => s.id === state.selections.selectedShapeIds[0]);
      if (!shape) return state;
      const newZIndex = bringToFront(shape, state.currentPage.shapes);
      return {
        currentPage: {
          ...state.currentPage,
          shapes: state.currentPage.shapes.map(s => s.id === shape.id ? { ...s, zIndex: newZIndex } : s),
        },
      };
    }),

  sendToBackSelected: () =>
    set((state) => {
      if (!state.currentPage || state.selections.selectedShapeIds.length === 0) return state;
      const shape = state.currentPage.shapes.find(s => s.id === state.selections.selectedShapeIds[0]);
      if (!shape) return state;
      const newZIndex = sendToBack(shape, state.currentPage.shapes);
      return {
        currentPage: {
          ...state.currentPage,
          shapes: state.currentPage.shapes.map(s => s.id === shape.id ? { ...s, zIndex: newZIndex } : s),
        },
      };
    }),

  bringForwardSelected: () =>
    set((state) => {
      if (!state.currentPage || state.selections.selectedShapeIds.length === 0) return state;
      const shape = state.currentPage.shapes.find(s => s.id === state.selections.selectedShapeIds[0]);
      if (!shape) return state;
      const newZIndex = bringForward(shape, state.currentPage.shapes);
      return {
        currentPage: {
          ...state.currentPage,
          shapes: state.currentPage.shapes.map(s => s.id === shape.id ? { ...s, zIndex: newZIndex } : s),
        },
      };
    }),

  sendBackwardSelected: () =>
    set((state) => {
      if (!state.currentPage || state.selections.selectedShapeIds.length === 0) return state;
      const shape = state.currentPage.shapes.find(s => s.id === state.selections.selectedShapeIds[0]);
      if (!shape) return state;
      const newZIndex = sendBackward(shape, state.currentPage.shapes);
      return {
        currentPage: {
          ...state.currentPage,
          shapes: state.currentPage.shapes.map(s => s.id === shape.id ? { ...s, zIndex: newZIndex } : s),
        },
      };
    }),

  importImage: (imageData: string, fileName: string) =>
    set((state) => {
      if (!state.currentPage) return state;
      const newShape: Shape = {
        id: `img_${Date.now()}`,
        type: 'image',
        position: { x: 100, y: 100 },
        size: { width: 300, height: 300 },
        rotation: 0,
        fill: '#ffffff',
        stroke: '#cccccc',
        strokeWidth: 1,
        opacity: 1,
        locked: false,
        hidden: false,
        zIndex: (state.currentPage.shapes.length || 0) + 1,
        name: `Image - ${fileName}`,
        imageData: imageData,
        blendMode: 'normal',
        shadows: [],
      };
      const newPage = {
        ...state.currentPage,
        shapes: [...state.currentPage.shapes, newShape],
      };
      const newHistory = state.history.slice(0, state.historyIndex + 1);
      newHistory.push(newPage);
      const slicedHistory = newHistory.slice(-50);
      return {
        currentPage: newPage,
        history: slicedHistory,
        historyIndex: slicedHistory.length - 1,
        selections: {
          selectedShapeIds: [newShape.id],
          isMultiSelect: false,
        },
      };
    }),
  }));
