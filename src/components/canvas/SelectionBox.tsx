import React from 'react';
import type { Position } from '../../types/index';

interface SelectionBoxProps {
  start: Position;
  end: Position;
}

const SelectionBox: React.FC<SelectionBoxProps> = ({ start, end }) => {
  const x = Math.min(start.x, end.x);
  const y = Math.min(start.y, end.y);
  const width = Math.abs(end.x - start.x);
  const height = Math.abs(end.y - start.y);

  return (
    <div
      style={{
        position: 'absolute',
        left: `${x}px`,
        top: `${y}px`,
        width: `${width}px`,
        height: `${height}px`,
        border: '2px dashed #00d9ff',
        backgroundColor: 'rgba(0, 217, 255, 0.1)',
        pointerEvents: 'none',
      }}
    />
  );
};

export default SelectionBox;
