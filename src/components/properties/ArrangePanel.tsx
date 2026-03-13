import React from 'react';
import { useSelection } from '../../hooks/useEditor';
import { useEditorStore } from '../../context/editorStore';

const ArrangePanel: React.FC = () => {
  const { selections } = useSelection();
  const {
    bringToFrontSelected,
    sendToBackSelected,
    bringForwardSelected,
    sendBackwardSelected,
  } = useEditorStore((state) => ({
    bringToFrontSelected: state.bringToFrontSelected,
    sendToBackSelected: state.sendToBackSelected,
    bringForwardSelected: state.bringForwardSelected,
    sendBackwardSelected: state.sendBackwardSelected,
  }));

  if (selections.selectedShapeIds.length === 0) {
    return null;
  }

  return (
    <div className="mb-4 p-3 bg-designo-darker rounded border border-designo-gray">
      <h4 className="text-gray-400 text-xs font-semibold mb-3 uppercase">Arrange</h4>
      <div className="grid grid-cols-2 gap-2">
        <button
          onClick={bringToFrontSelected}
          title="Bring to Front"
          className="px-2 py-1 rounded bg-designo-black border border-designo-gray text-gray-300 hover:text-white text-xs transition-colors"
        >
          ⬆️ Front
        </button>
        <button
          onClick={sendToBackSelected}
          title="Send to Back"
          className="px-2 py-1 rounded bg-designo-black border border-designo-gray text-gray-300 hover:text-white text-xs transition-colors"
        >
          ⬇️ Back
        </button>
        <button
          onClick={bringForwardSelected}
          title="Bring Forward"
          className="px-2 py-1 rounded bg-designo-black border border-designo-gray text-gray-300 hover:text-white text-xs transition-colors"
        >
          ↑ Forward
        </button>
        <button
          onClick={sendBackwardSelected}
          title="Send Backward"
          className="px-2 py-1 rounded bg-designo-black border border-designo-gray text-gray-300 hover:text-white text-xs transition-colors"
        >
          ↓ Backward
        </button>
      </div>
    </div>
  );
};

export default ArrangePanel;
