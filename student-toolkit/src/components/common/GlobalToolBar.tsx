import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  Heart,
  Save,
  History,
  Share2,
  Download,
  Bookmark,
  Check,
  X,
  FileText,
  Copy,
  QrCode,
  Sparkles,
  Layers,
} from 'lucide-react';

export interface GlobalToolBarProps {
  toolId: string;
  toolName: string;
  category: string;
  currentOutput?: any;
}

export const GlobalToolBar: React.FC<GlobalToolBarProps> = ({
  toolId,
  toolName,
  category,
  currentOutput,
}) => {
  const {
    isFavorite,
    toggleFavorite,
    saveToolResult,
    addHistoryEntry,
    addDownload,
    addBookmark,
    user,
  } = useAuth();

  const [copied, setCopied] = useState(false);
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [saveTitle, setSaveTitle] = useState('');
  const [saveNotes, setSaveNotes] = useState('');
  const [bookmarked, setBookmarked] = useState(() =>
    user ? user.bookmarks.some((b) => b.url.includes(toolId)) : false
  );

  const favorited = isFavorite(toolId);

  // Tool-specific history items
  const toolHistory = user
    ? user.history.filter((h) => h.toolId === toolId || h.toolName === toolName)
    : [];

  const handleToggleFavorite = () => {
    toggleFavorite(toolId);
  };

  const handleSaveResultSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!saveTitle.trim()) return;

    const snippetText =
      typeof currentOutput === 'string'
        ? currentOutput.slice(0, 100)
        : JSON.stringify(currentOutput || {}).slice(0, 100);

    saveToolResult({
      toolId,
      toolName,
      title: saveTitle,
      snippet: snippetText || 'Saved calculation/generation result',
      fullContent: { output: currentOutput, notes: saveNotes },
    });

    addHistoryEntry({
      toolId,
      toolName,
      category,
      summary: `Saved: "${saveTitle}"`,
      data: currentOutput,
    });

    setShowSaveModal(false);
    setSaveTitle('');
    setSaveNotes('');
  };

  const handleCopyLink = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = (format: 'txt' | 'json' | 'csv') => {
    const content =
      typeof currentOutput === 'string'
        ? currentOutput
        : JSON.stringify(currentOutput || { toolName, date: new Date().toISOString() }, null, 2);

    let mimeType = 'text/plain';
    let ext = 'txt';

    if (format === 'json') {
      mimeType = 'application/json';
      ext = 'json';
    } else if (format === 'csv') {
      mimeType = 'text/csv';
      ext = 'csv';
    }

    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const fileName = `${toolId}-export-${Date.now()}.${ext}`;

    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    addDownload({
      fileName,
      fileType: ext.toUpperCase(),
      fileSize: `${(blob.size / 1024).toFixed(1)} KB`,
      toolId,
      toolName,
    });
  };

  const handleToggleBookmark = () => {
    if (!bookmarked) {
      addBookmark({
        title: toolName,
        url: window.location.pathname,
        type: 'tool',
      });
      setBookmarked(true);
    } else {
      setBookmarked(false);
    }
  };

  return (
    <>
      {/* Action Bar Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm text-xs font-semibold">
        <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
          <Sparkles className="w-4 h-4 text-blue-500" />
          <span>Universal Tool Actions:</span>
        </div>

        <div className="flex items-center flex-wrap gap-2">
          {/* Favorite Button */}
          <button
            onClick={handleToggleFavorite}
            className={`px-3 py-1.5 rounded-xl border transition flex items-center gap-1.5 ${
              favorited
                ? 'bg-rose-50 dark:bg-rose-950/60 border-rose-200 dark:border-rose-800 text-rose-600 dark:text-rose-400 font-bold'
                : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100'
            }`}
            title="Favorite Tool"
          >
            <Heart className={`w-3.5 h-3.5 ${favorited ? 'fill-rose-500 text-rose-500' : ''}`} />
            <span>{favorited ? 'Favorited' : 'Favorite'}</span>
          </button>

          {/* Save Result Button */}
          <button
            onClick={() => setShowSaveModal(true)}
            className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 transition flex items-center gap-1.5"
            title="Save Result to Dashboard"
          >
            <Save className="w-3.5 h-3.5 text-blue-500" />
            <span>Save Result</span>
          </button>

          {/* History Button */}
          <button
            onClick={() => setShowHistoryModal(true)}
            className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 transition flex items-center gap-1.5"
            title="View Tool History"
          >
            <History className="w-3.5 h-3.5 text-amber-500" />
            <span>History ({toolHistory.length})</span>
          </button>

          {/* Share Button */}
          <button
            onClick={() => setShowShareModal(true)}
            className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 transition flex items-center gap-1.5"
            title="Share Tool or Result"
          >
            <Share2 className="w-3.5 h-3.5 text-indigo-500" />
            <span>Share</span>
          </button>

          {/* Quick Download Button Dropdown */}
          <div className="relative group">
            <button
              onClick={() => handleDownload('txt')}
              className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 transition flex items-center gap-1.5"
              title="Download Result"
            >
              <Download className="w-3.5 h-3.5 text-emerald-500" />
              <span>Export</span>
            </button>
            <div className="absolute right-0 top-full mt-1 hidden group-hover:flex flex-col bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-1 shadow-xl z-20 min-w-[120px]">
              <button
                onClick={() => handleDownload('txt')}
                className="px-3 py-1.5 text-left rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Text File (.txt)
              </button>
              <button
                onClick={() => handleDownload('json')}
                className="px-3 py-1.5 text-left rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                JSON Data (.json)
              </button>
              <button
                onClick={() => handleDownload('csv')}
                className="px-3 py-1.5 text-left rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                CSV Table (.csv)
              </button>
            </div>
          </div>

          {/* Bookmark Button */}
          <button
            onClick={handleToggleBookmark}
            className={`p-1.5 rounded-xl border transition ${
              bookmarked
                ? 'bg-amber-50 dark:bg-amber-950/60 border-amber-300 text-amber-600'
                : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500 hover:text-slate-900'
            }`}
            title="Bookmark Tool"
          >
            <Bookmark className={`w-3.5 h-3.5 ${bookmarked ? 'fill-amber-500' : ''}`} />
          </button>
        </div>
      </div>

      {/* Save Modal */}
      {showSaveModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Save className="w-4 h-4 text-blue-600" /> Save Result to Dashboard
              </h3>
              <button onClick={() => setShowSaveModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveResultSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Title / Label</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Physics Final Exam Revision Notes"
                  value={saveTitle}
                  onChange={(e) => setSaveTitle(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-900 dark:text-slate-100"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Optional Notes</label>
                <textarea
                  rows={2}
                  placeholder="Add custom notes or context..."
                  value={saveNotes}
                  onChange={(e) => setSaveNotes(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-900 dark:text-slate-100"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowSaveModal(false)}
                  className="flex-1 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-blue-600 text-white hover:bg-blue-700 text-xs font-bold transition"
                >
                  Save Result
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* History Modal */}
      {showHistoryModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-4 max-h-[80vh] flex flex-col">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <History className="w-4 h-4 text-amber-500" /> {toolName} Run History
              </h3>
              <button onClick={() => setShowHistoryModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-2 pr-1">
              {toolHistory.length > 0 ? (
                toolHistory.map((item) => (
                  <div key={item.id} className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200/60 dark:border-slate-800/60 space-y-1">
                    <div className="flex items-center justify-between text-[10px] text-slate-500 font-mono">
                      <span>{new Date(item.timestamp).toLocaleString()}</span>
                      <span className="uppercase font-bold text-blue-600">{item.category}</span>
                    </div>
                    <p className="text-xs font-bold text-slate-800 dark:text-slate-200">{item.summary}</p>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-slate-400 text-xs italic">
                  No previous runs recorded for this tool yet.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Share Modal */}
      {showShareModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Share2 className="w-4 h-4 text-indigo-500" /> Share {toolName}
              </h3>
              <button onClick={() => setShowShareModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
                <span className="text-xs font-mono text-slate-600 dark:text-slate-400 truncate">{window.location.href}</span>
                <button
                  onClick={handleCopyLink}
                  className="px-3 py-1.5 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700 transition shrink-0 flex items-center gap-1"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-800/80 text-center space-y-2">
                <QrCode className="w-12 h-12 text-slate-700 dark:text-slate-300 mx-auto" />
                <span className="text-xs font-bold text-slate-600 dark:text-slate-400 block">QR Code Link Shareable</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
