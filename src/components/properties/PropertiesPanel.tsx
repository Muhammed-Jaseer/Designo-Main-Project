import React from 'react';
import { useSelection } from '../../hooks/useEditor';
import { useEditorStore } from '../../context/editorStore';
import type { TextStyle, BlendMode } from '../../types/index';
import ArrangePanel from './ArrangePanel';

const PropertiesPanel: React.FC = () => {
  const { selections } = useSelection();
  const currentPage = useEditorStore((state) => state.currentPage);
  const updateShape = useEditorStore((state) => state.updateShape);
  const deleteSelectedShapes = useEditorStore((state) => state.deleteSelectedShapes);

  if (selections.selectedShapeIds.length === 0) {
    return (
      <div className="w-80 md:w-96 lg:w-80 h-full bg-designo-dark border-l border-designo-gray flex items-center justify-center">
        <p className="text-gray-500 text-xs md:text-sm">No selection</p>
      </div>
    );
  }

  const selectedShape = currentPage?.shapes.find(
    (s) => s.id === selections.selectedShapeIds[0]
  );

  if (!selectedShape) {
    return (
      <div className="w-80 md:w-96 lg:w-80 h-full bg-designo-dark border-l border-designo-gray" />
    );
  }

  const handlePropertyChange = <K extends keyof typeof selectedShape>(key: K, value: typeof selectedShape[K]) => {
    updateShape(selectedShape.id, { [key]: value });
  };

  return (
    <div className="w-80 md:w-96 lg:w-80 h-full bg-designo-dark border-l border-designo-gray p-3 md:p-4 overflow-y-auto text-sm md:text-base">
      <h3 className="text-white font-bold mb-4">Properties</h3>

      {/* Arrange Panel */}
      <ArrangePanel />

      {/* Name */}
      <div className="mb-4">
        <label className="text-gray-400 text-sm block mb-2">Name</label>
        <input
          type="text"
          value={selectedShape.name}
          onChange={(e) => handlePropertyChange('name', e.target.value)}
          className="w-full bg-designo-darker border border-designo-gray rounded px-3 py-2 text-white text-sm focus:outline-none focus:border-designo-blue"
        />
      </div>

      {/* Position */}
      <div className="mb-4">
        <label className="text-gray-400 text-sm block mb-2">Position</label>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="text-gray-500 text-xs">X</label>
            <input
              type="number"
              value={Math.round(selectedShape.position.x)}
              onChange={(e) =>
                handlePropertyChange('position', {
                  ...selectedShape.position,
                  x: parseFloat(e.target.value),
                })
              }
              className="w-full bg-designo-darker border border-designo-gray rounded px-2 py-1 text-white text-sm focus:outline-none focus:border-designo-blue"
            />
          </div>
          <div>
            <label className="text-gray-500 text-xs">Y</label>
            <input
              type="number"
              value={Math.round(selectedShape.position.y)}
              onChange={(e) =>
                handlePropertyChange('position', {
                  ...selectedShape.position,
                  y: parseFloat(e.target.value),
                })
              }
              className="w-full bg-designo-darker border border-designo-gray rounded px-2 py-1 text-white text-sm focus:outline-none focus:border-designo-blue"
            />
          </div>
        </div>
      </div>

      {/* Size */}
      <div className="mb-4">
        <label className="text-gray-400 text-sm block mb-2">Size</label>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="text-gray-500 text-xs">W</label>
            <input
              type="number"
              value={Math.round(selectedShape.size.width)}
              onChange={(e) =>
                handlePropertyChange('size', {
                  ...selectedShape.size,
                  width: parseFloat(e.target.value),
                })
              }
              className="w-full bg-designo-darker border border-designo-gray rounded px-2 py-1 text-white text-sm focus:outline-none focus:border-designo-blue"
            />
          </div>
          <div>
            <label className="text-gray-500 text-xs">H</label>
            <input
              type="number"
              value={Math.round(selectedShape.size.height)}
              onChange={(e) =>
                handlePropertyChange('size', {
                  ...selectedShape.size,
                  height: parseFloat(e.target.value),
                })
              }
              className="w-full bg-designo-darker border border-designo-gray rounded px-2 py-1 text-white text-sm focus:outline-none focus:border-designo-blue"
            />
          </div>
        </div>
      </div>

      {/* Fill Color */}
      <div className="mb-4">
        <label className="text-gray-400 text-sm block mb-2">Fill</label>
        <div className="flex gap-2">
          <input
            type="color"
            value={selectedShape.fill}
            onChange={(e) => handlePropertyChange('fill', e.target.value)}
            className="w-12 h-10 rounded cursor-pointer"
          />
          <input
            type="text"
            value={selectedShape.fill}
            onChange={(e) => handlePropertyChange('fill', e.target.value)}
            className="flex-1 bg-designo-darker border border-designo-gray rounded px-3 py-2 text-white text-sm focus:outline-none focus:border-designo-blue"
          />
        </div>
      </div>

      {/* Stroke */}
      <div className="mb-4">
        <label className="text-gray-400 text-sm block mb-2">Stroke</label>
        <div className="flex gap-2 mb-2">
          <input
            type="color"
            value={selectedShape.stroke}
            onChange={(e) => handlePropertyChange('stroke', e.target.value)}
            className="w-12 h-10 rounded cursor-pointer"
          />
          <input
            type="text"
            value={selectedShape.stroke}
            onChange={(e) => handlePropertyChange('stroke', e.target.value)}
            className="flex-1 bg-designo-darker border border-designo-gray rounded px-3 py-2 text-white text-sm focus:outline-none focus:border-designo-blue"
          />
        </div>
        <input
          type="number"
          value={selectedShape.strokeWidth}
          onChange={(e) => handlePropertyChange('strokeWidth', parseFloat(e.target.value))}
          placeholder="Width"
          className="w-full bg-designo-darker border border-designo-gray rounded px-3 py-2 text-white text-sm focus:outline-none focus:border-designo-blue"
        />
      </div>

      {/* Opacity */}
      <div className="mb-4">
        <label className="text-gray-400 text-sm block mb-2">Opacity</label>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={selectedShape.opacity}
          onChange={(e) => handlePropertyChange('opacity', parseFloat(e.target.value))}
          className="w-full"
        />
        <p className="text-gray-500 text-xs mt-1">{Math.round(selectedShape.opacity * 100)}%</p>
      </div>

      {/* Rotation */}
      <div className="mb-4">
        <label className="text-gray-400 text-sm block mb-2">Rotation</label>
        <input
          type="number"
          value={selectedShape.rotation}
          onChange={(e) => handlePropertyChange('rotation', parseFloat(e.target.value))}
          className="w-full bg-designo-darker border border-designo-gray rounded px-3 py-2 text-white text-sm focus:outline-none focus:border-designo-blue"
        />
      </div>

      {/* Text Styling (if text shape) */}
      {selectedShape.type === 'text' && (
        <>
          <div className="mb-4 p-3 bg-designo-darker rounded border border-designo-gray">
            <h4 className="text-gray-400 text-xs font-semibold mb-3 uppercase">Text Style</h4>

            {/* Font Size */}
            <div className="mb-3">
              <label className="text-gray-500 text-xs block mb-1">Font Size</label>
              <input
                type="number"
                value={selectedShape.textStyle?.fontSize || 16}
                onChange={(e) =>
                  handlePropertyChange('textStyle', {
                    ...(selectedShape.textStyle || {
                      fontSize: 16,
                      fontFamily: 'Arial',
                      fontWeight: 'normal',
                      fontStyle: 'normal',
                      textDecoration: 'none',
                      textAlign: 'left',
                      lineHeight: 1.5,
                      letterSpacing: 0,
                    }),
                    fontSize: parseFloat(e.target.value),
                  })
                }
                className="w-full bg-designo-darker border border-designo-gray rounded px-2 py-1 text-white text-xs focus:outline-none focus:border-designo-blue"
              />
            </div>

            {/* Font Family */}
            <div className="mb-3">
              <label className="text-gray-500 text-xs block mb-1">Font</label>
              <select
                value={selectedShape.textStyle?.fontFamily || 'Arial'}
                onChange={(e) =>
                  handlePropertyChange('textStyle', {
                    ...(selectedShape.textStyle || {
                      fontSize: 16,
                      fontFamily: 'Arial',
                      fontWeight: 'normal',
                      fontStyle: 'normal',
                      textDecoration: 'none',
                      textAlign: 'left',
                      lineHeight: 1.5,
                      letterSpacing: 0,
                    }),
                    fontFamily: e.target.value,
                  })
                }
                className="w-full bg-designo-darker border border-designo-gray rounded px-2 py-1 text-white text-xs focus:outline-none focus:border-designo-blue"
              >
                <option value="Arial">Arial</option>
                <option value="Helvetica">Helvetica</option>
                <option value="Times New Roman">Times New Roman</option>
                <option value="Courier New">Courier New</option>
                <option value="Georgia">Georgia</option>
                <option value="Verdana">Verdana</option>
              </select>
            </div>

            {/* Font Weight */}
            <div className="mb-3">
              <label className="text-gray-500 text-xs block mb-1">Weight</label>
              <select
                value={selectedShape.textStyle?.fontWeight || 'normal'}
                onChange={(e) =>
                  handlePropertyChange('textStyle', {
                    ...(selectedShape.textStyle || {
                      fontSize: 16,
                      fontFamily: 'Arial',
                      fontWeight: 'normal',
                      fontStyle: 'normal',
                      textDecoration: 'none',
                      textAlign: 'left',
                      lineHeight: 1.5,
                      letterSpacing: 0,
                    }),
                    fontWeight: e.target.value as TextStyle['fontWeight'],
                  })
                }
                className="w-full bg-designo-darker border border-designo-gray rounded px-2 py-1 text-white text-xs focus:outline-none focus:border-designo-blue"
              >
                <option value="300">Light</option>
                <option value="400">Normal</option>
                <option value="600">Semibold</option>
                <option value="700">Bold</option>
                <option value="800">Heavy</option>
              </select>
            </div>

            {/* Text Align */}
            <div className="mb-3">
              <label className="text-gray-500 text-xs block mb-1">Align</label>
              <div className="flex gap-1">
                {['left', 'center', 'right'].map((align) => (
                  <button
                    key={align}
                    onClick={() =>
                      handlePropertyChange('textStyle', {
                        ...(selectedShape.textStyle || {
                          fontSize: 16,
                          fontFamily: 'Arial',
                          fontWeight: 'normal',
                          fontStyle: 'normal',
                          textDecoration: 'none',
                          textAlign: 'left',
                          lineHeight: 1.5,
                          letterSpacing: 0,
                        }),
                        textAlign: align as TextStyle['textAlign'],
                      })
                    }
                    className={`flex-1 py-1 rounded text-xs transition-colors ${
                      (selectedShape.textStyle?.textAlign || 'left') === align
                        ? 'bg-designo-blue text-black'
                        : 'bg-designo-black border border-designo-gray text-gray-400 hover:text-white'
                    }`}
                  >
                    {align === 'left' ? '⬅' : align === 'center' ? '⬆⬇' : '➡'}
                  </button>
                ))}
              </div>
            </div>

            {/* Line Height */}
            <div>
              <label className="text-gray-500 text-xs block mb-1">Line Height</label>
              <input
                type="number"
                step="0.1"
                value={selectedShape.textStyle?.lineHeight || 1.5}
                onChange={(e) =>
                  handlePropertyChange('textStyle', {
                    ...(selectedShape.textStyle || {
                      fontSize: 16,
                      fontFamily: 'Arial',
                      fontWeight: 'normal',
                      fontStyle: 'normal',
                      textDecoration: 'none',
                      textAlign: 'left',
                      lineHeight: 1.5,
                      letterSpacing: 0,
                    }),
                    lineHeight: parseFloat(e.target.value),
                  })
                }
                className="w-full bg-designo-darker border border-designo-gray rounded px-2 py-1 text-white text-xs focus:outline-none focus:border-designo-blue"
              />
            </div>
          </div>
        </>
      )}

      {/* Corner Radius */}
      {(selectedShape.type === 'rectangle' || selectedShape.type === 'circle') && (
        <div className="mb-4">
          <label className="text-gray-400 text-sm block mb-2">Corner Radius</label>
          <input
            type="number"
            value={selectedShape.cornerRadius || 0}
            onChange={(e) => handlePropertyChange('cornerRadius', parseFloat(e.target.value))}
            className="w-full bg-designo-darker border border-designo-gray rounded px-3 py-2 text-white text-sm focus:outline-none focus:border-designo-blue"
          />
        </div>
      )}

      {/* Blend Mode */}
      <div className="mb-4">
        <label className="text-gray-400 text-sm block mb-2">Blend Mode</label>
        <select
          value={selectedShape.blendMode || 'normal'}
          onChange={(e) => handlePropertyChange('blendMode', e.target.value as BlendMode)}
          className="w-full bg-designo-darker border border-designo-gray rounded px-3 py-2 text-white text-sm focus:outline-none focus:border-designo-blue"
        >
          <option value="normal">Normal</option>
          <option value="multiply">Multiply</option>
          <option value="screen">Screen</option>
          <option value="overlay">Overlay</option>
          <option value="darken">Darken</option>
          <option value="lighten">Lighten</option>
        </select>
      </div>

      {/* Lock & Hide */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => handlePropertyChange('locked', !selectedShape.locked)}
          className={`flex-1 py-2 rounded text-sm transition-colors ${
            selectedShape.locked
              ? 'bg-designo-blue text-black'
              : 'bg-designo-darker border border-designo-gray text-gray-400 hover:text-white'
          }`}
        >
          🔒
        </button>
        <button
          onClick={() => handlePropertyChange('hidden', !selectedShape.hidden)}
          className={`flex-1 py-2 rounded text-sm transition-colors ${
            selectedShape.hidden
              ? 'bg-designo-blue text-black'
              : 'bg-designo-darker border border-designo-gray text-gray-400 hover:text-white'
          }`}
        >
          👁️
        </button>
      </div>

      {/* Delete Button */}
      <button
        onClick={deleteSelectedShapes}
        className="w-full py-2 rounded bg-red-900 bg-opacity-30 text-red-400 hover:text-red-300 hover:bg-opacity-50 transition-colors text-sm font-medium border border-red-900"
      >
        🗑️ Delete
      </button>
    </div>
  );
};

export default PropertiesPanel;
