"use client";

import Image from 'next/image';
import { useState, useEffect } from 'react';

export default function Page() {
  const [showModal, setShowModal] = useState(false);
  const [progress, setProgress] = useState(0);
  const [installStep, setInstallStep] = useState<'idle' | 'installing' | 'done'>('idle');

  const handleInstallClick = () => {
    setShowModal(true);
    setInstallStep('installing');
    setProgress(0);
  };

  useEffect(() => {
    if (installStep === 'installing') {
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setInstallStep('done');
            return 100;
          }
          return prev + Math.floor(Math.random() * 15) + 5; // Random progress jumps
        });
      }, 300);
      return () => clearInterval(interval);
    }
  }, [installStep]);

  return (
    <div className="min-h-screen bg-[#1a1b26] flex justify-center items-start sm:py-8 font-sans">
      <div className="w-full max-w-[420px] bg-white min-h-screen sm:min-h-[850px] sm:rounded-[2rem] shadow-2xl relative overflow-x-hidden">
        
        <div className="absolute top-0 left-0 right-0 h-[320px] z-0 overflow-hidden sm:rounded-t-[2rem]">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/60 to-white z-10" />
          <Image 
            src="https://paramulheresnaciencia.com.br/wp-content/uploads/2025/03/Imagem-do-WhatsApp-de-2025-03-29-as-12.06.16_0b4f9658.jpg" 
            alt="Background" 
            fill 
            className="object-cover opacity-80 blur-[4px] scale-110"
            priority
          />
        </div>

        <div className="relative z-10 pt-16 px-5 flex flex-col items-center">
          
          <div className="w-[130px] h-[130px] rounded-[32px] overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.12)] mb-5 relative bg-white p-1">
            <div className="w-full h-full rounded-[28px] overflow-hidden relative">
              <Image 
                src="https://raichu-uploads.s3.amazonaws.com/logo_bet7k_TsFVnO.png" 
                alt="111A.COM Icon" 
                fill 
                className="object-cover"
              />
            </div>
          </div>

          <h1 className="text-[24px] font-bold text-[#1f2937] mb-1 tracking-tight">111A.COM</h1>
          <p className="text-[14px] text-[#6b7280] mb-8 font-medium">Verificado pelo aplicativo</p>

          <div className="flex justify-between w-full px-6 mb-8">
            <div className="flex flex-col items-center">
              <span className="text-[22px] font-bold text-[#10b981] leading-none mb-1">5</span>
              <span className="text-[13px] text-[#6b7280]">10000 reviews</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-[22px] font-bold text-[#10b981] leading-none mb-1">100K+</span>
              <span className="text-[13px] text-[#6b7280]">Baixando</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-[22px] font-bold text-[#10b981] leading-none mb-1">21+</span>
              <span className="text-[13px] text-[#6b7280]">Idade</span>
            </div>
          </div>

          <button 
            onClick={handleInstallClick}
            className="w-[90%] bg-gradient-to-r from-[#ff7b00] to-[#ffce54] text-white rounded-[16px] py-3.5 px-4 flex flex-col items-center justify-center shadow-[0_6px_20px_rgba(255,123,0,0.35)] mb-8 hover:opacity-90 active:scale-[0.98] transition-all"
          >
            <div className="flex items-center gap-2 mb-0.5">
              <div className="relative w-6 h-6">
                <Image src="https://cdn3d.iconscout.com/3d/premium/thumb/foguete-3d-icon-png-download-8446866.png" alt="Rocket Icon" fill className="object-contain" />
              </div>
              <span className="text-[20px] font-bold tracking-wide drop-shadow-sm">Instalação Rápida</span>
            </div>
            <span className="text-[13px] font-medium opacity-95 drop-shadow-sm">Baixe dentro de 15 segundos</span>
          </button>

          <div className="w-full mb-8 flex flex-col">
            <div className="flex gap-3 overflow-x-auto snap-x snap-mandatory scrollbar-hide -mx-5 px-5 pb-3">
              {/* Screenshot 1 */}
              <div className="min-w-[170px] w-[170px] h-[340px] rounded-2xl overflow-hidden relative snap-center flex-shrink-0 shadow-sm border border-gray-100">
                <Image src="https://fla-media.mundobola.com/media/2025/02/mercado7kbet.jpg" alt="Screenshot 1" fill className="object-cover" />
              </div>
              {/* Screenshot 2 */}
              <div className="min-w-[170px] w-[170px] h-[340px] rounded-2xl overflow-hidden relative snap-center flex-shrink-0 shadow-sm border border-gray-100">
                <Image src="https://s2-epocanegocios.glbimg.com/ZHGFuKL1f4BiICQXWHXXMsyqWp4=/0x0:750x421/984x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_e536e40f1baf4c1a8bf1ed12d20577fd/internal_photos/bs/2024/E/g/ESwbKaR725bxfSYnTnsQ/epoca-jogo-tigrinho.png" alt="Screenshot 2" fill className="object-cover" />
              </div>
              {/* Screenshot 3 */}
              <div className="min-w-[170px] w-[170px] h-[340px] rounded-2xl overflow-hidden relative snap-center flex-shrink-0 shadow-sm border border-gray-100">
                <Image src="https://midia.gruposinos.com.br/_midias/png/2023/09/01/fortune_ox__1_-21174652.png" alt="Screenshot 3" fill className="object-cover" />
              </div>
            </div>
          </div>

          {/* About Section */}
          <div className="w-full text-left bg-gray-50 rounded-3xl p-6 mb-8 border border-gray-100">
            <h2 className="text-[20px] font-bold text-[#1f2937] mb-3">Sobre este aplicativo</h2>
            <p className="text-[#4b5563] text-[15px] leading-relaxed">
              Jogue os melhores jogos de cassino e slots no seu celular. Ganhe prêmios incríveis e divirta-se com seus amigos.
            </p>
          </div>

        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm transition-opacity">
          <div className="bg-white rounded-[24px] p-6 w-full max-w-[320px] flex flex-col items-center shadow-2xl animate-in fade-in zoom-in duration-200">
            
            <div className="w-20 h-20 rounded-2xl overflow-hidden shadow-md mb-4 relative">
              <Image 
                src="https://raichu-uploads.s3.amazonaws.com/logo_bet7k_TsFVnO.png" 
                alt="App Icon" 
                fill 
                className="object-cover"
              />
            </div>
            
            <h3 className="text-[18px] font-bold text-gray-900 mb-1">111A.COM</h3>
            
            {installStep === 'installing' ? (
              <>
                <p className="text-[14px] text-gray-500 mb-5">Preparando instalação...</p>
                <div className="w-full bg-gray-100 rounded-full h-2.5 mb-2 overflow-hidden">
                  <div 
                    className="bg-[#10b981] h-2.5 rounded-full transition-all duration-300 ease-out" 
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
                <p className="text-[12px] text-gray-400 font-medium">{progress}% concluído</p>
              </>
            ) : (
              <>
                <p className="text-[14px] text-[#10b981] font-bold mb-4">Download Concluído! 🎉</p>
                <div className="bg-gray-50 rounded-xl p-4 mb-5 border border-gray-100 w-full">
                  <p className="text-[13px] text-gray-600 text-center leading-relaxed">
                    Para instalar o aplicativo (PWA), clique em <strong className="text-gray-900">Compartilhar</strong> no seu navegador e selecione <strong className="text-gray-900">Adicionar à Tela de Início</strong>.
                  </p>
                </div>
                <button 
                  onClick={() => setShowModal(false)}
                  className="w-full bg-gray-900 text-white rounded-xl py-3 font-bold text-[15px] hover:bg-gray-800 transition-colors"
                >
                  Entendi
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
