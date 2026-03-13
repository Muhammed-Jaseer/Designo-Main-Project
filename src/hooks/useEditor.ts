import { useEditorStore } from '../context/editorStore';
import { useCollaborationStore } from '../context/collaborationStore';

export const useCanvasState = () => {
  const canvas = useEditorStore((state) => state.canvas);
  const setZoom = useEditorStore((state) => state.setZoom);
  const setPanOffset = useEditorStore((state) => state.setPanOffset);
  const setViewportSize = useEditorStore((state) => state.setViewportSize);

  return {
    canvas,
    setZoom,
    setPanOffset,
    setViewportSize,
  };
};

export const useSelection = () => {
  const selections = useEditorStore((state) => state.selections);
  const selectShape = useEditorStore((state) => state.selectShape);
  const clearSelection = useEditorStore((state) => state.clearSelection);

  return {
    selections,
    selectShape,
    clearSelection,
  };
};

export const useShapes = () => {
  const currentPage = useEditorStore((state) => state.currentPage);
  const addShape = useEditorStore((state) => state.addShape);
  const updateShape = useEditorStore((state) => state.updateShape);
  const deleteShape = useEditorStore((state) => state.deleteShape);

  return {
    shapes: currentPage?.shapes || [],
    addShape,
    updateShape,
    deleteShape,
  };
};

export const useCollaboration = () => {
  const currentUser = useCollaborationStore((state) => state.currentUser);
  const collaborators = useCollaborationStore((state) => state.collaborators);
  const isCollaborating = useCollaborationStore((state) => state.isCollaborating);
  const addCollaborator = useCollaborationStore((state) => state.addCollaborator);
  const removeCollaborator = useCollaborationStore((state) => state.removeCollaborator);
  const updateCollaborator = useCollaborationStore((state) => state.updateCollaborator);

  return {
    currentUser,
    collaborators,
    isCollaborating,
    addCollaborator,
    removeCollaborator,
    updateCollaborator,
  };
};

export const useComments = () => {
  const comments = useCollaborationStore((state) => state.comments);
  const addComment = useCollaborationStore((state) => state.addComment);
  const updateComment = useCollaborationStore((state) => state.updateComment);
  const deleteComment = useCollaborationStore((state) => state.deleteComment);

  return {
    comments,
    addComment,
    updateComment,
    deleteComment,
  };
};
