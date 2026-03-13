import type { Shape, Position } from '../types/index';

export const generateId = (): string => {
  return `shape_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

export const calculateDistance = (p1: Position, p2: Position): number => {
  return Math.sqrt(Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2));
};

export const isPointInShape = (point: Position, shape: Shape): boolean => {
  const { position, size } = shape;
  
  if (shape.type === 'rectangle') {
    return (
      point.x >= position.x &&
      point.x <= position.x + size.width &&
      point.y >= position.y &&
      point.y <= position.y + size.height
    );
  }

  if (shape.type === 'circle') {
    const centerX = position.x + size.width / 2;
    const centerY = position.y + size.height / 2;
    const radius = size.width / 2;
    const distance = calculateDistance(point, { x: centerX, y: centerY });
    return distance <= radius;
  }

  return false;
};

export const getShapeBounds = (shape: Shape) => {
  const { position, size, rotation } = shape;
  
  if (rotation === 0) {
    return {
      x1: position.x,
      y1: position.y,
      x2: position.x + size.width,
      y2: position.y + size.height,
    };
  }

  const centerX = position.x + size.width / 2;
  const centerY = position.y + size.height / 2;
  const angle = (rotation * Math.PI) / 180;

  const corners = [
    { x: position.x, y: position.y },
    { x: position.x + size.width, y: position.y },
    { x: position.x + size.width, y: position.y + size.height },
    { x: position.x, y: position.y + size.height },
  ];

  const rotatedCorners = corners.map((corner) => {
    const x = corner.x - centerX;
    const y = corner.y - centerY;
    return {
      x: centerX + x * Math.cos(angle) - y * Math.sin(angle),
      y: centerY + x * Math.sin(angle) + y * Math.cos(angle),
    };
  });

  const xs = rotatedCorners.map((c) => c.x);
  const ys = rotatedCorners.map((c) => c.y);

  return {
    x1: Math.min(...xs),
    y1: Math.min(...ys),
    x2: Math.max(...xs),
    y2: Math.max(...ys),
  };
};

export const getShapesInBounds = (
  shapes: Shape[],
  x1: number,
  y1: number,
  x2: number,
  y2: number
): string[] => {
  return shapes
    .filter((shape) => {
      if (shape.hidden || shape.locked) return false;
      const bounds = getShapeBounds(shape);
      return (
        bounds.x2 >= x1 &&
        bounds.x1 <= x2 &&
        bounds.y2 >= y1 &&
        bounds.y1 <= y2
      );
    })
    .map((shape) => shape.id);
};

export const hexToRgb = (hex: string) => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
        a: 1,
      }
    : { r: 0, g: 0, b: 0, a: 1 };
};

export const rgbToHex = (r: number, g: number, b: number): string => {
  return (
    '#' +
    [r, g, b]
      .map((x) => {
        const hex = x.toString(16);
        return hex.length === 1 ? '0' + hex : hex;
      })
      .join('')
  );
};

export const downloadJSON = <T>(data: T, filename: string) => {
  const element = document.createElement('a');
  element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(JSON.stringify(data, null, 2)));
  element.setAttribute('download', filename);
  element.style.display = 'none';
  document.body.appendChild(element);
  element.click();
  document.body.removeChild(element);
};
