import React, { useEffect, useRef, useState } from 'react';
import { useEditorStore } from '../../context/editorStore';
import type { Shape, Position, ShapeType, ToolType } from '../../types/index';
import { isPointInShape, getShapesInBounds, generateId } from '../../utils/canvas';
import { rgbToHex } from '../../utils/designTools';
import ShapeRenderer from './ShapeRenderer';
import SelectionBox from './SelectionBox';

interface CanvasProps {
  width: number;
  height: number;
}

const Canvas: React.FC<CanvasProps> = ({ width, height }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [showTextDialog, setShowTextDialog] = useState(false);
  const [textInput, setTextInput] = useState('');
  const [textPosition, setTextPosition] = useState<Position>({ x: 0, y: 0 });
  
  const {
    currentPage,
    currentTool,
    selections,
    canvas,
    isDrawing,
    addShape,
    selectShape,
    clearSelection,
    setZoom,
    setPanOffset,
    setIsDrawing,
    setPrimaryColor,
    setSecondaryColor,
    primaryColor,
    updateShape,
  } = useEditorStore((state) => ({
    currentPage: state.currentPage,
    currentTool: state.currentTool,
    selections: state.selections,
    canvas: state.canvas,
    isDrawing: state.isDrawing,
    addShape: state.addShape,
    selectShape: state.selectShape,
    clearSelection: state.clearSelection,
    setZoom: state.setZoom,
    setPanOffset: state.setPanOffset,
    setIsDrawing: state.setIsDrawing,
    setPrimaryColor: state.setPrimaryColor,
    setSecondaryColor: state.setSecondaryColor,
    primaryColor: state.primaryColor,
    updateShape: state.updateShape,
  }));

  const drawingStartRef = useRef<Position | null>(null);
  const selectionBoxRef = useRef<{ start: Position; end: Position } | null>(null);
  const lastPanRef = useRef<Position>({ x: 0, y: 0 });

  // drag helpers for move/resize
  const dragStartRef = useRef<Position | null>(null);
  const initialPositionsRef = useRef<Record<string, Position> | null>(null);

  useEffect(() => {
    const canvasEl = canvasRef.current;
    if (!canvasEl) return;

    const ctx = canvasEl.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.fillStyle = '#1a1a1a';
    ctx.fillRect(0, 0, width, height);

    // Draw grid
    drawGrid(ctx, width, height);

    // Draw background
    if (currentPage) {
      ctx.fillStyle = currentPage.backgroundColor;
      ctx.fillRect(
        canvasEl.offsetLeft + canvasEl.clientLeft,
        canvasEl.offsetTop + canvasEl.clientTop,
        currentPage.width * canvas.zoom,
        currentPage.height * canvas.zoom
      );
    }
  }, [width, height, currentPage, canvas.zoom]);

  const drawGrid = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    const gridSize = 20;
    ctx.strokeStyle = '#2a2a2a';
    ctx.lineWidth = 0.5;

    for (let x = 0; x < width; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }

    for (let y = 0; y < height; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }
  };

  const handleTextInput = () => {
    if (!textInput.trim() || !currentPage) return;

    const newShape: Shape = {
      id: generateId(),
      type: 'text',
      position: textPosition,
      size: { width: 200, height: 50 },
      rotation: 0,
      fill: primaryColor || '#00d9ff',
      stroke: 'transparent',
      strokeWidth: 0,
      opacity: 1,
      locked: false,
      hidden: false,
      zIndex: (currentPage.shapes.length || 0) + 1,
      name: `Text - ${textInput.substring(0, 20)}`,
      textContent: textInput,
      fontSize: 16,
      fontFamily: 'Arial',
      blendMode: 'normal',
      shadows: [],
    };

    addShape(newShape);
    selectShape(newShape.id);
    setShowTextDialog(false);
    setTextInput('');
  };

  // unified pointer event handler to support mouse and touch
  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = (e.clientX - rect.left) / canvas.zoom - canvas.panOffset.x;
    const y = (e.clientY - rect.top) / canvas.zoom - canvas.panOffset.y;
    const point = { x, y };

    // Eyedropper tool: primary color on primary button
    if (currentTool === 'eyedropper') {
      e.preventDefault();
      const canvasEl = canvasRef.current;
      if (!canvasEl) return;
      const scaleX = canvasEl.width / rect.width;
      const scaleY = canvasEl.height / rect.height;
      const px = Math.floor((e.clientX - rect.left) * scaleX);
      const py = Math.floor((e.clientY - rect.top) * scaleY);
      const ctx = canvasEl.getContext('2d');
      if (!ctx) return;
      try {
        const d = ctx.getImageData(px, py, 1, 1).data;
        const hex = rgbToHex(`rgb(${d[0]}, ${d[1]}, ${d[2]})`);
        setPrimaryColor(hex);
      } catch {
        // ignore sampling errors in production
      }
      return;
    }

    if (currentTool === 'zoom') {
      // primary button zooms in, secondary button zooms out
      const zoomFactor = 1.2;
      const newZoom = e.button === 0 ? canvas.zoom * zoomFactor : canvas.zoom / zoomFactor;
      setZoom(newZoom);
      return;
    }

    if (currentTool === 'select') {
      const clickedShape = currentPage?.shapes.find((shape) =>
        !shape.hidden && !shape.locked && isPointInShape(point, shape)
      );

      if (clickedShape) {
        selectShape(clickedShape.id, e.ctrlKey || e.metaKey);

        const selectedIds = useEditorStore.getState().selections.selectedShapeIds.slice();
        if (!e.ctrlKey && !e.metaKey) {
          selectedIds.length = 0;
          selectedIds.push(clickedShape.id);
        } else if (!selectedIds.includes(clickedShape.id)) {
          selectedIds.push(clickedShape.id);
        }

        if (selectedIds.includes(clickedShape.id)) {
          dragStartRef.current = point;
          initialPositionsRef.current = {};
          selectedIds.forEach((id) => {
            const s = currentPage?.shapes.find((sh) => sh.id === id);
            if (s) {
              initialPositionsRef.current![id] = { ...s.position };
            }
          });
          setIsDrawing(false);
          setIsDrawing(true);
        }
      } else {
        if (!e.ctrlKey && !e.metaKey) {
          clearSelection();
        }
        selectionBoxRef.current = { start: point, end: point };
      }
      return;
    }

    if (currentTool === 'text') {
      setTextPosition(point);
      setShowTextDialog(true);
      return;
    }

    const shapeCreatingTools: ToolType[] = [
      'rectangle',
      'circle',
      'line',
      'pen',
      'artboard',
      'star',
      'polygon',
    ];
    if (shapeCreatingTools.includes(currentTool)) {
      drawingStartRef.current = point;
      setIsDrawing(true);
    }
  };

  const handleContextMenu = (e: React.MouseEvent) => {
    if (currentTool !== 'eyedropper') return;
    e.preventDefault();
    const rect = canvasRef.current?.getBoundingClientRect();
    const canvasEl = canvasRef.current;
    if (!rect || !canvasEl) return;
    const scaleX = canvasEl.width / rect.width;
    const scaleY = canvasEl.height / rect.height;
    const px = Math.floor((e.clientX - rect.left) * scaleX);
    const py = Math.floor((e.clientY - rect.top) * scaleY);
    const ctx = canvasEl.getContext('2d');
    if (!ctx) return;
    try {
      const d = ctx.getImageData(px, py, 1, 1).data;
      const hex = rgbToHex(`rgb(${d[0]}, ${d[1]}, ${d[2]})`);
      setSecondaryColor(hex);
    } catch {
      // ignore errors
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = (e.clientX - rect.left) / canvas.zoom - canvas.panOffset.x;
    const y = (e.clientY - rect.top) / canvas.zoom - canvas.panOffset.y;
    const point = { x, y };

    if (currentTool === 'hand' && e.buttons === 1) {
      const deltaX = (e.clientX - lastPanRef.current.x) / canvas.zoom;
      const deltaY = (e.clientY - lastPanRef.current.y) / canvas.zoom;
      setPanOffset({
        x: canvas.panOffset.x - deltaX,
        y: canvas.panOffset.y - deltaY,
      });
      lastPanRef.current = { x: e.clientX, y: e.clientY };
      return;
    }

    if (currentTool === 'select' && selectionBoxRef.current && e.buttons === 1 && !dragStartRef.current) {
      selectionBoxRef.current.end = point;
    }

    if (
      currentTool === 'select' &&
      dragStartRef.current &&
      e.buttons === 1 &&
      initialPositionsRef.current
    ) {
      const dx = point.x - dragStartRef.current.x;
      const dy = point.y - dragStartRef.current.y;
      selections.selectedShapeIds.forEach((id) => {
        const initPos = initialPositionsRef.current![id];
        if (initPos) {
          updateShape(id, {
            position: { x: initPos.x + dx, y: initPos.y + dy },
          });
        }
      });
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (currentTool === 'select' && selectionBoxRef.current) {
      const { start, end } = selectionBoxRef.current;
      const bounds = {
        x1: Math.min(start.x, end.x),
        y1: Math.min(start.y, end.y),
        x2: Math.max(start.x, end.x),
        y2: Math.max(start.y, end.y),
      };
      const selectedIds = getShapesInBounds(
        currentPage?.shapes || [],
        bounds.x1,
        bounds.y1,
        bounds.x2,
        bounds.y2
      );

      if (selectedIds.length > 0) {
        // if ctrl/cmd held, add to existing selection, otherwise start fresh
        const add = e.ctrlKey || e.metaKey;
        if (!add) {
          clearSelection();
        }
        selectedIds.forEach((id, idx) => selectShape(id, add || idx > 0));
      } else if (! (e.ctrlKey || e.metaKey)) {
        // clicking/dragging empty space clears when not using modifiers
        clearSelection();
      }
      selectionBoxRef.current = null;
    }

    if (isDrawing && drawingStartRef.current && currentPage) {
      const start = drawingStartRef.current;
      const rect = canvasRef.current?.getBoundingClientRect();
      if (!rect) return;

      const x = e.clientX ? ((e.clientX - rect.left) / canvas.zoom - canvas.panOffset.x) : start.x;
      const y = e.clientY ? ((e.clientY - rect.top) / canvas.zoom - canvas.panOffset.y) : start.y;

      // Only create shapes for tools that actually create shapes
      const shapeCreatingTools: ToolType[] = ['rectangle', 'circle', 'line', 'text', 'pen', 'artboard', 'star', 'polygon'];
      
      if (shapeCreatingTools.includes(currentTool)) {
        let newShape: Shape;

        if (currentTool === 'pen') {
          // For pen tool, create a simple line for now (can be enhanced later)
          newShape = {
            id: generateId(),
            type: 'line' as ShapeType,
            position: { x: Math.min(start.x, x), y: Math.min(start.y, y) },
            size: {
              width: Math.abs(x - start.x),
              height: Math.abs(y - start.y),
            },
            rotation: 0,
            fill: 'transparent',
            stroke: primaryColor || '#00d9ff',
            strokeWidth: 3,
            opacity: 1,
            locked: false,
            hidden: false,
            zIndex: (currentPage?.shapes.length || 0) + 1,
            name: `Pen ${(currentPage?.shapes.length || 0) + 1}`,
            blendMode: 'normal',
            shadows: [],
          };
        } else {
          newShape = {
            id: generateId(),
            type: currentTool as ShapeType,
            position: { x: Math.min(start.x, x), y: Math.min(start.y, y) },
            size: {
              width: Math.abs(x - start.x),
              height: Math.abs(y - start.y),
            },
            rotation: 0,
            fill: primaryColor || '#00d9ff',
            stroke: primaryColor || '#00d9ff',
            strokeWidth: 2,
            opacity: 1,
            locked: false,
            hidden: false,
            zIndex: (currentPage?.shapes.length || 0) + 1,
            name: `${currentTool} ${(currentPage?.shapes.length || 0) + 1}`,
            blendMode: 'normal',
            shadows: [],
          };
        }

        addShape(newShape);
        selectShape(newShape.id);
      }
    }

    // stop any drag operation
    setIsDrawing(false);
    drawingStartRef.current = null;
    dragStartRef.current = null;
    initialPositionsRef.current = null;
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const zoomFactor = 1.1;
    const newZoom = e.deltaY > 0 ? canvas.zoom / zoomFactor : canvas.zoom * zoomFactor;
    setZoom(newZoom);
  };

  return (
    // wrapper catches all pointer events so clicks on the overlayed shape elements
    // are treated the same as interactions on the raw canvas. pointer events work
    // with both touch and mouse input.
    <div
      className="flex-1 overflow-hidden relative bg-designo-darker"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onContextMenu={handleContextMenu}
      onWheel={handleWheel}
      // prevent default touch actions such as scrolling
      style={{ touchAction: 'none' }}
    >
      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        className="w-full h-full cursor-crosshair"
      />
      {/* overlay layer: shapes drawn as DOM elements scaled on top of the canvas.
          the container is non-interactive so clicks pass through, but individual
          shape elements themselves handle pointer-events for resizing/selection.
      */}
      <div 
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          transform: `scale(${canvas.zoom}) translate(${-canvas.panOffset.x}px, ${-canvas.panOffset.y}px)`,
          transformOrigin: '0 0',
          pointerEvents: 'none',
        }}
      >
        {currentPage?.shapes.map((shape) => (
          <ShapeRenderer
            key={shape.id}
            shape={shape}
            isSelected={selections.selectedShapeIds.includes(shape.id)}
          />
        ))}
      </div>
      {selectionBoxRef.current && (
        <SelectionBox
          start={selectionBoxRef.current.start}
          end={selectionBoxRef.current.end}
        />
      )}
      
      {/* Text Input Dialog */}
      {showTextDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-designo-dark rounded-lg p-6 border border-designo-blue shadow-designo-lg">
            <h3 className="text-white font-bold mb-4">Add Text</h3>
            <textarea
              autoFocus
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter' && e.ctrlKey) handleTextInput();
              }}
              placeholder="Enter your text..."
              className="w-64 h-24 bg-designo-darker border border-designo-gray rounded px-3 py-2 text-white text-sm focus:outline-none focus:border-designo-blue resize-none"
            />
            <div className="flex gap-2 mt-4">
              <button
                onClick={handleTextInput}
                className="flex-1 px-4 py-2 rounded bg-designo-blue text-black font-medium hover:bg-designo-blue-light transition-colors"
              >
                Add
              </button>
              <button
                onClick={() => {
                  setShowTextDialog(false);
                  setTextInput('');
                }}
                className="flex-1 px-4 py-2 rounded bg-designo-darker border border-designo-gray text-gray-400 hover:text-white transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Canvas;
