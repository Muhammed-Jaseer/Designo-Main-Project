import React, { useState } from 'react';
import { useShapes } from '../../hooks/useEditor';
import { useEditorStore } from '../../context/editorStore';

const Sidebar: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'layers' | 'assets'>('layers');
  const { shapes, deleteShape } = useShapes();
  const { selections, selectShape, clearSelection } = useEditorStore((state) => ({
    selections: state.selections,
    selectShape: state.selectShape,
    clearSelection: state.clearSelection,
  }));

  return (
    <div className="w-64 md:w-72 lg:w-80 h-full bg-designo-dark border-r border-designo-gray flex flex-col text-sm md:text-base">
      {/* Tab Navigation */}
      <div className="flex gap-2 md:gap-4 p-3 md:p-4 border-b border-designo-gray">
        <button
          onClick={() => setActiveTab('layers')}
          className={`text-xs md:text-sm font-medium transition-colors ${
            activeTab === 'layers'
              ? 'text-designo-blue border-b-2 border-designo-blue'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          Layers
        </button>
        <button
          onClick={() => setActiveTab('assets')}
          className={`text-sm font-medium transition-colors ${
            activeTab === 'assets'
              ? 'text-designo-blue border-b-2 border-designo-blue'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          Assets
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === 'layers' && (
          <div className="p-4">
            {shapes.length === 0 ? (
              <p className="text-gray-500 text-sm">No layers</p>
            ) : (
              <div className="space-y-1">
                {[...shapes].reverse().map((shape) => (
                  <div
                    key={shape.id}
                    className={`p-2 rounded text-sm transition-colors group ${
                      selections.selectedShapeIds.includes(shape.id)
                        ? 'bg-designo-blue bg-opacity-20 text-designo-blue'
                        : 'text-gray-400 hover:text-white hover:bg-designo-gray'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span 
                        className="text-xs cursor-pointer flex-1 flex items-center gap-2"
                        onClick={() => selectShape(shape.id)}
                      >
                        <span>📦</span>
                        <span className="flex-1">{shape.name}</span>
                      </span>
                      {shape.hidden && <span className="text-xs">👁️‍🗨️</span>}
                      {shape.locked && <span className="text-xs">🔒</span>}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteShape(shape.id);
                          clearSelection();
                        }}
                        className="text-xs opacity-0 group-hover:opacity-100 text-red-400 hover:text-red-300 transition-opacity"
                        title="Delete layer"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'assets' && (
          <div className="p-4">
            <p className="text-gray-500 text-sm">No assets yet</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Sidebar;
