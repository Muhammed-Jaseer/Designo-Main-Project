import React, { useState } from 'react';
import { useCollaboration } from '../../hooks/useEditor';
import type { User } from '../../types/index';

const CollaborationPanel: React.FC = () => {
  const { currentUser, collaborators, isCollaborating, addCollaborator, removeCollaborator } = useCollaboration();
  const [showInvite, setShowInvite] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');

  const handleInvite = () => {
    if (inviteEmail.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inviteEmail)) {
      const newCollaborator: User = {
        id: `user_${Date.now()}`,
        name: inviteEmail.split('@')[0].charAt(0).toUpperCase() + inviteEmail.split('@')[0].slice(1),
        email: inviteEmail,
        color: ['#00d9ff', '#ff00ff', '#00ff00', '#ffff00', '#ff0099'][Math.floor(Math.random() * 5)],
        isOnline: true,
        lastSeen: new Date(),
      };
      addCollaborator(newCollaborator);
      setInviteEmail('');
      setShowInvite(false);
    }
  };

  const handleRemoveCollaborator = (id: string) => {
    removeCollaborator(id);
  };

  return (
    <div className="w-72 h-full bg-designo-dark border-l border-designo-gray flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-designo-gray">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="text-lg">👥</span>
            <h3 className="text-white font-bold">Team</h3>
          </div>
          <button
            onClick={() => setShowInvite(!showInvite)}
            className="px-2 py-1 rounded bg-designo-blue text-black text-sm font-medium hover:bg-designo-blue-light transition-colors"
            title="Invite collaborator"
          >
            +
          </button>
        </div>

        {showInvite && (
          <div className="flex gap-2 mb-4">
            <input
              type="email"
              placeholder="colleague@company.com"
              value={inviteEmail}
              onChange={(e) => setInviteEmail(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleInvite()}
              className="flex-1 bg-designo-darker border border-designo-gray rounded px-3 py-2 text-white text-sm focus:outline-none focus:border-designo-blue placeholder-gray-500"
            />
            <button
              onClick={handleInvite}
              className="px-3 py-2 rounded bg-designo-blue text-black text-sm font-medium hover:bg-designo-blue-light transition-colors"
              title="Send invitation"
            >
              ✓
            </button>
            <button
              onClick={() => setShowInvite(false)}
              className="px-3 py-2 rounded bg-designo-darker border border-designo-gray text-gray-400 hover:text-white transition-colors"
            >
              ✕
            </button>
          </div>
        )}
      </div>

      {/* Collaborators List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {/* Current User Section */}
        {currentUser && (
          <>
            <div className="text-xs text-gray-500 font-semibold uppercase tracking-wider mb-2">You</div>
            <div className="p-3 rounded bg-designo-darker border border-designo-blue border-opacity-50">
              <div className="flex items-center gap-2">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: currentUser.color }}
                >
                  <span className="text-black text-xs font-bold">
                    {currentUser.name.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-medium truncate">{currentUser.name}</p>
                  <p className="text-gray-500 text-xs truncate">{currentUser.email}</p>
                </div>
                <div className="w-2 h-2 bg-green-500 rounded-full flex-shrink-0" title="Online" />
              </div>
            </div>
          </>
        )}

        {/* Collaborators Section */}
        {collaborators.length > 0 && (
          <>
            <div className="text-xs text-gray-500 font-semibold uppercase tracking-wider mt-4 mb-2">
              Collaborators ({collaborators.length})
            </div>
            <div className="space-y-2">
              {collaborators.map((collaborator) => (
                <div
                  key={collaborator.id}
                  className="p-3 rounded bg-designo-darker hover:bg-designo-gray transition-colors group"
                >
                  <div className="flex items-center gap-2">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: collaborator.color }}
                    >
                      <span className="text-black text-xs font-bold">
                        {collaborator.name.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm font-medium truncate">{collaborator.name}</p>
                      <p className="text-gray-500 text-xs truncate">{collaborator.email}</p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <div
                        className={`w-2 h-2 rounded-full ${collaborator.isOnline ? 'bg-green-500' : 'bg-gray-500'}`}
                        title={collaborator.isOnline ? 'Online' : 'Offline'}
                      />
                      <button
                        onClick={() => handleRemoveCollaborator(collaborator.id)}
                        className="text-gray-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all text-sm"
                        title="Remove collaborator"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {collaborators.length === 0 && (
          <div className="text-center py-8">
            <p className="text-gray-500 text-sm">No collaborators yet</p>
            <p className="text-gray-600 text-xs mt-2">Invite team members to collaborate</p>
          </div>
        )}
      </div>

      {/* Status Footer */}
      <div className="p-4 border-t border-designo-gray">
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${isCollaborating ? 'bg-green-500' : 'bg-gray-500'}`} />
          <p className="text-gray-400 text-xs font-medium">
            {isCollaborating ? '✓ Collaborating' : '○ Offline'}
          </p>
        </div>
        <p className="text-gray-600 text-xs mt-2">
          {collaborators.length > 0
            ? `${collaborators.length} team member${collaborators.length !== 1 ? 's' : ''} online`
            : 'Invite collaborators to start sharing'}
        </p>
      </div>
    </div>
  );
};

export default CollaborationPanel;

