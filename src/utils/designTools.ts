import type { Shape, Position, AlignType, DistributeType } from '../types/index';

/**
 * Alignment Tools
 */
export function alignShapes(shapes: Shape[], alignType: AlignType): Partial<Shape>[] {
  if (shapes.length === 0) return [];

  const updates: Partial<Shape>[] = [];

  switch (alignType) {
    case 'left': {
      const minX = Math.min(...shapes.map(s => s.position.x));
      shapes.forEach((shape) => {
        updates.push({ id: shape.id, position: { ...shape.position, x: minX } });
      });
      break;
    }
    case 'center-x': {
      const centerX = shapes.reduce((acc, s) => acc + s.position.x + s.size.width / 2, 0) / shapes.length;
      shapes.forEach((shape) => {
        const newX = centerX - shape.size.width / 2;
        updates.push({ id: shape.id, position: { ...shape.position, x: newX } });
      });
      break;
    }
    case 'right': {
      const maxX = Math.max(...shapes.map(s => s.position.x + s.size.width));
      shapes.forEach((shape) => {
        updates.push({ id: shape.id, position: { ...shape.position, x: maxX - shape.size.width } });
      });
      break;
    }
    case 'top': {
      const minY = Math.min(...shapes.map(s => s.position.y));
      shapes.forEach((shape) => {
        updates.push({ id: shape.id, position: { ...shape.position, y: minY } });
      });
      break;
    }
    case 'center-y': {
      const centerY = shapes.reduce((acc, s) => acc + s.position.y + s.size.height / 2, 0) / shapes.length;
      shapes.forEach((shape) => {
        const newY = centerY - shape.size.height / 2;
        updates.push({ id: shape.id, position: { ...shape.position, y: newY } });
      });
      break;
    }
    case 'bottom': {
      const maxY = Math.max(...shapes.map(s => s.position.y + s.size.height));
      shapes.forEach((shape) => {
        updates.push({ id: shape.id, position: { ...shape.position, y: maxY - shape.size.height } });
      });
      break;
    }
  }

  return updates;
}

/**
 * Distribute Tools
 */
export function distributeShapes(shapes: Shape[], type: DistributeType): Partial<Shape>[] {
  if (shapes.length < 3) return [];

  const updates: Partial<Shape>[] = [];

  if (type === 'horizontal') {
    const sortedShapes = [...shapes].sort((a, b) => a.position.x - b.position.x);
    const totalSpace = sortedShapes[sortedShapes.length - 1].position.x + sortedShapes[sortedShapes.length - 1].size.width - sortedShapes[0].position.x;
    const totalWidth = sortedShapes.reduce((acc, s) => acc + s.size.width, 0);
    const gap = (totalSpace - totalWidth) / (sortedShapes.length - 1);

    let currentX = sortedShapes[0].position.x;
    sortedShapes.forEach((shape) => {
      updates.push({ id: shape.id, position: { ...shape.position, x: currentX } });
      currentX += shape.size.width + gap;
    });
  } else {
    const sortedShapes = [...shapes].sort((a, b) => a.position.y - b.position.y);
    const totalSpace = sortedShapes[sortedShapes.length - 1].position.y + sortedShapes[sortedShapes.length - 1].size.height - sortedShapes[0].position.y;
    const totalHeight = sortedShapes.reduce((acc, s) => acc + s.size.height, 0);
    const gap = (totalSpace - totalHeight) / (sortedShapes.length - 1);

    let currentY = sortedShapes[0].position.y;
    sortedShapes.forEach((shape) => {
      updates.push({ id: shape.id, position: { ...shape.position, y: currentY } });
      currentY += shape.size.height + gap;
    });
  }

  return updates;
}

/**
 * Z-Order / Arrange Tools
 */
export function bringToFront(_shape: Shape, allShapes: Shape[]): number {
  const maxZIndex = Math.max(...allShapes.map(s => s.zIndex), 0);
  return maxZIndex + 1;
}

export function sendToBack(_shape: Shape, allShapes: Shape[]): number {
  const minZIndex = Math.min(...allShapes.map(s => s.zIndex), 0);
  return minZIndex - 1;
}

export function bringForward(shape: Shape, allShapes: Shape[]): number {
  const higherShapes = allShapes.filter(s => s.zIndex > shape.zIndex);
  if (higherShapes.length === 0) return shape.zIndex;
  const nextZIndex = Math.min(...higherShapes.map(s => s.zIndex));
  return nextZIndex - 0.5;
}

export function sendBackward(shape: Shape, allShapes: Shape[]): number {
  const lowerShapes = allShapes.filter(s => s.zIndex < shape.zIndex);
  if (lowerShapes.length === 0) return shape.zIndex;
  const prevZIndex = Math.max(...lowerShapes.map(s => s.zIndex));
  return prevZIndex + 0.5;
}

/**
 * Grouping Tools
 */
export function groupShapes(shapeIds: string[], shapes: Shape[]): Shape {
  const groupedShapes = shapes.filter(s => shapeIds.includes(s.id));
  if (groupedShapes.length === 0) throw new Error('No shapes to group');

  const minX = Math.min(...groupedShapes.map(s => s.position.x));
  const minY = Math.min(...groupedShapes.map(s => s.position.y));
  const maxX = Math.max(...groupedShapes.map(s => s.position.x + s.size.width));
  const maxY = Math.max(...groupedShapes.map(s => s.position.y + s.size.height));

  const groupId = `group_${Date.now()}`;

  return {
    id: groupId,
    type: 'group',
    name: 'Group',
    position: { x: minX, y: minY },
    size: { width: maxX - minX, height: maxY - minY },
    rotation: 0,
    fill: 'transparent',
    stroke: '#00d9ff',
    strokeWidth: 0,
    opacity: 1,
    locked: false,
    hidden: false,
    zIndex: Math.min(...groupedShapes.map(s => s.zIndex)),
    blendMode: 'normal',
    shadows: [],
    groupedShapeIds: shapeIds,
  };
}

export function ungroupShapes(groupShape: Shape, shapes: Shape[]): { shapesToUpdate: Shape[]; shapesToDelete: string[] } {
  if (groupShape.type !== 'group' || !groupShape.groupedShapeIds) {
    throw new Error('Shape is not a group');
  }

  const groupedShapes = shapes.filter(s => groupShape.groupedShapeIds!.includes(s.id));
  const offsetX = groupShape.position.x;
  const offsetY = groupShape.position.y;

  const shapesToUpdate = groupedShapes.map(shape => ({
    ...shape,
    parentId: undefined,
    position: {
      x: shape.position.x - offsetX,
      y: shape.position.y - offsetY,
    },
  }));

  return {
    shapesToUpdate,
    shapesToDelete: [groupShape.id],
  };
}

/**
 * Flip/Rotate Tools
 */
export function flipShapeHorizontal(shape: Shape): Partial<Shape> {
  return { rotation: shape.rotation + 180 };
}

export function flipShapeVertical(shape: Shape): Partial<Shape> {
  return { rotation: -shape.rotation };
}

export function rotateShape(shape: Shape, degrees: number): Partial<Shape> {
  return { rotation: (shape.rotation + degrees) % 360 };
}

/**
 * Color Properties
 */
export function extractColorFromPoint(canvas: HTMLCanvasElement, point: Position): string {
  const ctx = canvas.getContext('2d');
  if (!ctx) return '#000000';

  const imageData = ctx.getImageData(point.x, point.y, 1, 1).data;
  return `rgb(${imageData[0]}, ${imageData[1]}, ${imageData[2]})`;
}

export function rgbToHex(rgb: string): string {
  const match = rgb.match(/\d+/g);
  if (!match || match.length < 3) return '#000000';

  const r = parseInt(match[0]).toString(16).padStart(2, '0');
  const g = parseInt(match[1]).toString(16).padStart(2, '0');
  const b = parseInt(match[2]).toString(16).padStart(2, '0');

  return `#${r}${g}${b}`.toUpperCase();
}

/**
 * Layer/Batch Operations
 */
export function deleteMultipleShapes(shapeIds: string[], shapes: Shape[]): Shape[] {
  return shapes.filter(s => !shapeIds.includes(s.id));
}

export function lockShapes(shapeIds: string[]): Partial<Shape>[] {
  return shapeIds.map(id => ({ id, locked: true }));
}

export function unlockShapes(shapeIds: string[]): Partial<Shape>[] {
  return shapeIds.map(id => ({ id, locked: false }));
}

export function hideShapes(shapeIds: string[]): Partial<Shape>[] {
  return shapeIds.map(id => ({ id, hidden: true }));
}

export function showShapes(shapeIds: string[]): Partial<Shape>[] {
  return shapeIds.map(id => ({ id, hidden: false }));
}

/**
 * Artboard Tools
 */
export function createArtboard(name: string, position: Position, size: { width: number; height: number }): Shape {
  return {
    id: `artboard_${Date.now()}`,
    type: 'artboard',
    name,
    position,
    size,
    rotation: 0,
    fill: '#ffffff',
    stroke: '#cccccc',
    strokeWidth: 1,
    opacity: 1,
    locked: false,
    hidden: false,
    zIndex: 0,
    blendMode: 'normal',
    shadows: [],
  };
}

/**
 * Component/Template Tools
 */
export function createComponentInstance(baseShape: Shape, position: Position): Shape {
  return {
    ...baseShape,
    id: `instance_${Date.now()}`,
    position,
    parentId: baseShape.id,
  };
}

/**
 * Measurement & Grid Tools
 */
export function snapToGrid(position: Position, gridSize: number): Position {
  return {
    x: Math.round(position.x / gridSize) * gridSize,
    y: Math.round(position.y / gridSize) * gridSize,
  };
}

export function calculateDistance(pos1: Position, pos2: Position): number {
  const dx = pos2.x - pos1.x;
  const dy = pos2.y - pos1.y;
  return Math.sqrt(dx * dx + dy * dy);
}

export function getShapeBoundingBox(shapes: Shape[]): { x: number; y: number; width: number; height: number } {
  if (shapes.length === 0) return { x: 0, y: 0, width: 0, height: 0 };

  const minX = Math.min(...shapes.map(s => s.position.x));
  const minY = Math.min(...shapes.map(s => s.position.y));
  const maxX = Math.max(...shapes.map(s => s.position.x + s.size.width));
  const maxY = Math.max(...shapes.map(s => s.position.y + s.size.height));

  return {
    x: minX,
    y: minY,
    width: maxX - minX,
    height: maxY - minY,
  };
}

/**
 * Shape Path Tools (for advanced shapes)
 */
export function createStarPath(points: number, radius1: number, radius2: number): string {
  let path = '';
  for (let i = 0; i < points * 2; i++) {
    const radius = i % 2 === 0 ? radius1 : radius2;
    const angle = (i * Math.PI) / points - Math.PI / 2;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    path += `${i === 0 ? 'M' : 'L'}${x},${y}`;
  }
  path += 'Z';
  return path;
}

export function createPolygonPath(sides: number, radius: number): string {
  let path = '';
  for (let i = 0; i < sides; i++) {
    const angle = (i * 2 * Math.PI) / sides - Math.PI / 2;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    path += `${i === 0 ? 'M' : 'L'}${x},${y}`;
  }
  path += 'Z';
  return path;
}
