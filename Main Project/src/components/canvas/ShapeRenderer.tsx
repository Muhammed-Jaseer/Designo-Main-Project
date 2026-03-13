import React from 'react';
import type { Shape } from '../../types/index';
import { useEditorStore } from '../../context/editorStore';

interface ShapeRendererProps {
  shape: Shape;
  isSelected: boolean;
}

const ShapeRenderer: React.FC<ShapeRendererProps> = ({ shape, isSelected }) => {
  // updateShape is available if needed in future but not used currently
  const selectShape = useEditorStore((state) => state.selectShape);

  // Don't render hidden shapes
  if (shape.hidden) return null;

  const handleMouseDown = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (shape.locked) return;
    const multi = e.ctrlKey || e.metaKey;
    selectShape(shape.id, multi);
    e.preventDefault();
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
            }}
            onMouseDown={handleMouseDown}
          />
        );
      case 'circle':
        return (
          <div
            style={{
              ...style,
              backgroundColor: shape.fill,
              borderRadius: shape.cornerRadius ? `${shape.cornerRadius}px` : '50%',
            }}
            onMouseDown={handleMouseDown}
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
            }}
            onMouseDown={handleMouseDown}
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
            }}
            onMouseDown={handleMouseDown}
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
      )}
    </>
  );
};

export default ShapeRenderer;
