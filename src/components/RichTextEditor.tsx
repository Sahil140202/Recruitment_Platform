'use client';

import React, { useState, useEffect } from 'react';

type RichTextEditorProps = {
  value: string;
  onChange: (content: string) => void;
};

const RichTextEditor: React.FC<RichTextEditorProps> = ({ value, onChange }) => {
  const [showPreview, setShowPreview] = useState(false);
  
  // Handle input changes
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onChange(e.target.value);
  };

  // Toggle between edit and preview modes
  const togglePreview = () => {
    setShowPreview(!showPreview);
  };

  return (
    <div className="bg-white border border-gray-300 rounded-md">
      {/* Simple toolbar */}
      <div className="flex items-center justify-between p-2 border-b border-gray-300">
        <div className="flex space-x-2">
          <button
            type="button"
            onClick={() => onChange(value + '<strong>Bold</strong>')}
            className="px-2 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded"
            title="Bold"
          >
            B
          </button>
          <button
            type="button"
            onClick={() => onChange(value + '<em>Italic</em>')}
            className="px-2 py-1 text-sm italic bg-gray-100 hover:bg-gray-200 rounded"
            title="Italic"
          >
            I
          </button>
          <button
            type="button"
            onClick={() => onChange(value + '<ul><li>List item</li></ul>')}
            className="px-2 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded"
            title="Bullet List"
          >
            • List
          </button>
        </div>
        <button
          type="button"
          onClick={togglePreview}
          className="px-3 py-1 text-sm bg-blue-100 hover:bg-blue-200 text-blue-700 rounded"
        >
          {showPreview ? 'Edit' : 'Preview'}
        </button>
      </div>

      {/* Editor area */}
      {showPreview ? (
        <div 
          className="p-3 min-h-[200px]"
          dangerouslySetInnerHTML={{ __html: value }}
        />
      ) : (
        <textarea
          value={value}
          onChange={handleChange}
          className="w-full p-3 min-h-[200px] focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter HTML content here..."
        />
      )}

      {/* Simple HTML tips */}
      {!showPreview && (
        <div className="px-3 py-2 text-xs text-gray-500 border-t border-gray-300">
          Tips: Use &lt;h1&gt;, &lt;h2&gt;, &lt;p&gt;, &lt;strong&gt;, &lt;em&gt;, &lt;ul&gt;, &lt;li&gt; for formatting
        </div>
      )}
    </div>
  );
};

export default RichTextEditor;