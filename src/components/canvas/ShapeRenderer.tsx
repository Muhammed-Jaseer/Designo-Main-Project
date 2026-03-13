import React from 'react';
import type { Shape } from '../../types/index';
import { useEditorStore } from '../../context/editorStore';

interface ShapeRendererProps {
  shape: Shape;
  isSelected: boolean;
}

const ShapeRenderer: React.FC<ShapeRendererProps> = ({ shape, isSelected }) => {
  // updateShape is available via store when needed for future edits
  const updateShape = useEditorStore((state) => state.updateShape);
  const zoom = useEditorStore((state) => state.canvas.zoom);

  // resizing state
  const [resizingHandle, setResizingHandle] = React.useState<string | null>(null);
  const resizeStart = React.useRef<{
    startX: number;
    startY: number;
    startWidth: number;
    startHeight: number;
    startLeft: number;
    startTop: number;
  } | null>(null);

  React.useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      if (!resizingHandle || !resizeStart.current) return;
      const {
        startX,
        startY,
        startWidth,
        startHeight,
        startLeft,
        startTop,
      } = resizeStart.current;
      const dx = (e.clientX - startX) / zoom;
      const dy = (e.clientY - startY) / zoom;
      let newWidth = startWidth;
      let newHeight = startHeight;
      let newLeft = startLeft;
      let newTop = startTop;

      switch (resizingHandle) {
        case 'se':
          newWidth = Math.max(5, startWidth + dx);
          newHeight = Math.max(5, startHeight + dy);
          break;
        case 'sw':
          newWidth = Math.max(5, startWidth - dx);
          newHeight = Math.max(5, startHeight + dy);
          newLeft = startLeft + dx;
          break;
        case 'ne':
          newWidth = Math.max(5, startWidth + dx);
          newHeight = Math.max(5, startHeight - dy);
          newTop = startTop + dy;
          break;
        case 'nw':
          newWidth = Math.max(5, startWidth - dx);
          newHeight = Math.max(5, startHeight - dy);
          newLeft = startLeft + dx;
          newTop = startTop + dy;
          break;
        case 'n':
          newHeight = Math.max(5, startHeight - dy);
          newTop = startTop + dy;
          break;
        case 's':
          newHeight = Math.max(5, startHeight + dy);
          break;
        case 'e':
          newWidth = Math.max(5, startWidth + dx);
          break;
        case 'w':
          newWidth = Math.max(5, startWidth - dx);
          newLeft = startLeft + dx;
          break;
      }

      updateShape(shape.id, {
        size: { width: newWidth, height: newHeight },
        position: { x: newLeft, y: newTop },
      });
    };

    const onPointerUp = () => {
      setResizingHandle(null);
      resizeStart.current = null;
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };
  }, [resizingHandle, zoom, updateShape, shape.id]);

  // Don't render hidden shapes
  if (shape.hidden) return null;

  const onHandlePointerDown = (handle: string) => (e: React.PointerEvent) => {
    e.stopPropagation();
    e.preventDefault();
    if (shape.locked) return;
    setResizingHandle(handle);
    resizeStart.current = {
      startX: e.clientX,
      startY: e.clientY,
      startWidth: shape.size.width,
      startHeight: shape.size.height,
      startLeft: shape.position.x,
      startTop: shape.position.y,
    };
  };

  const renderShape = () => {
    const style: React.CSSProperties = {
      position: 'absolute',
      left: `${shape.position.x}px`,
      top: `${shape.position.y}px`,
      width: `${shape.size.width}px`,
      height: `${shape.size.height}px`,
      opacity: shape.opacity,
      transform: `rotate(${shape.rotation}deg)`,
      cursor: 'pointer',
      borderColor: isSelected ? '#00d9ff' : shape.stroke,
      borderWidth: isSelected ? '2px' : `${shape.strokeWidth}px`,
      borderStyle: 'solid',
      mixBlendMode: (shape.blendMode as React.CSSProperties['mixBlendMode']) || 'normal',
    };

    switch (shape.type) {
      case 'rectangle':
        return (
          <div
            style={{
              ...style,
              backgroundColor: shape.fill,
              borderRadius: `${shape.cornerRadius || 0}px`,
              pointerEvents: 'auto',
            }}
          />
        );
      case 'circle':
        return (
          <div
            style={{
              ...style,
              backgroundColor: shape.fill,
              borderRadius: shape.cornerRadius ? `${shape.cornerRadius}px` : '50%',
              pointerEvents: 'auto',
            }}
          />
        );
      case 'text':
        return (
          <div
            style={{
              ...style,
              color: shape.fill,
              display: 'flex',
              alignItems: 'center',
              justifyContent: shape.textStyle?.textAlign === 'center' ? 'center' : 
                            shape.textStyle?.textAlign === 'right' ? 'flex-end' : 'flex-start',
              padding: '10px',
              fontSize: `${shape.textStyle?.fontSize || shape.fontSize || 16}px`,
              fontFamily: shape.textStyle?.fontFamily || shape.fontFamily || 'Arial',
              fontWeight: shape.textStyle?.fontWeight ? parseInt(String(shape.textStyle.fontWeight)) : 400,
              lineHeight: shape.textStyle?.lineHeight || 1.5,
              textAlign: (shape.textStyle?.textAlign || 'left') as React.CSSProperties['textAlign'],
              wordWrap: 'break-word',
              overflow: 'hidden',
              pointerEvents: 'auto',
            }}
          >
            {shape.textContent || 'Text'}
          </div>
        );
      case 'image':
        return (
          <img
            src={shape.imageData}
            alt={shape.name}
            style={{
              ...style,
              objectFit: 'cover',
              pointerEvents: 'auto',
            }}
          />
        );
      default:
        return null;
    }
  };

  return (
    <>
      {renderShape()}
      {isSelected && (
        <>
          <div
            style={{
              position: 'absolute',
              left: `${shape.position.x - 4}px`,
              top: `${shape.position.y - 4}px`,
              width: `${shape.size.width + 8}px`,
              height: `${shape.size.height + 8}px`,
              border: '2px solid #00d9ff',
              pointerEvents: 'none',
            }}
          />
          {/* resize handles */}
          {Object.entries({
            nw: { left: 0, top: 0, cursor: 'nwse-resize' },
            ne: { right: 0, top: 0, cursor: 'nesw-resize' },
            sw: { left: 0, bottom: 0, cursor: 'nesw-resize' },
            se: { right: 0, bottom: 0, cursor: 'nwse-resize' },
            n: { left: '50%', top: 0, transform: 'translateX(-50%)', cursor: 'ns-resize' },
            s: { left: '50%', bottom: 0, transform: 'translateX(-50%)', cursor: 'ns-resize' },
            w: { left: 0, top: '50%', transform: 'translateY(-50%)', cursor: 'ew-resize' },
            e: { right: 0, top: '50%', transform: 'translateY(-50%)', cursor: 'ew-resize' },
          }).map(([key, pos]) => (
            <div
              key={key}
              onPointerDown={onHandlePointerDown(key)}
              style={{
                position: 'absolute',
                width: '8px',
                height: '8px',
                backgroundColor: '#00d9ff',
                ...pos,
                pointerEvents: 'auto',
              }}
            />
          ))}
        </>
      )}
    </>
  );
};

export default ShapeRenderer;
