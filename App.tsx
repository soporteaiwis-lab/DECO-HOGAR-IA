import React, { useState } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { Editor } from './components/Editor';
import { AppState } from './types';
import { Sparkles, Home, Camera } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<AppState>(AppState.LANDING);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [uploadedMimeType, setUploadedMimeType] = useState<string>('image/jpeg');

  const handleImageSelected = (base64: string, mimeType: string) => {
    setUploadedImage(base64);
    setUploadedMimeType(mimeType);
    setView(AppState.EDITOR);
  };

  const handleReset = () => {
    setUploadedImage(null);
    setView(AppState.UPLOAD);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Header currentView={view} onNavigate={setView} />
      
      <main className="flex-grow">
        {view === AppState.LANDING && (
          <div className="relative overflow-hidden pt-16 pb-32">
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
               <div className="absolute -top-[30%] -right-[10%] w-[50%] h-[70%] bg-purple-100 rounded-full blur-3xl opacity-50"></div>
               <div className="absolute top-[20%] -left-[10%] w-[40%] h-[60%] bg-teal-100 rounded-full blur-3xl opacity-50"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-white shadow-sm border border-indigo-100 mb-8 animate-fade-in-up">
                <Sparkles className="w-4 h-4 text-indigo-600 mr-2" />
                <span className="text-sm font-medium text-slate-600">Impulsado por Google Gemini 2.5</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight mb-6">
                Rediseña tu hogar <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-teal-500">
                  con Inteligencia Artificial
                </span>
              </h1>
              
              <p className="mt-4 max-w-2xl mx-auto text-xl text-slate-600 mb-10">
                Sube una foto de tu habitación y transfórmala al instante. Experimenta con estilos, cambia muebles y visualiza el hogar de tus sueños en segundos.
              </p>
              
              <div className="flex justify-center gap-4">
                <button 
                  onClick={() => setView(AppState.UPLOAD)}
                  className="px-8 py-4 bg-indigo-600 text-white rounded-xl font-bold text-lg shadow-lg hover:bg-indigo-700 hover:shadow-xl hover:-translate-y-1 transition-all duration-200 flex items-center"
                >
                  <Camera className="w-5 h-5 mr-2" />
                  Comenzar a Diseñar
                </button>
              </div>

              {/* Feature Grid */}
              <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
                {[
                  {
                    icon: <Camera className="w-6 h-6 text-indigo-600" />,
                    title: "Sube tu Foto",
                    desc: "Toma una foto de tu dormitorio, sala o cocina actual."
                  },
                  {
                    icon: <Sparkles className="w-6 h-6 text-purple-600" />,
                    title: "Describe tu Visión",
                    desc: "Dile a la IA: 'Estilo nórdico con sofá verde' o 'Más luz natural'."
                  },
                  {
                    icon: <Home className="w-6 h-6 text-teal-600" />,
                    title: "Transformación Instantánea",
                    desc: "Obtén renders fotorrealistas con tus nuevas ideas aplicadas."
                  }
                ].map((feature, idx) => (
                  <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:border-indigo-100 transition-colors">
                    <div className="w-12 h-12 bg-slate-50 rounded-lg flex items-center justify-center mb-4">
                      {feature.icon}
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">{feature.title}</h3>
                    <p className="text-slate-600">{feature.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {view === AppState.UPLOAD && (
          <div className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8 flex flex-col items-center justify-center min-h-[60vh]">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Comencemos con una foto</h2>
              <p className="text-slate-600">Sube una imagen clara de la habitación que quieres decorar.</p>
            </div>
            <ImageUploader onImageSelected={handleImageSelected} />
            <button 
              onClick={() => setView(AppState.LANDING)}
              className="mt-8 text-slate-500 hover:text-slate-800 font-medium"
            >
              Cancelar y volver
            </button>
          </div>
        )}

        {view === AppState.EDITOR && uploadedImage && (
          <Editor 
            originalImage={uploadedImage} 
            mimeType={uploadedMimeType}
            onReset={handleReset} 
          />
        )}
      </main>

      <footer className="bg-white border-t border-slate-200 py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-400 text-sm">
          <p>© {new Date().getFullYear()} DecoraIA. Designed with Gemini AI.</p>
          <p className="mt-2">Simulación de diseño de interiores. Los resultados pueden variar.</p>
          <div className="mt-4 flex justify-center space-x-4">
             <a href="https://www.simpledata.cl" target="_blank" rel="noreferrer" className="hover:text-indigo-600 transition-colors">SimpleData</a>
             <span>|</span>
             <a href="https://www.aiwis.cl" target="_blank" rel="noreferrer" className="hover:text-indigo-600 transition-colors">Aiwis</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;