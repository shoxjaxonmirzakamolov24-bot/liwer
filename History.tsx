import { Trash2, BookMarked, Stethoscope, HelpCircle, LayoutGrid } from 'lucide-react';
import type { Interaction } from '../lib/supabase';

interface HistoryProps {
  interactions: Interaction[];
  onSelect: (interaction: Interaction) => void;
  onDelete: (id: string) => void;
}

export default function History({ interactions, onSelect, onDelete }: HistoryProps) {
  const getIcon = (type: string) => {
    const iconMap: Record<string, typeof BookMarked> = {
      explain: BookMarked,
      clinical: Stethoscope,
      quiz: HelpCircle,
      summary: LayoutGrid,
    };
    return iconMap[type] || BookMarked;
  };

  const getColor = (type: string) => {
    const colorMap: Record<string, string> = {
      explain: 'text-blue-600',
      clinical: 'text-green-600',
      quiz: 'text-amber-600',
      summary: 'text-purple-600',
    };
    return colorMap[type] || 'text-slate-600';
  };

  return (
    <div className="p-4">
      <h3 className="text-sm font-semibold text-slate-900 mb-3">Recent Interactions</h3>

      {interactions.length === 0 ? (
        <p className="text-xs text-slate-500">No interactions yet</p>
      ) : (
        <div className="space-y-2">
          {interactions.map((interaction) => {
            const Icon = getIcon(interaction.interaction_type);
            const truncatedText = interaction.selected_text.substring(0, 50) + '...';

            return (
              <div key={interaction.id} className="group">
                <button
                  onClick={() => onSelect(interaction)}
                  className="w-full text-left p-2 rounded hover:bg-slate-100 transition"
                >
                  <div className="flex items-start gap-2">
                    <Icon className={`w-4 h-4 mt-1 flex-shrink-0 ${getColor(interaction.interaction_type)}`} />
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-medium text-slate-700 capitalize">
                        {interaction.interaction_type}
                      </div>
                      <div className="text-xs text-slate-500 truncate">{truncatedText}</div>
                      <div className="text-xs text-slate-400 mt-1">
                        {new Date(interaction.created_at).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                </button>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete(interaction.id);
                  }}
                  className="absolute right-2 top-2 opacity-0 group-hover:opacity-100 p-1 hover:bg-red-50 rounded transition"
                  title="Delete"
                >
                  <Trash2 className="w-4 h-4 text-red-600" />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}