import React from 'react';

interface WelcomeScreenProps {
  onStart: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
  const features = [
    { icon: '🎨', title: 'Design Tools', desc: 'Professional shape and drawing tools' },
    { icon: '👥', title: 'Collaborate', desc: 'Work with team members in real-time' },
    { icon: '🤖', title: 'AI Assistant', desc: 'Build designs with natural language' },
    { icon: '📦', title: 'Layers', desc: 'Organize and manage design elements' },
    { icon: '⚙️', title: 'Properties', desc: 'Full control over shape properties' },
    { icon: '💾', title: 'Export', desc: 'Save and export your designs' },
  ];

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-designo-darker via-designo-dark to-designo-darker flex flex-col items-center justify-center z-40">
      {/* Logo and Header */}
      <div className="text-center mb-12">
        <div className="text-6xl font-bold mb-4">
           <span className="text-white">DES</span>
           <span className="text-designo-blue">IGNO</span>
        </div>
        <p className="text-gray-400 text-lg">Professional Design & Prototyping Platform</p>
        <p className="text-gray-500 text-sm mt-2">v1.0.0 • Enterprise Edition</p>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-12 w-full max-w-4xl px-8">
        {features.map((feature, idx) => (
          <div
            key={idx}
            className="p-4 rounded-lg bg-designo-darker border border-designo-gray hover:border-designo-blue transition-colors text-center"
          >
            <div className="text-3xl mb-2">{feature.icon}</div>
            <h3 className="text-white font-semibold text-sm mb-1">{feature.title}</h3>
            <p className="text-gray-500 text-xs">{feature.desc}</p>
          </div>
        ))}
      </div>

      {/* CTA Button */}
       <button
         onClick={onStart}
         className="px-8 py-3 rounded-lg bg-designo-blue text-black font-bold text-lg hover:bg-designo-blue-light transition-colors shadow-designo-lg"
       >
        Start Designing
      </button>

      {/* Footer */}
      <div className="absolute bottom-6 text-center text-gray-500 text-xs">
         <p>© 2026 DESIGNO. All rights reserved.</p>
        <p className="mt-1">Built for professional designers and teams</p>
      </div>
    </div>
  );
};

export default WelcomeScreen;
