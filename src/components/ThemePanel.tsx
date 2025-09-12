// src/components/ThemePanel.tsx

import { RiCloseLine, RiCheckLine } from 'react-icons/ri';

// Define the type for a single theme object
export interface Theme {
  name: string;
  style: string;
}

// Define the types for the component's props
 interface ThemePanelProps {
  isOpen: boolean;
  onClose: () => void;
  selectedTheme: Theme;
  onSelectTheme: (theme: Theme) => void;
}

// For better type safety, we'll specify that 'themes' is an array of 'Theme' objects
const themes: Theme[] = [
  { name: 'Default', style: 'bg-black' },
  { name: 'Dotted Grid', style: 'bg-white bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]' },
  { name: 'Music', style: 'bg-gradient-to-br from-orange-400 to-rose-500' },
  { name: 'Ocean', style: 'bg-gradient-to-b from-cyan-400 to-blue-600' },
  { name: 'Alice', style: 'bg-gradient-to-br from-teal-100 to-emerald-200' },
  { name: 'Twilight', style: 'bg-gradient-to-br from-indigo-500 via-purple-600 to-blue-700' },
  { name: 'Ember', style: 'bg-gradient-to-b from-gray-900 to-orange-700' },
  { name: 'Monochrome', style: 'bg-gradient-to-r from-gray-300 to-gray-50' },
  { name: 'Skyfall', style: 'bg-gradient-to-b from-blue-300 to-sky-500' },
];

// --- FIX IS HERE ---
// Apply the ThemePanelProps interface to the destructured props object
export default function ThemePanel({ 
  isOpen, 
  onClose, 
  selectedTheme, 
  onSelectTheme 
}: ThemePanelProps) {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex" aria-modal="true">
      {/* Background Overlay */}
      <div 
        className="fixed inset-0 bg-black/30 backdrop-blur-sm" 
        onClick={onClose}
      ></div>

      {/* Side Panel */}
      <div className="relative flex flex-col w-full max-w-sm p-5 bg-white shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b">
          <h2 className="text-lg font-semibold text-gray-800">Choose a Theme</h2>
          <button
            onClick={onClose}
            className="p-1 text-gray-500 rounded-full hover:bg-gray-200 hover:text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            aria-label="Close theme panel"
          >
            <RiCloseLine size={24} />
          </button>
        </div>

        {/* Theme Grid */}
        <div className="flex-1 mt-6 overflow-y-auto">
          <div className="grid grid-cols-3 gap-4">
            {themes.map((theme) => (
              <div key={theme.name} className="relative">
                <button
                  onClick={() => onSelectTheme(theme)}
                  className={`w-full h-32 rounded-lg cursor-pointer transition-transform duration-200 hover:scale-105 border-2 ${
                    selectedTheme.name === theme.name ? 'border-indigo-600' : 'border-transparent'
                  } ${theme.style}`}
                  aria-label={`Select ${theme.name} theme`}
                >
                  {/* Checkmark for selected theme */}
                  {selectedTheme.name === theme.name && (
                    <div className="absolute top-1.5 right-1.5 flex items-center justify-center w-6 h-6 bg-indigo-600 rounded-full text-white">
                      <RiCheckLine size={18} />
                    </div>
                  )}
                </button>
                <p className="mt-2 text-sm text-center text-gray-600">{theme.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}