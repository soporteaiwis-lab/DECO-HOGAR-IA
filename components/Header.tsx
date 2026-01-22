import React from 'react';
import { Sofa, Layout, ArrowLeft } from 'lucide-react';
import { AppState } from '../types';

interface HeaderProps {
  currentView: AppState;
  onNavigate: (view: AppState) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentView, onNavigate }) => {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div 
            className="flex items-center cursor-pointer group" 
            onClick={() => onNavigate(AppState.LANDING)}
          >
            <div className="bg-indigo-600 p-2 rounded-lg group-hover:bg-indigo-700 transition-colors">
              <Sofa className="h-6 w-6 text-white" />
            </div>
            <span className="ml-3 text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-teal-500">
              DecoraIA
            </span>
          </div>

          <nav className="flex items-center gap-4">
            {currentView !== AppState.LANDING && (
              <button 
                onClick={() => onNavigate(AppState.LANDING)}
                className="text-sm font-medium text-slate-500 hover:text-indigo-600 flex items-center"
              >
                <ArrowLeft className="w-4 h-4 mr-1" />
                Inicio
              </button>
            )}
            {/* Additional Nav items could go here */}
          </nav>
        </div>
      </div>
    </header>
  );
};