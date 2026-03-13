import React, { useState } from 'react';

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

const SettingsPanel: React.FC<SettingsPanelProps> = ({ isOpen, onClose }) => {
  const [gridSize, setGridSize] = useState(20);
  const [snapToGrid, setSnapToGrid] = useState(true);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [enableAnimations, setEnableAnimations] = useState(true);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-designo-dark rounded-lg border border-designo-blue w-96 max-h-96 overflow-y-auto shadow-designo-lg">
        {/* Header */}
        <div className="sticky top-0 p-6 border-b border-designo-gray bg-designo-dark flex items-center justify-between">
          <h2 className="text-white font-bold text-lg">Settings & Preferences</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors text-xl"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Canvas Settings */}
          <div>
            <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
              📐 Canvas Settings
            </h3>
            <div className="space-y-3">
              <div>
                <label className="text-gray-400 text-sm block mb-2">Grid Size</label>
                <div className="flex gap-2 items-center">
                  <input
                    type="range"
                    min="5"
                    max="50"
                    value={gridSize}
                    onChange={(e) => setGridSize(parseInt(e.target.value))}
                    className="flex-1"
                  />
                  <span className="text-gray-300 text-sm w-8">{gridSize}px</span>
                </div>
              </div>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={snapToGrid}
                  onChange={(e) => setSnapToGrid(e.target.checked)}
                  className="w-4 h-4 accent-designo-blue"
                />
                <span className="text-gray-400 text-sm">Snap to Grid</span>
              </label>
            </div>
          </div>

          {/* Appearance */}
          <div>
            <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
              🎨 Appearance
            </h3>
            <div className="space-y-3">
              <div>
                <label className="text-gray-400 text-sm block mb-2">Theme</label>
                <select
                  value={theme}
                  onChange={(e) => setTheme(e.target.value as 'dark' | 'light')}
                  className="w-full bg-designo-darker border border-designo-gray rounded px-3 py-2 text-white text-sm focus:outline-none focus:border-designo-blue"
                >
                  <option value="dark">Dark (Professional)</option>
                  <option value="light">Light</option>
                </select>
              </div>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={enableAnimations}
                  onChange={(e) => setEnableAnimations(e.target.checked)}
                  className="w-4 h-4 accent-designo-blue"
                />
                <span className="text-gray-400 text-sm">Enable Animations</span>
              </label>
            </div>
          </div>

          {/* Keyboard Shortcuts */}
          <div>
            <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
              ⌨️ Quick Shortcuts
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-gray-400">
                <span>Select Tool</span>
                <span className="text-gray-500">V</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Rectangle</span>
                <span className="text-gray-500">R</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Circle</span>
                <span className="text-gray-500">C</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Text</span>
                <span className="text-gray-500">T</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Undo</span>
                <span className="text-gray-500">Ctrl+Z</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Redo</span>
                <span className="text-gray-500">Ctrl+Shift+Z</span>
              </div>
            </div>
          </div>

          {/* About */}
          <div>
            <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
              ℹ️ About
            </h3>
            <div className="space-y-2 text-sm text-gray-400">
              <div className="flex justify-between">
                <span>App Version</span>
                <span className="text-designo-blue">1.0.0</span>
              </div>
              <div className="flex justify-between">
                <span>Build Date</span>
                <span className="text-designo-blue">Feb 14, 2026</span>
              </div>
              <div className="flex justify-between">
                <span>Status</span>
                <span className="text-green-400">Professional Edition</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-designo-gray flex gap-2">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 rounded bg-designo-darker border border-designo-gray text-gray-400 hover:text-white transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 rounded bg-designo-blue text-black font-medium hover:bg-designo-blue-light transition-colors"
          >
            Save & Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsPanel;
