import { Copy } from 'lucide-react';

interface ResponseDisplayProps {
  response: Record<string, unknown>;
  interactionType: string | null;
  onCopy: () => void;
}

export default function ResponseDisplay({ response, interactionType, onCopy }: ResponseDisplayProps) {
  const renderExplain = () => (
    <div className="space-y-4">
      <div>
        <h4 className="font-semibold text-slate-900 mb-2">Simplified Explanation</h4>
        <p className="text-slate-700 leading-relaxed">{response.simplified_explanation as string}</p>
      </div>

      {Array.isArray(response.key_terms) && response.key_terms.length > 0 && (
        <div>
          <h4 className="font-semibold text-slate-900 mb-2">Key Medical Terms</h4>
          <div className="space-y-2">
            {(response.key_terms as Array<{ term: string; definition: string }>).map((item, idx) => (
              <div key={idx} className="bg-blue-50 p-3 rounded border-l-4 border-blue-500">
                <span className="font-semibold text-blue-900">{item.term}:</span>
                <span className="text-slate-700 ml-2">{item.definition}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {response.learning_objective && (
        <div>
          <h4 className="font-semibold text-slate-900 mb-2">Learning Objective</h4>
          <div className="bg-green-50 p-4 rounded border-l-4 border-green-500 text-slate-700">
            {response.learning_objective as string}
          </div>
        </div>
      )}
    </div>
  );

  const renderClinical = () => (
    <div className="space-y-4">
      <div>
        <h4 className="font-semibold text-slate-900 mb-2">Clinical Scenario</h4>
        <div className="bg-green-50 p-4 rounded border-l-4 border-green-500">
          <p className="text-slate-700 leading-relaxed">{response.clinical_scenario as string}</p>
        </div>
      </div>

      {response.how_it_relates && (
        <div>
          <h4 className="font-semibold text-slate-900 mb-2">How It Relates to the Text</h4>
          <p className="text-slate-700 leading-relaxed">{response.how_it_relates as string}</p>
        </div>
      )}
    </div>
  );

  const renderQuiz = () => (
    <div className="space-y-4">
      <div>
        <h4 className="font-semibold text-slate-900 mb-3">{response.question as string}</h4>
        <div className="space-y-2">
          {Array.isArray(response.options) && (response.options as string[]).map((option, idx) => (
            <div
              key={idx}
              className={`p-3 rounded border-2 ${
                option.startsWith(response.correct_answer as string)
                  ? 'border-green-500 bg-green-50'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              {option}
            </div>
          ))}
        </div>
      </div>

      {response.explanation && (
        <div className="bg-amber-50 p-4 rounded border-l-4 border-amber-500">
          <h4 className="font-semibold text-slate-900 mb-2">Explanation</h4>
          <p className="text-slate-700">{response.explanation as string}</p>
        </div>
      )}
    </div>
  );

  const renderSummary = () => (
    <div className="space-y-4">
      {response.summary_type === 'table' && (
        <div className="overflow-x-auto">
          <div className="bg-slate-50 p-4 rounded border border-slate-200">
            <pre className="text-xs text-slate-700 whitespace-pre-wrap font-mono">
              {response.content as string}
            </pre>
          </div>
        </div>
      )}

      {response.summary_type === 'bullets' && (
        <div className="space-y-2">
          {typeof response.content === 'string' &&
            (response.content as string).split('\n').map((bullet, idx) => (
              bullet.trim() && (
                <div key={idx} className="flex gap-3">
                  <span className="text-blue-600 font-bold">•</span>
                  <span className="text-slate-700">{bullet.trim()}</span>
                </div>
              )
            ))}
        </div>
      )}
    </div>
  );

  const renderContent = () => {
    switch (interactionType) {
      case 'explain':
        return renderExplain();
      case 'clinical':
        return renderClinical();
      case 'quiz':
        return renderQuiz();
      case 'summary':
        return renderSummary();
      default:
        return <pre className="text-xs text-slate-600">{JSON.stringify(response, null, 2)}</pre>;
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-slate-900">
          {interactionType?.charAt(0).toUpperCase()}
          {interactionType?.slice(1)} Response
        </h3>
        <button
          onClick={onCopy}
          className="p-2 hover:bg-slate-100 rounded transition text-slate-600"
          title="Copy to clipboard"
        >
          <Copy className="w-5 h-5" />
        </button>
      </div>

      <div className="text-slate-700">{renderContent()}</div>
    </div>
  );
}