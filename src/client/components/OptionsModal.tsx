import React from 'react';

interface OptionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  theme: string;
  language: string;
  autoplay: boolean;
  onOptionsChange: (options: { theme: string; language: string; autoplay: boolean }) => void;
}

export function OptionsModal({
  isOpen,
  onClose,
  theme,
  language,
  autoplay,
  onOptionsChange,
}: OptionsModalProps) {
  if (!isOpen) return null;

  const handleThemeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onOptionsChange({ theme: e.target.value, language, autoplay });
  };

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onOptionsChange({ theme, language: e.target.value, autoplay });
  };

  const handleAutoplayChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onOptionsChange({ theme, language, autoplay: e.target.checked });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Options</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ×
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Theme
            </label>
            <select
              value={theme}
              onChange={handleThemeChange}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="light">Light</option>
              <option value="dark">Dark</option>
              <option value="system">System</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Language
            </label>
            <select
              value={language}
              onChange={handleLanguageChange}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="en">English</option>
              <option value="ja">Japanese</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="autoplay"
              checked={autoplay}
              onChange={handleAutoplayChange}
              className="w-4 h-4 text-blue-500 rounded focus:ring-blue-500"
            />
            <label htmlFor="autoplay" className="text-sm text-gray-700">
              Autoplay trailers
            </label>
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
