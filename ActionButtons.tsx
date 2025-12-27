import { BookMarked, Stethoscope, HelpCircle, LayoutGrid } from 'lucide-react';

interface ActionButtonsProps {
  isLoading: boolean;
  onExplain: () => void;
  onClinical: () => void;
  onQuiz: () => void;
  onSummary: () => void;
}

export default function ActionButtons({
  isLoading,
  onExplain,
  onClinical,
  onQuiz,
  onSummary,
}: ActionButtonsProps) {
  const buttons = [
    {
      icon: BookMarked,
      label: 'Explain',
      description: 'Simplify the text',
      onClick: onExplain,
      color: 'blue',
    },
    {
      icon: Stethoscope,
      label: 'Clinical',
      description: 'Real-world example',
      onClick: onClinical,
      color: 'green',
    },
    {
      icon: HelpCircle,
      label: 'Quiz',
      description: 'Exam question',
      onClick: onQuiz,
      color: 'amber',
    },
    {
      icon: LayoutGrid,
      label: 'Summary',
      description: 'Structured overview',
      onClick: onSummary,
      color: 'purple',
    },
  ];

  const colorClasses = {
    blue: 'hover:bg-blue-50 border-blue-200 text-blue-700',
    green: 'hover:bg-green-50 border-green-200 text-green-700',
    amber: 'hover:bg-amber-50 border-amber-200 text-amber-700',
    purple: 'hover:bg-purple-50 border-purple-200 text-purple-700',
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {buttons.map((btn) => {
        const Icon = btn.icon;
        return (
          <button
            key={btn.label}
            onClick={btn.onClick}
            disabled={isLoading}
            className={`p-4 rounded-lg border-2 transition-all ${
              colorClasses[btn.color as keyof typeof colorClasses]
            } ${isLoading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
          >
            <Icon className="w-6 h-6 mx-auto mb-2" />
            <div className="font-semibold text-sm">{btn.label}</div>
            <div className="text-xs opacity-75">{btn.description}</div>
          </button>
        );
      })}
    </div>
  );
}