'use client';

import { useState } from 'react';

const styles = ['minimal', 'gradient', 'dark', 'tech', 'news', 'mood'];

export default function Home() {
  const [title, setTitle] = useState('Your Amazing Blog Title');
  const [selectedStyle, setSelectedStyle] = useState('minimal');
  const [isEnhancing, setIsEnhancing] = useState(false);

  const imageUrl = `/api/og?title=${encodeURIComponent(title)}&style=${selectedStyle}`;

  const handleEnhance = async () => {
    setIsEnhancing(true);
    try {
      const res = await fetch('/api/enhance-title', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, language: 'en' }),
      });
      const { enhanced } = await res.json();
      setTitle(enhanced);
    } catch (error) {
      console.error('Enhancement failed:', error);
    } finally {
      setIsEnhancing(false);
    }
  };

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = 'thumbnail.png';
    link.click();
  };

  return (
    <main className="min-h-screen bg-gray-100 dark:bg-gray-900 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8 text-gray-900 dark:text-white">
          ThumbAI - AI Thumbnail Generator
        </h1>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Left Panel: Input */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Title
              </label>
              <textarea
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                rows={3}
              />
            </div>

            <button
              onClick={handleEnhance}
              disabled={isEnhancing}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-4 rounded-md transition disabled:opacity-50"
            >
              {isEnhancing ? 'Enhancing...' : '✨ AI Enhance Title'}
            </button>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Style
              </label>
              <div className="grid grid-cols-2 gap-2">
                {styles.map((style) => (
                  <button
                    key={style}
                    onClick={() => setSelectedStyle(style)}
                    className={`px-4 py-2 rounded-md font-medium capitalize transition ${
                      selectedStyle === style
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                    }`}
                  >
                    {style}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleDownload}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded-md transition"
            >
              📥 Download PNG
            </button>
          </div>

          {/* Right Panel: Preview */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
              Preview
            </h2>
            <div className="border-2 border-gray-300 dark:border-gray-600 rounded-lg overflow-hidden">
              <img
                src={imageUrl}
                alt="Thumbnail preview"
                className="w-full"
              />
            </div>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
              1200 x 630 (OG Image Format)
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
