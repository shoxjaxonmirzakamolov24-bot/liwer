interface TextInputProps {
  selectedText: string;
  onTextChange: (text: string) => void;
}

export default function TextInput({ selectedText, onTextChange }: TextInputProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
      <label className="block text-sm font-semibold text-slate-900 mb-3">
        Select or Paste Textbook Passage
      </label>
      <textarea
        value={selectedText}
        onChange={(e) => onTextChange(e.target.value)}
        placeholder="Paste your textbook excerpt here. The AI will analyze only this selected text..."
        className="w-full h-48 p-4 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none font-mono text-sm text-slate-700"
      />
      <div className="mt-2 text-xs text-slate-500">
        Characters: {selectedText.length} | Words: {selectedText.trim().split(/\s+/).filter(Boolean).length}
      </div>
    </div>
  );
}