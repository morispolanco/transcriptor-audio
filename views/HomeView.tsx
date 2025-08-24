import React, { useState, useRef } from 'react';
import { Transcription, ProcessState, SourceInfo } from '../types';
import { transcribeAudio } from '../services/geminiService';

interface HomeViewProps {
  onTranscriptionStart: (transcription: Transcription) => void;
}

const Loader: React.FC<{text: string}> = ({ text }) => (
    <div className="flex flex-col items-center justify-center space-y-4 p-8">
        <svg className="animate-spin h-8 w-8 text-sky-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <p className="text-lg text-slate-300">{text}</p>
    </div>
);

const FileUpload: React.FC<{ onFileSelect: (file: File) => void }> = ({ onFileSelect }) => {
    const [isDragging, setIsDragging] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);

    const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => { e.preventDefault(); e.stopPropagation(); setIsDragging(true); };
    const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => { e.preventDefault(); e.stopPropagation(); setIsDragging(false); };
    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => { e.preventDefault(); e.stopPropagation(); };
    
    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            onFileSelect(e.dataTransfer.files[0]);
            e.dataTransfer.clearData();
        }
    };
    
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            onFileSelect(e.target.files[0]);
        }
    };
    
    const handleClick = () => {
        inputRef.current?.click();
    };

    return (
        <div 
            onDragEnter={handleDragEnter} 
            onDragLeave={handleDragLeave}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            onClick={handleClick}
            className={`w-full border-2 border-dashed rounded-xl p-8 sm:p-12 text-center cursor-pointer transition-colors duration-300
                ${isDragging ? 'border-sky-500 bg-slate-800/50' : 'border-slate-700 hover:border-slate-500 bg-slate-800'}`}
        >
            <input 
                ref={inputRef}
                type="file"
                onChange={handleChange}
                accept="audio/*"
                className="hidden"
            />
            <div className="flex flex-col items-center justify-center space-y-4 text-slate-400 pointer-events-none">
                <i className="fa-solid fa-cloud-arrow-up text-5xl text-slate-500"></i>
                <p className="text-lg font-semibold">
                    Arrastra y suelta un archivo de audio aquí
                </p>
                <p>o</p>
                <p className="bg-slate-700 text-slate-200 font-bold py-2 px-4 rounded-lg">
                    Selecciona un archivo
                </p>
                <p className="text-sm text-slate-500 mt-2">MP3, WAV, M4A, etc.</p>
            </div>
        </div>
    );
};

export default function HomeView({ onTranscriptionStart }: HomeViewProps): React.ReactNode {
  const [status, setStatus] = useState<ProcessState>(ProcessState.IDLE);
  const [error, setError] = useState<string | null>(null);

  const handleFileUpload = async (file: File) => {
    if (!file) {
        setError("No se seleccionó ningún archivo.");
        return;
    }
    if (!file.type.startsWith('audio/')) {
        setError("Por favor, sube un archivo de audio válido (ej. MP3, WAV, WEBM).");
        setStatus(ProcessState.ERROR);
        return;
    }
    
    setError(null);
    setStatus(ProcessState.TRANSCRIBING);

    const fileSourceInfo: SourceInfo = {
        id: crypto.randomUUID(),
        title: file.name,
        thumbnail: `https://placehold.co/480x270/0f172a/94a3b8?text=${encodeURIComponent('Audio')}`,
        duration: 'N/A'
    };

    try {
        const transcript = await transcribeAudio(file);
        const newTranscription: Transcription = {
            id: crypto.randomUUID(),
            source: fileSourceInfo,
            transcript,
            createdAt: new Date().toISOString(),
        };
        setStatus(ProcessState.DONE);
        onTranscriptionStart(newTranscription);
    } catch (err) {
        setError(err instanceof Error ? err.message : 'Ocurrió un error desconocido durante la transcripción.');
        setStatus(ProcessState.ERROR);
    }
  };

  const handleReset = () => {
    setStatus(ProcessState.IDLE);
    setError(null);
  };

  const isLoading = status === ProcessState.TRANSCRIBING;

  const renderContent = () => {
    if (isLoading) {
      return <Loader text="Transcribiendo audio con IA..." />;
    }
    
    return (
      <>
        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-2">
          Transforma audio en texto
        </h1>
        <p className="text-lg text-slate-400 mb-8">
          Sube un archivo de audio para obtener una transcripción real generada por IA.
        </p>
        <div className="w-full">
            <FileUpload onFileSelect={handleFileUpload} />
        </div>
      </>
    );
  };
  
  return (
    <div className="flex flex-col items-center justify-center text-center">
      <div className="max-w-3xl w-full">
        {renderContent()}
        {status === ProcessState.ERROR && error && (
          <div className="mt-4 bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg text-left" role="alert">
            <div className="flex justify-between items-center">
                <div>
                    <strong className="font-bold">Error: </strong>
                    <span className="block sm:inline">{error}</span>
                </div>
                <button onClick={handleReset} className="ml-4 px-3 py-1 text-sm bg-red-700 hover:bg-red-600 rounded">Intentar de nuevo</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}