import { create } from 'zustand';
import type { User, Comment } from '../types/index';

interface CollaborationStore {
  currentUser: User | null;
  collaborators: User[];
  comments: Comment[];
  isCollaborating: boolean;
  
  setCurrentUser: (user: User) => void;
  addCollaborator: (user: User) => void;
  removeCollaborator: (userId: string) => void;
  updateCollaborator: (userId: string, updates: Partial<User>) => void;
  addComment: (comment: Comment) => void;
  updateComment: (commentId: string, updates: Partial<Comment>) => void;
  deleteComment: (commentId: string) => void;
  setIsCollaborating: (isCollaborating: boolean) => void;
}

export const useCollaborationStore = create<CollaborationStore>((set) => ({
  currentUser: null,
  collaborators: [],
  comments: [],
  isCollaborating: false,

  setCurrentUser: (user) => set({ currentUser: user }),

  addCollaborator: (user) =>
    set((state) => ({
      collaborators: [...state.collaborators.filter((c) => c.id !== user.id), user],
    })),

  removeCollaborator: (userId) =>
    set((state) => ({
      collaborators: state.collaborators.filter((c) => c.id !== userId),
    })),

  updateCollaborator: (userId, updates) =>
    set((state) => ({
      collaborators: state.collaborators.map((c) =>
        c.id === userId ? { ...c, ...updates } : c
      ),
    })),

  addComment: (comment) =>
    set((state) => ({
      comments: [...state.comments, comment],
    })),

  updateComment: (commentId, updates) =>
    set((state) => ({
      comments: state.comments.map((c) =>
        c.id === commentId ? { ...c, ...updates } : c
      ),
    })),

  deleteComment: (commentId) =>
    set((state) => ({
      comments: state.comments.filter((c) => c.id !== commentId),
    })),

  setIsCollaborating: (isCollaborating) => set({ isCollaborating }),
}));
