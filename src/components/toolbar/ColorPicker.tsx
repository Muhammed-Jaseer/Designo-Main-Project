import React from 'react';
import { useEditorStore } from '../../context/editorStore';

const ColorPicker: React.FC = () => {
  const { primaryColor, secondaryColor, setPrimaryColor, setSecondaryColor } = useEditorStore((state) => ({
    primaryColor: state.primaryColor,
    secondaryColor: state.secondaryColor,
    setPrimaryColor: state.setPrimaryColor,
    setSecondaryColor: state.setSecondaryColor,
  }));

  const handleSwap = () => {
    const p = primaryColor || '#00d9ff';
    const s = secondaryColor || '#ffffff';
    setPrimaryColor(s);
    setSecondaryColor(p);
  };

  return (
    <div className="flex items-center gap-2">
      <input
        type="color"
        value={primaryColor || '#00d9ff'}
        onChange={(e) => setPrimaryColor(e.target.value)}
        title="Primary color"
        className="w-8 h-8 p-0 border-0 rounded"
      />
      <input
        type="color"
        value={secondaryColor || '#ffffff'}
        onChange={(e) => setSecondaryColor(e.target.value)}
        title="Secondary color"
        className="w-8 h-8 p-0 border-0 rounded"
      />
      <button
        onClick={handleSwap}
        title="Swap colors"
        className="ml-1 px-2 py-1 rounded bg-designo-darker text-gray-400 hover:text-white transition-colors"
      >
        ⇄
      </button>
    </div>
  );
};

export default ColorPicker;
