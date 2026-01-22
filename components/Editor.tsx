import React, { useState, useRef, useEffect } from 'react';
import { Download, RefreshCw, Wand2, ArrowRight, Check } from 'lucide-react';
import { generateInteriorDesign } from '../services/geminiService';
import { Button } from './Button';
import { InteriorStyle } from '../types';

interface EditorProps {
  originalImage: string;
  mimeType: string;
  onReset: () => void;
}

export const Editor: React.FC<EditorProps> = ({ originalImage, mimeType, onReset }) => {
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [selectedStyle, setSelectedStyle] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const handleGenerate = async () => {
    if (!prompt && !selectedStyle) {
      setError("Por favor describe lo que quieres cambiar o selecciona un estilo.");
      return;
    }

    setIsGenerating(true);
    setError(null);

    try {
      // Construct a rich prompt combining user input and selected style
      let fullPrompt = "";
      if (selectedStyle) {
        fullPrompt += `Estilo: ${selectedStyle}. `;
      }
      if (prompt) {
        fullPrompt += `Instrucciones detalladas: ${prompt}`;
      }

      const result = await generateInteriorDesign(originalImage, mimeType, fullPrompt);
      setGeneratedImage(result);
      
      // Smooth scroll to result
      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 100);

    } catch (err: any) {
      setError(err.message || "Ocurrió un error al generar el diseño. Intenta nuevamente.");
    } finally {
      setIsGenerating(false);
    }
  };

  const downloadImage = () => {
    if (!generatedImage) return;
    const link = document.createElement('a');
    link.href = generatedImage;
    link.download = `decoraia-design-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        
        {/* Left Column: Input & Original */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
             <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
               <h3 className="font-semibold text-slate-800 flex items-center">
                 <span className="w-2 h-2 rounded-full bg-slate-400 mr-2"></span>
                 Imagen Original
               </h3>
               <button onClick={onReset} className="text-xs text-indigo-600 font-medium hover:underline">
                 Cambiar foto
               </button>
             </div>
             <div className="relative aspect-video bg-slate-100 flex items-center justify-center overflow-hidden">
               <img 
                 src={originalImage} 
                 alt="Original" 
                 className="w-full h-full object-contain"
               />
             </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Elige un estilo (Opcional)
              </label>
              <div className="flex flex-wrap gap-2">
                {Object.values(InteriorStyle).map((style) => (
                  <button
                    key={style}
                    onClick={() => setSelectedStyle(style === selectedStyle ? '' : style)}
                    className={`px-3 py-1.5 text-sm rounded-full border transition-all ${
                      selectedStyle === style
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                        : 'bg-white text-slate-600 border-slate-300 hover:border-indigo-400'
                    }`}
                  >
                    {style}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Describe tus cambios
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Ej: Pinta las paredes de azul marino, añade una alfombra persa y cambia el sofá por uno de cuero marrón..."
                className="w-full h-32 p-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-none text-slate-800 placeholder:text-slate-400"
              />
            </div>

            {error && (
              <div className="p-3 bg-red-50 text-red-700 text-sm rounded-lg border border-red-100">
                {error}
              </div>
            )}

            <Button 
              onClick={handleGenerate} 
              isLoading={isGenerating} 
              className="w-full py-3 text-lg"
              icon={<Wand2 className="w-5 h-5" />}
            >
              {isGenerating ? 'Diseñando...' : 'Generar Transformación'}
            </Button>
          </div>
        </div>

        {/* Right Column: Result */}
        <div className="space-y-6" ref={resultRef}>
          {generatedImage ? (
             <div className="bg-white rounded-2xl shadow-lg border border-indigo-100 overflow-hidden ring-1 ring-indigo-500/20">
              <div className="p-4 border-b border-indigo-50 flex justify-between items-center bg-gradient-to-r from-indigo-50 to-white">
                <h3 className="font-bold text-indigo-900 flex items-center">
                  <span className="w-2 h-2 rounded-full bg-indigo-500 mr-2"></span>
                  Resultado Mágico
                </h3>
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm" onClick={() => setGeneratedImage(null)} className="text-xs px-2 py-1 h-8">
                    <RefreshCw className="w-3 h-3 mr-1" />
                    Reintentar
                  </Button>
                  <Button variant="secondary" onClick={downloadImage} className="text-xs px-3 py-1 h-8">
                    <Download className="w-3 h-3 mr-1" />
                    Guardar
                  </Button>
                </div>
              </div>
              <div className="relative aspect-video bg-slate-900 flex items-center justify-center">
                <img 
                  src={generatedImage} 
                  alt="Generada" 
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="p-4 bg-slate-50 border-t border-slate-100 text-sm text-slate-600">
                <p className="font-medium text-slate-800 mb-1">Instrucción utilizada:</p>
                <p className="italic">"{selectedStyle ? `Estilo ${selectedStyle}. ` : ''}{prompt}"</p>
              </div>
           </div>
          ) : (
            <div className="h-full min-h-[400px] flex flex-col items-center justify-center bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 text-slate-400 p-8 text-center">
              {isGenerating ? (
                <div className="space-y-4 animate-pulse">
                  <div className="w-16 h-16 bg-indigo-200 rounded-full mx-auto"></div>
                  <p className="text-indigo-600 font-medium">La IA está redecorando tu espacio...</p>
                  <p className="text-sm">Esto puede tomar unos segundos.</p>
                </div>
              ) : (
                <>
                  <div className="bg-white p-4 rounded-full shadow-sm mb-4">
                    <ArrowRight className="w-8 h-8 text-slate-300" />
                  </div>
                  <h3 className="text-lg font-medium text-slate-600">Tu diseño aparecerá aquí</h3>
                  <p className="max-w-xs mt-2 text-sm">
                    Configura tus preferencias a la izquierda y presiona "Generar Transformación" para ver la magia.
                  </p>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};