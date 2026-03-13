import './styles/index.css';
import React, { useEffect, useState } from 'react';
import MenuBar from './components/toolbar/MenuBar';
import SettingsPanel from './components/toolbar/SettingsPanel';
import WelcomeScreen from './components/WelcomeScreen';
import Toolbar from './components/toolbar/Toolbar';
import Sidebar from './components/sidebar/Sidebar';
import Canvas from './components/canvas/Canvas';
import PropertiesPanel from './components/properties/PropertiesPanel';
import CollaborationPanel from './components/collaboration/CollaborationPanel';
import ChatBot from './components/chatbot/ChatBot';
import Login from './components/auth/Login';
import { useEditorStore } from './context/editorStore';
import { useCollaborationStore } from './context/collaborationStore';
import { useAuthStore } from './context/authStore';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './config/firebase';
import type { Page, User } from './types/index';

const App: React.FC = () => {
  const [hasStarted, setHasStarted] = useState(false);
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [showSidebar, setShowSidebar] = useState(false);
  const [showPropertiesPanel, setShowPropertiesPanel] = useState(false);
  // track basic breakpoints to simplify rendering logic
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [isTablet, setIsTablet] = useState(
    typeof window !== 'undefined' ? window.innerWidth >= 768 && window.innerWidth < 1024 : false
  );

  const [windowSize, setWindowSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 1024,
    height: typeof window !== 'undefined' ? window.innerHeight : 768,
  });
  
  const { user, isLoading, isDevMode, setUser, setLoading } = useAuthStore();
  const setCurrentPage = useEditorStore((state) => state.setCurrentPage);
  const setCurrentUser = useCollaborationStore((state) => state.setCurrentUser);
  const setIsCollaborating = useCollaborationStore((state) => state.setIsCollaborating);
  const {
    undo,
    redo,
    selectAllShapes,
    deleteSelectedShapes,
    clearSelection,
    zoomIn,
    zoomOut,
    resetZoom,
    fitToScreen,
  } = useEditorStore((state) => ({
    undo: state.undo,
    redo: state.redo,
    selectAllShapes: state.selectAllShapes,
    deleteSelectedShapes: state.deleteSelectedShapes,
    clearSelection: state.clearSelection,
    zoomIn: state.zoomIn,
    zoomOut: state.zoomOut,
    resetZoom: state.resetZoom,
    fitToScreen: state.fitToScreen,
  }));

  useEffect(() => {
    // Listen to auth state changes
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      // Only update from Firebase if not in dev mode
      if (!isDevMode) {
        setUser(firebaseUser);
        setLoading(false);

        if (firebaseUser) {
          // User is signed in, initialize the app
          // Check if user has seen welcome screen (skip on return visits)
          const hasSeenWelcome = localStorage.getItem('designo_welcome_seen');
          if (hasSeenWelcome) {
            setHasStarted(true);
          }

          // Initialize default page
          const defaultPage: Page = {
            id: 'page_1',
            name: 'Page 1',
            shapes: [],
            backgroundColor: '#1a1a1a',
            width: 1920,
            height: 1080,
          };
          setCurrentPage(defaultPage);

          // Initialize current user from Firebase user
          const currentUser: User = {
            id: firebaseUser.uid,
            name: firebaseUser.displayName || 'User',
            email: firebaseUser.email || '',
            color: '#00d9ff',
            isOnline: true,
            lastSeen: new Date(),
          };
          setCurrentUser(currentUser);
          setIsCollaborating(true);
        }
      }
    });

    // If in dev mode and we have a user, initialize the app
    if (isDevMode && user) {
      setLoading(false);
      const hasSeenWelcome = localStorage.getItem('designo_welcome_seen');
      if (hasSeenWelcome) {
        setHasStarted(true);
      }

      // Initialize default page
      const defaultPage: Page = {
        id: 'page_1',
        name: 'Page 1',
        shapes: [],
        backgroundColor: '#1a1a1a',
        width: 1920,
        height: 1080,
      };
      setCurrentPage(defaultPage);

      // Initialize current user from dev user
      const currentUser: User = {
        id: user.uid,
        name: user.displayName || 'Developer',
        email: user.email || 'dev@example.com',
        color: '#00d9ff',
        isOnline: true,
        lastSeen: new Date(),
      };
      setCurrentUser(currentUser);
      setIsCollaborating(true);
    }

    // Handle window resize
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });

      // update breakpoint flags
      setIsMobile(window.innerWidth < 768);
      setIsTablet(window.innerWidth >= 768 && window.innerWidth < 1024);

      // collapse temporary panels when switching back to desktop
      if (window.innerWidth >= 1024) {
        setShowSidebar(false);
        setShowPropertiesPanel(false);
      }
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      unsubscribe();
    };
  }, [setCurrentPage, setCurrentUser, setIsCollaborating, setUser, setLoading, isDevMode, user]);

  // Global keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ctrl/Cmd + Z: Undo
      if ((e.ctrlKey || e.metaKey) && e.key === 'z' && !e.shiftKey) {
        e.preventDefault();
        undo();
      }
      // Ctrl/Cmd + Shift + Z: Redo
      else if ((e.ctrlKey || e.metaKey) && e.key === 'z' && e.shiftKey) {
        e.preventDefault();
        redo();
      }
      // Ctrl/Cmd + A: Select All
      else if ((e.ctrlKey || e.metaKey) && e.key === 'a') {
        e.preventDefault();
        selectAllShapes();
      }
      // Escape: Deselect
      else if (e.key === 'Escape') {
        e.preventDefault();
        clearSelection();
      }
      // Delete: Delete selected shapes
      else if (e.key === 'Delete' || e.key === 'Backspace') {
        e.preventDefault();
        deleteSelectedShapes();
      }
      // Ctrl/Cmd + Plus: Zoom In
      else if ((e.ctrlKey || e.metaKey) && (e.key === '+' || e.key === '=')) {
        e.preventDefault();
        zoomIn();
      }
      // Ctrl/Cmd + Minus: Zoom Out
      else if ((e.ctrlKey || e.metaKey) && e.key === '-') {
        e.preventDefault();
        zoomOut();
      }
      // Ctrl/Cmd + 0: Reset Zoom
      else if ((e.ctrlKey || e.metaKey) && e.key === '0') {
        e.preventDefault();
        resetZoom();
      }
      // Shift + 1: Fit to Screen
      else if (e.shiftKey && e.key === '!') {
        e.preventDefault();
        fitToScreen();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [undo, redo, selectAllShapes, deleteSelectedShapes, clearSelection, zoomIn, zoomOut, resetZoom, fitToScreen]);

  const calculateCanvasSize = () => {
    let width = windowSize.width;
    const height = windowSize.height - 64 - 56; // menu bar + toolbar height

    // on desktop (lg and up) the sidebar and props panel are permanently visible
    if (windowSize.width >= 1024) {
      width -= 280; // sidebar width
      width -= 320; // properties panel width (w-80 in tailwind = 20rem = 320px)
    }

    // on tablet/mobile we use overlays so canvas occupies full available width
    return { width: Math.max(width, 300), height: Math.max(height, 300) };
  };

  const canvasSize = calculateCanvasSize();

  const handleStartDesigning = () => {
    localStorage.setItem('designo_welcome_seen', 'true');
    setHasStarted(true);
  };

  if (isLoading && !isDevMode) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-white text-xl">Loading DESIGNO...</div>
      </div>
    );
  }

  if (!user) {
    return <Login />;
  }

  if (!hasStarted) {
    return (
      <WelcomeScreen 
        onStart={handleStartDesigning}
      />
    );
  }

  return (
    <div className="w-screen h-screen bg-designo-darker flex flex-col overflow-hidden">
      {/* Menu Bar */}
      <MenuBar onSettingsClick={() => setIsSettingsOpen(true)} />

      {/* Toolbar */}
      <Toolbar />

      {/* Main Editor */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden gap-0 relative">
        {/* Left Sidebar - Hidden on mobile, visible on lg+ */}
        <div className="hidden lg:block h-full border-r border-designo-gray">
          <Sidebar />
        </div>

        {/* Sidebar toggle for non‑desktop screens (tablet + mobile) */}
        {(isMobile || isTablet) && (
          <button
            onClick={() => setShowSidebar(!showSidebar)}
            className="absolute top-2 left-2 z-20 w-10 h-10 bg-designo-blue text-black rounded flex items-center justify-center hover:bg-designo-blue-light transition-colors lg:hidden"
            title="Layers"
          >
            ≡
          </button>
        )}

        {/* Sidebar overlay for smaller viewports */}
        {showSidebar && (isMobile || isTablet) && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-10 lg:hidden"
            onClick={() => setShowSidebar(false)}
          />
        )}
        {showSidebar && (isMobile || isTablet) && (
          <div className="absolute top-0 left-0 h-full w-72 bg-designo-dark border-r border-designo-gray z-20 lg:hidden overflow-y-auto">
            <Sidebar />
          </div>
        )}

        {/* Canvas - Full width on mobile, flex on desktop */}
        <div className="flex-1 overflow-hidden">
          <Canvas width={canvasSize.width} height={canvasSize.height} />
        </div>

        {/* Right Panels - Hidden on mobile/tablet, visible on lg+ */}
        <div className="hidden lg:flex flex-col w-80 border-l border-designo-gray">
          <PropertiesPanel />
          <CollaborationPanel />
        </div>

        {/* Properties panel toggle for tablet view (not mobile) */}
        {isTablet && (
          <button
            onClick={() => setShowPropertiesPanel(!showPropertiesPanel)}
            className="absolute top-2 right-2 z-20 w-10 h-10 bg-designo-blue text-black rounded flex items-center justify-center hover:bg-designo-blue-light transition-colors"
            title="Properties"
          >
            ⚙
          </button>
        )}

        {/* Properties panel overlay on tablet */}
        {showPropertiesPanel && isTablet && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-10"
            onClick={() => setShowPropertiesPanel(false)}
          />
        )}
        {showPropertiesPanel && isTablet && (
          <div className="absolute top-0 right-0 h-full w-80 bg-designo-dark border-l border-designo-gray z-20 overflow-y-auto">
            <PropertiesPanel />
            <CollaborationPanel />
          </div>
        )}
      </div>

      {/* Settings Panel Modal */}
      {isSettingsOpen && (
        <SettingsPanel 
          isOpen={isSettingsOpen}
          onClose={() => setIsSettingsOpen(false)}
        />
      )}

      {/* ChatBot */}
      <ChatBot isOpen={isChatbotOpen} onClose={() => setIsChatbotOpen(false)} />

      {/* ChatBot Toggle Button */}
      <button
        onClick={() => setIsChatbotOpen(!isChatbotOpen)}
        className="fixed bottom-4 left-4 lg:bottom-6 lg:left-6 w-12 h-12 lg:w-14 lg:h-14 rounded-full bg-designo-blue text-black font-bold text-lg lg:text-xl hover:bg-designo-blue-light transition-colors shadow-designo-lg z-30"
        title="Open Design Assistant"
      >
        🤖
      </button>
    </div>
  );
};

export default App;
