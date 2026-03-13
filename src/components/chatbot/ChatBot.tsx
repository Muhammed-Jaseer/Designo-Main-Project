import React, { useState, useRef, useEffect } from 'react';
import type { ChatMessage } from '../../types/index';
import { useEditorStore } from '../../context/editorStore';
import { 
  parseDesignPrompt, 
  generateShapesFromDesign, 
  generateCreatedDescription 
} from '../../utils/designBuilder';

interface ChatBotProps {
  isOpen: boolean;
  onClose: () => void;
}

const ChatBot: React.FC<ChatBotProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Hello! I\'m your design assistant. Describe what you want to create and I\'ll build it for you! Try saying something like "Create a button and a text field" or "Design a login card"',
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const currentPage = useEditorStore((state) => state.currentPage);
  const addShape = useEditorStore((state) => state.addShape);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    // Add user message
    const userMessage: ChatMessage = {
      id: `msg_${Date.now()}`,
      role: 'user',
      content: inputValue,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    const prompt = inputValue;
    setInputValue('');
    setIsLoading(true);

    // Simulate processing time
    setTimeout(() => {
      // Parse the design prompt
      const design = parseDesignPrompt(prompt);
      
      // Generate shapes from the parsed design
      const shapes = generateShapesFromDesign(design, 100);
      
      // Add shapes to the canvas
      if (currentPage) {
        shapes.forEach((shape) => {
          addShape(shape);
        });
      }

      // Generate confirmation message
      const confirmationMessage = generateCreatedDescription(design.elements);

      const assistantMessage: ChatMessage = {
        id: `msg_${Date.now()}_ai`,
        role: 'assistant',
        content: confirmationMessage,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
      setIsLoading(false);
    }, 800);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-4 right-4 w-11/12 max-w-sm sm:max-w-md h-[80vh] bg-designo-dark border border-designo-blue rounded-lg shadow-designo-lg flex flex-col z-40">
      {/* Header */}
      <div className="p-4 border-b border-designo-gray flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xl">🤖</span>
          <h3 className="text-white font-bold">Design Assistant</h3>
        </div>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-white transition-colors"
        >
          ✕
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((message, idx) => (
          <div key={message.id}>
            <div
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs px-3 py-2 rounded-lg ${
                    message.role === 'user'
                      ? 'bg-designo-blue text-black'
                      : 'bg-designo-gray text-gray-100'
                }`}
              >
                <p className="text-sm">{message.content}</p>
                <span className="text-xs opacity-70 mt-1 block">
                  {message.timestamp.toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </span>
              </div>
            </div>
            
            {/* Show quick suggestions after first message */}
            {idx === 0 && messages.length === 1 && (
              <div className="mt-3 space-y-2">
                <p className="text-xs text-gray-500 px-2">Try examples:</p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setInputValue('Create a login form with username and password fields')}
                    className="text-xs px-2 py-1 rounded bg-designo-darker hover:bg-designo-gray text-gray-300 hover:text-white transition-colors border border-designo-gray"
                  >
                    Login Form
                  </button>
                  <button
                    onClick={() => setInputValue('Design a card with title and description')}
                    className="text-xs px-2 py-1 rounded bg-designo-darker hover:bg-designo-gray text-gray-300 hover:text-white transition-colors border border-designo-gray"
                  >
                    Card Design
                  </button>
                  <button
                    onClick={() => setInputValue('Create a navigation bar with buttons')}
                    className="text-xs px-2 py-1 rounded bg-designo-darker hover:bg-designo-gray text-gray-300 hover:text-white transition-colors border border-designo-gray"
                  >
                    Navigation Bar
                  </button>
                  <button
                    onClick={() => setInputValue('Design a hero section with heading and button')}
                    className="text-xs px-2 py-1 rounded bg-designo-darker hover:bg-designo-gray text-gray-300 hover:text-white transition-colors border border-designo-gray"
                  >
                    Hero Section
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
        {isLoading && (
            <div className="flex justify-start">
            <div className="bg-designo-gray text-gray-100 px-3 py-2 rounded-lg">
              <div className="flex gap-1">
                <span className="animate-pulse">●</span>
                <span className="animate-pulse" style={{ animationDelay: '0.1s' }}>
                  ●
                </span>
                <span className="animate-pulse" style={{ animationDelay: '0.2s' }}>
                  ●
                </span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-designo-gray">
        <div className="flex gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSendMessage();
              }
            }}
            placeholder="Describe a design..."
            className="flex-1 bg-designo-darker border border-designo-gray rounded px-3 py-2 text-white text-sm focus:outline-none focus:border-designo-blue"
            disabled={isLoading}
          />
          <button
            onClick={handleSendMessage}
            disabled={isLoading || !inputValue.trim()}
            className="px-3 py-2 rounded bg-designo-blue text-black font-medium hover:bg-designo-blue-light disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            title="Send"
          >
            ↑
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatBot;
