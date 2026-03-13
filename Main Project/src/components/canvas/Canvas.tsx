import React, { useEffect, useRef, useState } from 'react';
import { useEditorStore } from '../../context/editorStore';
import type { Shape, Position, ShapeType } from '../../types/index';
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
  }));

  const drawingStartRef = useRef<Position | null>(null);
  const selectionBoxRef = useRef<{ start: Position; end: Position } | null>(null);
  const lastPanRef = useRef<Position>({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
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
        canvas.offsetLeft + canvas.clientLeft,
        canvas.offsetTop + canvas.clientTop,
        currentPage.width * canvas.scale,
        currentPage.height * canvas.scale
      );
    }
  }, [width, height, currentPage]);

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

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = (e.clientX - rect.left) / canvas.zoom - canvas.panOffset.x;
    const y = (e.clientY - rect.top) / canvas.zoom - canvas.panOffset.y;
    const point = { x, y };
    
    // Eyedropper tool: left-click sets primary color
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
      } catch (err) {
        console.error('Eyedropper sampling failed', err);
      }
      return;
    }
    if (currentTool === 'hand') {
      lastPanRef.current = { x: e.clientX, y: e.clientY };
      return;
    }

    if (currentTool === 'select') {
      const clickedShape = currentPage?.shapes.find((shape) =>
        !shape.hidden && !shape.locked && isPointInShape(point, shape)
      );

      if (clickedShape) {
        selectShape(clickedShape.id, e.ctrlKey || e.metaKey);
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

    drawingStartRef.current = point;
    setIsDrawing(true);
  };

  const handleContextMenu = (e: React.MouseEvent<HTMLCanvasElement>) => {
    // Right-click sets secondary color via eyedropper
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
    } catch (err) {
      console.error('Eyedropper sampling failed', err);
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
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

    if (currentTool === 'select' && selectionBoxRef.current && e.buttons === 1) {
      selectionBoxRef.current.end = point;
    }
  };

  const handleMouseUp = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (currentTool === 'select' && selectionBoxRef.current) {
      const { start, end } = selectionBoxRef.current;
      const selectedIds = getShapesInBounds(
        currentPage?.shapes || [],
        Math.min(start.x, end.x),
        Math.min(start.y, end.y),
        Math.max(start.x, end.x),
        Math.max(start.y, end.y)
      );

      if (selectedIds.length > 0) {
        selectedIds.forEach((id, idx) => selectShape(id, idx > 0));
      }
      selectionBoxRef.current = null;
    }

    if (isDrawing && drawingStartRef.current && currentPage) {
      const start = drawingStartRef.current;
      const rect = canvasRef.current?.getBoundingClientRect();
      if (!rect) return;

      const x = e.clientX ? ((e.clientX - rect.left) / canvas.zoom - canvas.panOffset.x) : start.x;
      const y = e.clientY ? ((e.clientY - rect.top) / canvas.zoom - canvas.panOffset.y) : start.y;

      if (currentTool !== 'select') {
        const newShape: Shape = {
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

        addShape(newShape);
        selectShape(newShape.id);
      }
    }

    setIsDrawing(false);
    drawingStartRef.current = null;
  };

  const handleWheel = (e: React.WheelEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const zoomFactor = 1.1;
    const newZoom = e.deltaY > 0 ? canvas.zoom / zoomFactor : canvas.zoom * zoomFactor;
    setZoom(newZoom);
  };

  return (
    <div className="flex-1 overflow-hidden relative bg-designo-darker">
      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        className="w-full h-full cursor-crosshair"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onContextMenu={handleContextMenu}
        onWheel={handleWheel}
      />
      <div 
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          transform: `scale(${canvas.zoom}) translate(${-canvas.panOffset.x}px, ${-canvas.panOffset.y}px)`,
          transformOrigin: '0 0',
          pointerEvents: 'auto',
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
