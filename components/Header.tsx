import React from 'react';
import { View } from '../types';

interface HeaderProps {
  onNavigate: (view: View) => void;
}

const Logo: React.FC = () => (
    <div className="flex items-center space-x-2">
        <div className="p-2 bg-sky-600 rounded-lg">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.636 5.636a9 9 0 0112.728 0M8.464 15.536a5 5 0 010-7.072" />
            </svg>
        </div>
        <span className="text-xl font-bold text-white">Transcriptor</span>
    </div>
);


const NavLink: React.FC<{ onClick: () => void; children: React.ReactNode }> = ({ onClick, children }) => (
  <button onClick={onClick} className="px-3 py-2 text-slate-300 hover:text-sky-400 transition-colors duration-200">
    {children}
  </button>
);

export default function Header({ onNavigate }: HeaderProps): React.ReactNode {
  return (
    <header className="bg-slate-800/50 backdrop-blur-sm sticky top-0 z-10">
      <nav className="container mx-auto px-4 md:px-8 py-3 flex justify-between items-center">
        <button onClick={() => onNavigate(View.HOME)}>
            <Logo />
        </button>
        <div className="flex items-center space-x-2">
          <NavLink onClick={() => onNavigate(View.HOME)}>Nueva</NavLink>
          <NavLink onClick={() => onNavigate(View.HISTORY)}>Historial</NavLink>
          <NavLink onClick={() => onNavigate(View.SETTINGS)}>Ajustes</NavLink>
          <NavLink onClick={() => onNavigate(View.HELP)}>Ayuda</NavLink>
        </div>
      </nav>
    </header>
  );
}