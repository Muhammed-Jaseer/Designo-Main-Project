import React, { useRef } from 'react';
import { useEditorStore } from '../../context/editorStore';
import type { ToolType } from '../../types/index';
import ColorPicker from './ColorPicker';

const Toolbar: React.FC = () => {
  const imageInputRef = useRef<HTMLInputElement>(null);
  
  const { currentTool, setCurrentTool, undo, redo, importImage } = useEditorStore((state) => ({
    currentTool: state.currentTool,
    setCurrentTool: state.setCurrentTool,
    undo: state.undo,
    redo: state.redo,
    importImage: state.importImage,
  }));

  const tools: { id: ToolType; label: string; icon: string }[] = [
    { id: 'select', label: 'Select', icon: '→' },
    { id: 'rectangle', label: 'Rectangle', icon: '▭' },
    { id: 'circle', label: 'Circle', icon: '●' },
    { id: 'line', label: 'Line', icon: '/' },
    { id: 'text', label: 'Text', icon: 'T' },
    { id: 'pen', label: 'Pen', icon: '✏' },
    { id: 'hand', label: 'Hand', icon: '✋' },
    { id: 'zoom', label: 'Zoom', icon: '🔍' },
    { id: 'eyedropper', label: 'Eyedropper', icon: '🎨' },
  ];

  return (
    <div className="w-full h-16 bg-designo-dark border-b border-designo-gray flex items-center px-4 gap-2 overflow-x-auto">
      {/* Logo */}
      <div className="flex items-center gap-2 mr-6 pr-6 border-r border-designo-gray">
        <div className="text-designo-blue text-xl font-bold">⚡</div>
        <h1 className="text-white font-bold">DESIGNO</h1>
      </div>

      {/* Tools */}
      <div className="flex gap-1 bg-designo-darker rounded-lg p-1">
        {tools.map((tool) => (
          <button
            key={tool.id}
            onClick={() => setCurrentTool(tool.id)}
            className={`px-3 py-2 rounded transition-colors ${
              currentTool === tool.id
                ? 'bg-designo-blue text-black'
                : 'bg-transparent text-gray-400 hover:text-designo-blue'
            }`}
            title={tool.label}
          >
            {tool.icon}
          </button>
        ))}
      </div>

      {/* Color Picker */}
      <div className="ml-3">
        <ColorPicker />
      </div>

      <div className="flex-1" />

      {/* Actions */}
      <div className="flex gap-2">
        <button
          onClick={() => imageInputRef.current?.click()}
          className="px-3 py-2 rounded bg-designo-darker text-gray-400 hover:text-designo-blue transition-colors"
          title="Import Image"
        >
          🖼️
        </button>
        <input
          ref={imageInputRef}
          type="file"
          accept="image/*"
          style={{ display: 'none' }}
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) {
              const reader = new FileReader();
              reader.onload = (event) => {
                const imageData = event.target?.result as string;
                importImage(imageData, file.name);
              };
              reader.readAsDataURL(file);
            }
          }}
        />
        <button
          onClick={undo}
          className="px-3 py-2 rounded bg-designo-darker text-gray-400 hover:text-designo-blue transition-colors"
          title="Undo"
        >
          ↶
        </button>
        <button
          onClick={redo}
          className="px-3 py-2 rounded bg-designo-darker text-gray-400 hover:text-designo-blue transition-colors"
          title="Redo"
        >
          ↷
        </button>
      </div>

      {/* View Controls */}
      <div className="flex gap-2 ml-6 pl-6 border-l border-designo-gray">
        <button className="px-3 py-2 rounded bg-designo-darker text-gray-400 hover:text-designo-blue transition-colors text-sm">
          100%
        </button>
        <button className="px-3 py-2 rounded bg-designo-darker text-gray-400 hover:text-designo-blue transition-colors">
          ⊞
        </button>
      </div>
    </div>
  );
};

export default Toolbar;
