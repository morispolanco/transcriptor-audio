import React, { useState, useEffect } from 'react';
import { Transcription } from '../types';
import { summarizeText } from '../services/geminiService';

declare const jspdf: any;
declare const saveAs: any;

interface TranscriptionViewProps {
  transcription: Transcription;
  onUpdate: (transcription: Transcription) => void;
}

const ExportButton: React.FC<{ icon: string; text: string; onClick: () => void }> = ({ icon, text, onClick }) => (
    <button onClick={onClick} className="flex items-center space-x-2 bg-slate-700 hover:bg-slate-600 text-slate-200 font-semibold py-2 px-4 rounded-lg transition-colors duration-200">
        <i className={`fa-solid ${icon}`}></i>
        <span>{text}</span>
    </button>
);

export default function TranscriptionView({ transcription, onUpdate }: TranscriptionViewProps): React.ReactNode {
  const [editedTranscript, setEditedTranscript] = useState(transcription.transcript);
  const [isSaved, setIsSaved] = useState(true);
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [summaryError, setSummaryError] = useState<string | null>(null);

  useEffect(() => {
    setEditedTranscript(transcription.transcript);
    setIsSaved(true);
  }, [transcription]);

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setEditedTranscript(e.target.value);
    setIsSaved(false);
  };

  const handleSave = () => {
    onUpdate({ ...transcription, transcript: editedTranscript });
    setIsSaved(true);
  };

  const handleExportTXT = () => {
    const blob = new Blob([editedTranscript], { type: "text/plain;charset=utf-8" });
    saveAs(blob, `${transcription.source.title}.txt`);
  };

  const handleExportPDF = () => {
    const { jsPDF } = jspdf;
    const doc = new jsPDF();

    doc.setFont("Helvetica");
    doc.setFontSize(18);
    doc.text(transcription.source.title, 15, 20);
    
    doc.setFontSize(11);
    const splitText = doc.splitTextToSize(editedTranscript, 180);
    doc.text(splitText, 15, 30);
    
    doc.save(`${transcription.source.title}.pdf`);
  };

  const handleGenerateSummary = async () => {
    setIsSummarizing(true);
    setSummaryError(null);
    try {
        const summary = await summarizeText(editedTranscript);
        onUpdate({ ...transcription, transcript: editedTranscript, summary });
        if (!isSaved) {
          setIsSaved(true);
        }
    } catch (err) {
        setSummaryError(err instanceof Error ? err.message : 'Ocurrió un error desconocido.');
    } finally {
        setIsSummarizing(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-slate-800 rounded-xl shadow-lg p-6 md:p-8 flex flex-col md:flex-row gap-6 md:gap-8">
        <div className="md:w-1/3 flex-shrink-0">
          <img src={transcription.source.thumbnail} alt={transcription.source.title} className="rounded-lg w-full aspect-video object-cover" />
          <h2 className="text-xl font-bold mt-4 text-white">{transcription.source.title}</h2>
          <p className="text-sm text-slate-400 mt-1">
            Transcrito el: {new Date(transcription.createdAt).toLocaleString('es-ES')}
          </p>
          {transcription.source.url && (
            <a href={transcription.source.url} target="_blank" rel="noopener noreferrer" className="inline-block mt-3 text-sky-400 hover:text-sky-300 text-sm">
                Ver en YouTube <i className="fa-solid fa-arrow-up-right-from-square text-xs ml-1"></i>
            </a>
          )}
          
          <div className="mt-6 border-t border-slate-700 pt-6">
            <h3 className="text-lg font-semibold mb-3 text-white">Exportar</h3>
            <div className="flex flex-col sm:flex-row md:flex-col gap-3">
              <ExportButton icon="fa-file-lines" text="Texto (.txt)" onClick={handleExportTXT} />
              <ExportButton icon="fa-file-pdf" text="PDF (.pdf)" onClick={handleExportPDF} />
            </div>
          </div>
          
          <div className="mt-6 border-t border-slate-700 pt-6">
            <h3 className="text-lg font-semibold mb-3 text-white">Resumen con IA</h3>
            {transcription.summary && (
              <div className="bg-slate-900/50 p-4 rounded-lg text-slate-300 text-sm leading-relaxed mb-4 whitespace-pre-wrap">
                {transcription.summary}
              </div>
            )}
            <button 
              onClick={handleGenerateSummary}
              disabled={isSummarizing}
              className="w-full flex items-center justify-center space-x-2 bg-sky-600 hover:bg-sky-500 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200 disabled:bg-slate-600 disabled:cursor-not-allowed"
            >
              {isSummarizing ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Generando...</span>
                </>
              ) : (
                <>
                  <i className="fa-solid fa-wand-magic-sparkles"></i>
                  <span>{transcription.summary ? 'Regenerar Resumen' : 'Generar Resumen'}</span>
                </>
              )}
            </button>
            {summaryError && (
                <p className="text-red-400 text-sm mt-2">{summaryError}</p>
            )}
          </div>

        </div>
        <div className="md:w-2/3 flex flex-col">
            <div className="flex justify-between items-center mb-2">
                <h3 className="text-lg font-semibold text-white">Transcripción Editable</h3>
                <button 
                    onClick={handleSave}
                    disabled={isSaved}
                    className="px-4 py-2 text-sm font-semibold rounded-lg transition-colors duration-200 bg-emerald-600 hover:bg-emerald-500 text-white disabled:bg-slate-600 disabled:cursor-not-allowed"
                >
                    {isSaved ? (<><i className="fa-solid fa-check mr-2"></i>Guardado</>) : (<><i className="fa-solid fa-save mr-2"></i>Guardar Cambios</>)}
                </button>
            </div>
            <textarea
                value={editedTranscript}
                onChange={handleTextChange}
                className="w-full h-full min-h-[50vh] flex-grow bg-slate-900 border-2 border-slate-700 rounded-lg p-4 text-slate-300 text-base leading-relaxed focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition"
                placeholder="La transcripción aparecerá aquí..."
            />
        </div>
      </div>
    </div>
  );
}