
import React, { useState, useCallback } from 'react';
import { View, Transcription } from './types';
import useLocalStorage from './hooks/useLocalStorage';

import Header from './components/Header';
import HomeView from './views/HomeView';
import TranscriptionView from './views/TranscriptionView';
import HistoryView from './views/HistoryView';
import SettingsView from './views/SettingsView';
import HelpView from './views/HelpView';

export default function App(): React.ReactNode {
  const [currentView, setCurrentView] = useState<View>(View.HOME);
  const [history, setHistory] = useLocalStorage<Transcription[]>('transcriptionHistory', []);
  const [activeTranscription, setActiveTranscription] = useState<Transcription | null>(null);

  const handleNavigate = (view: View) => {
    setCurrentView(view);
  };

  const startNewTranscription = useCallback((transcription: Transcription) => {
    const updatedHistory = [transcription, ...history];
    setHistory(updatedHistory);
    setActiveTranscription(transcription);
    setCurrentView(View.TRANSCRIPTION);
  }, [history, setHistory]);
  
  const viewTranscription = useCallback((transcription: Transcription) => {
    setActiveTranscription(transcription);
    setCurrentView(View.TRANSCRIPTION);
  }, []);

  const updateTranscription = useCallback((updatedTranscription: Transcription) => {
    const newHistory = history.map(t => 
      t.id === updatedTranscription.id ? updatedTranscription : t
    );
    setHistory(newHistory);
    setActiveTranscription(updatedTranscription);
  }, [history, setHistory]);

  const deleteTranscription = useCallback((transcriptionId: string) => {
    const newHistory = history.filter(t => t.id !== transcriptionId);
    setHistory(newHistory);
    if(activeTranscription?.id === transcriptionId) {
        setActiveTranscription(null);
        setCurrentView(View.HISTORY);
    }
  }, [history, setHistory, activeTranscription]);


  const renderView = () => {
    switch (currentView) {
      case View.HOME:
        return <HomeView onTranscriptionStart={startNewTranscription} />;
      case View.TRANSCRIPTION:
        return activeTranscription ? <TranscriptionView transcription={activeTranscription} onUpdate={updateTranscription} /> : <HistoryView history={history} onView={viewTranscription} onDelete={deleteTranscription} />;
      case View.HISTORY:
        return <HistoryView history={history} onView={viewTranscription} onDelete={deleteTranscription} />;
      case View.SETTINGS:
        return <SettingsView />;
      case View.HELP:
        return <HelpView />;
      default:
        return <HomeView onTranscriptionStart={startNewTranscription} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 flex flex-col">
      <Header onNavigate={handleNavigate} />
      <main className="flex-grow container mx-auto p-4 md:p-8">
        {renderView()}
      </main>
      <footer className="text-center p-4 text-slate-500 text-sm">
        <p>&copy; 2024 Transcriptor de YouTube. Creado con IA.</p>
      </footer>
    </div>
  );
}
