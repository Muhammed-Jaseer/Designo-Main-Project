import React, { useState } from 'react';
import { useEditorStore } from '../../context/editorStore';
import { signOut } from 'firebase/auth';
import { auth } from '../../config/firebase';
import { downloadJSON } from '../../utils/canvas';

interface MenuBarProps {
  onSettingsClick: () => void;
}

interface MenuItem {
  label: string;
  shortcut?: string;
  action?: () => void;
}

const MenuBar: React.FC<MenuBarProps> = ({ onSettingsClick }) => {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [showShortcuts, setShowShortcuts] = useState(false);
  
  const {
    undo,
    redo,
    clearSelection,
    selectAllShapes,
    deleteSelectedShapes,
    zoomIn,
    zoomOut,
    resetZoom,
    fitToScreen,
    currentPage,
  } = useEditorStore((state) => ({
    undo: state.undo,
    redo: state.redo,
    clearSelection: state.clearSelection,
    selectAllShapes: state.selectAllShapes,
    deleteSelectedShapes: state.deleteSelectedShapes,
    zoomIn: state.zoomIn,
    zoomOut: state.zoomOut,
    resetZoom: state.resetZoom,
    fitToScreen: state.fitToScreen,
    currentPage: state.currentPage,
  }));

  const handleExport = () => {
    if (currentPage) {
      downloadJSON(currentPage, `design_${new Date().toISOString().split('T')[0]}.json`);
    }
    setOpenMenu(null);
  };

  const handleNewProject = () => {
    if (confirm('Create a new project? Unsaved changes will be lost.')) {
      localStorage.removeItem('designo_current_project');
      window.location.reload();
    }
  };

  const handleSave = () => {
    if (currentPage) {
      localStorage.setItem('designo_current_project', JSON.stringify(currentPage));
      alert('Project saved to browser storage');
    }
    setOpenMenu(null);
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      // The auth state change will be handled by the listener in App.tsx
    } catch (error) {
      console.error('Error signing out:', error);
    }
    setOpenMenu(null);
  };

  const menus = [
    {
      label: 'File',
      key: 'file',
      items: [
        { label: 'New Project', shortcut: 'Ctrl+N', action: handleNewProject },
        { label: 'Save', shortcut: 'Ctrl+S', action: handleSave },
        { label: 'Export Design', action: handleExport },
        { label: 'Separator' },
        { label: 'Logout', action: handleLogout },
        { label: 'Exit', shortcut: 'Ctrl+Q', action: () => window.close() },
      ],
    },
    {
      label: 'Edit',
      key: 'edit',
      items: [
        { label: 'Undo', shortcut: 'Ctrl+Z', action: undo },
        { label: 'Redo', shortcut: 'Ctrl+Shift+Z', action: redo },
        { label: 'Separator' },
        { label: 'Select All', shortcut: 'Ctrl+A', action: selectAllShapes },
        { label: 'Deselect', shortcut: 'Escape', action: clearSelection },
        { label: 'Delete', shortcut: 'Delete', action: deleteSelectedShapes },
      ],
    },
    {
      label: 'View',
      key: 'view',
      items: [
        { label: 'Zoom In', shortcut: 'Ctrl+Plus', action: zoomIn },
        { label: 'Zoom Out', shortcut: 'Ctrl+Minus', action: zoomOut },
        { label: 'Reset Zoom', shortcut: 'Ctrl+0', action: resetZoom },
        { label: 'Fit to Screen', shortcut: 'Shift+1', action: fitToScreen },
      ],
    },
    {
      label: 'Help',
      key: 'help',
      items: [
        { label: 'Keyboard Shortcuts', shortcut: '?', action: () => setShowShortcuts(true) },
        { label: 'About DESIGNO', action: () => alert('DESIGNO v1.0.0\nProfessional Design & Prototyping Tool\n\nA modern collaborative design tool built with React, TypeScript, and Tailwind CSS') },
      ],
    },
  ];

  const shortcuts = [
    { action: 'Undo', key: 'Ctrl+Z' },
    { action: 'Redo', key: 'Ctrl+Shift+Z' },
    { action: 'Select All', key: 'Ctrl+A' },
    { action: 'Delete Selected', key: 'Delete' },
    { action: 'Deselect', key: 'Escape' },
    { action: 'Zoom In', key: 'Ctrl+Plus' },
    { action: 'Zoom Out', key: 'Ctrl+Minus' },
    { action: 'Reset Zoom', key: 'Ctrl+0' },
    { action: 'Fit to Screen', key: 'Shift+1' },
  ];

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const renderMenuItems = () => (
    <>
      {menus.map((menu) => (
        <div key={menu.key} className="relative">
          <button
            onClick={() => setOpenMenu(openMenu === menu.key ? null : menu.key)}
            className="px-3 py-1 text-sm text-gray-400 hover:text-white transition-colors"
          >
            {menu.label}
          </button>

          {openMenu === menu.key && (
            <div className="absolute top-full left-0 mt-1 bg-designo-dark border border-designo-gray rounded shadow-designo-lg min-w-48 py-1 z-50">
              {menu.items.map((item: MenuItem, idx: number) =>
                item.label === 'Separator' ? (
                  <div key={`sep-${idx}`} className="h-px bg-designo-gray my-1" />
                ) : (
                  <button
                    key={item.label}
                    onClick={() => {
                      if (item.action) item.action();
                      setOpenMenu(null);
                      setMobileMenuOpen(false);
                    }}
                    className="w-full px-4 py-2 text-sm text-gray-400 hover:text-white hover:bg-designo-gray transition-colors text-left flex items-center justify-between"
                  >
                    <span>{item.label}</span>
                    {item.shortcut && (
                      <span className="text-xs text-gray-600">{item.shortcut}</span>
                    )}
                  </button>
                )
              )}
            </div>
          )}
        </div>
      ))}
    </>
  );

  return (
    <div className="w-full bg-designo-black border-b border-designo-gray flex items-center px-4 py-2 relative">
      {/* Desktop menu */}
      <div className="hidden sm:flex gap-0">
        {renderMenuItems()}
      </div>

      {/* Mobile hamburger */}
      <button
        className="sm:hidden px-2 py-1 text-gray-400 hover:text-white"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        aria-label="Menu"
      >
        ☰
      </button>

      {/* Mobile menu overlay */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-designo-dark border-t border-designo-gray z-40">
          <div className="flex flex-col">
            {renderMenuItems()}
          </div>
        </div>
      )}

      <div className="flex-1" />

      <button
        onClick={onSettingsClick}
        className="px-3 py-1 text-gray-400 hover:text-designo-blue transition-colors rounded hover:bg-designo-gray"
        title="Settings"
      >
        ⚙️
      </button>

      {/* Keyboard Shortcuts Dialog */}
      {showShortcuts && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-designo-dark rounded-lg border border-designo-blue p-6 max-w-md max-h-96 overflow-y-auto shadow-designo-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-bold text-lg flex items-center gap-2">
                ⌨️ Keyboard Shortcuts
              </h3>
              <button
                onClick={() => setShowShortcuts(false)}
                className="text-gray-400 hover:text-white transition-colors text-xl"
              >
                ✕
              </button>
            </div>
            
            <div className="space-y-2">
              {shortcuts.map((shortcut, idx) => (
                <div key={idx} className="flex items-center justify-between p-2 bg-designo-darker rounded text-sm">
                  <span className="text-gray-400">{shortcut.action}</span>
                  <code className="text-designo-blue font-mono text-xs px-2 py-1 bg-designo-black rounded border border-designo-gray">
                    {shortcut.key}
                  </code>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MenuBar;
