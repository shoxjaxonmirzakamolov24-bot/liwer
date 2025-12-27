import { useState, useEffect } from 'react';
import { BookOpen, Loader2, Copy, Trash2, Menu, X } from 'lucide-react';
import { supabase, type Interaction } from './lib/supabase';
import TextInput from './components/TextInput';
import ActionButtons from './components/ActionButtons';
import ResponseDisplay from './components/ResponseDisplay';
import History from './components/History';
import AuthPanel from './components/AuthPanel';

function App() {
  const [selectedText, setSelectedText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [currentResponse, setCurrentResponse] = useState<Record<string, unknown> | null>(null);
  const [currentInteractionType, setCurrentInteractionType] = useState<string | null>(null);
  const [interactions, setInteractions] = useState<Interaction[]>([]);
  const [user, setUser] = useState<{ id: string; email?: string } | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user ? { id: user.id, email: user.email } : null);
    };

    checkAuth();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ? { id: session.user.id, email: session.user.email } : null);
    });

    return () => subscription?.unsubscribe();
  }, []);

  useEffect(() => {
    if (user) {
      loadInteractions();
    }
  }, [user]);

  const loadInteractions = async () => {
    if (!user) return;
    const { data, error } = await supabase
      .from('interactions')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(20);

    if (error) {
      console.error('Error loading interactions:', error);
    } else {
      setInteractions(data || []);
    }
  };

  const callEdgeFunction = async (interactionType: 'explain' | 'clinical' | 'quiz' | 'summary') => {
    if (!selectedText.trim()) {
      setError('Please select or paste some text first.');
      return;
    }

    if (!user) {
      setError('Please log in to use LIVING BOOK.');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/process-text-${interactionType}`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ text: selectedText }),
        }
      );

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const result = await response.json();
      setCurrentResponse(result);
      setCurrentInteractionType(interactionType);

      const { error: dbError } = await supabase.from('interactions').insert({
        user_id: user.id,
        selected_text: selectedText,
        interaction_type: interactionType,
        ai_response: result,
      });

      if (dbError) console.error('Error saving interaction:', dbError);
      else loadInteractions();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      console.error('Error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleHistorySelect = (interaction: Interaction) => {
    setSelectedText(interaction.selected_text);
    setCurrentResponse(interaction.ai_response);
    setCurrentInteractionType(interaction.interaction_type);
  };

  const handleDeleteInteraction = async (id: string) => {
    const { error } = await supabase.from('interactions').delete().eq('id', id);
    if (error) {
      console.error('Error deleting interaction:', error);
    } else {
      loadInteractions();
      if (interactions.find(i => i.id === id)?.id === interactions[0]?.id) {
        setCurrentResponse(null);
      }
    }
  };

  if (!user) {
    return <AuthPanel />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="flex h-screen overflow-hidden">
        <aside
          className={`${
            sidebarOpen ? 'w-64' : 'w-0'
          } bg-white border-r border-slate-200 transition-all duration-300 overflow-hidden flex flex-col`}
        >
          <div className="p-6 border-b border-slate-200">
            <div className="flex items-center gap-3 mb-4">
              <BookOpen className="w-6 h-6 text-blue-600" />
              <h1 className="text-xl font-bold text-slate-900">LIVING BOOK</h1>
            </div>
            <p className="text-xs text-slate-500">AI-Assisted Learning Platform</p>
          </div>

          <div className="flex-1 overflow-y-auto">
            <History interactions={interactions} onSelect={handleHistorySelect} onDelete={handleDeleteInteraction} />
          </div>

          <div className="p-4 border-t border-slate-200">
            <button
              onClick={() => supabase.auth.signOut()}
              className="w-full px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 rounded transition"
            >
              Sign Out ({user.email?.split('@')[0]})
            </button>
          </div>
        </aside>

        <main className="flex-1 flex flex-col overflow-hidden">
          <div className="flex items-center justify-between p-4 bg-white border-b border-slate-200">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-slate-100 rounded transition"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <h2 className="text-lg font-semibold text-slate-900">Medical Education Assistant</h2>
            <div className="w-10" />
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            <div className="max-w-4xl mx-auto space-y-6">
              <TextInput selectedText={selectedText} onTextChange={setSelectedText} />

              <ActionButtons
                isLoading={isLoading}
                onExplain={() => callEdgeFunction('explain')}
                onClinical={() => callEdgeFunction('clinical')}
                onQuiz={() => callEdgeFunction('quiz')}
                onSummary={() => callEdgeFunction('summary')}
              />

              {error && (
                <div className="p-4 bg-red-50 border border-red-200 rounded text-red-700 text-sm">
                  {error}
                </div>
              )}

              {isLoading && (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="w-6 h-6 animate-spin text-blue-600" />
                </div>
              )}

              {currentResponse && !isLoading && (
                <ResponseDisplay
                  response={currentResponse}
                  interactionType={currentInteractionType}
                  onCopy={() => {
                    navigator.clipboard.writeText(JSON.stringify(currentResponse, null, 2));
                  }}
                />
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;