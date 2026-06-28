import { Volume2, VolumeX, ExternalLink } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { VIDEO_URL, VIDEO_FALLBACK_URL } from "../data";

export default function VideoPlayer() {
  const [isMuted, setIsMuted] = useState(true);
  const [videoError, setVideoError] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Force play on mount to support all autoplay contexts
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        // Autoplay policy fallback
      });
    }
  }, []);

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
  };

  return (
    <div 
      className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-dark-900 border border-gold-500/10 rounded-2xl p-6 md:p-8 premium-glow"
      id="procedure-video-block"
    >
      {/* Video Display Column (7 cols) */}
      <div className="md:col-span-7 relative w-full aspect-[16/10] bg-black rounded-xl overflow-hidden group border border-gold-300/10">
        {!videoError ? (
          <>
            <video
              ref={videoRef}
              src={VIDEO_URL}
              className="w-full h-full object-cover"
              loop
              muted={isMuted}
              autoPlay
              playsInline
              onError={() => setVideoError(true)}
              onClick={toggleMute}
            />
            
            {/* Elegant Overlay sound controls */}
            <div 
              className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30 flex flex-col justify-end p-4 cursor-pointer"
              onClick={toggleMute}
            >
              {/* Bottom tag with Audio Toggle Button */}
              <div className="flex items-center justify-between w-full">
                <div className="text-left text-white">
                  <p className="text-xs font-medium font-sans text-white/90">Procedimento em andamento</p>
                  <p className="text-[11px] text-gold-400 font-light">
                    {isMuted ? "Vídeo sem som • Toque para escutar" : "Áudio ativado"}
                  </p>
                </div>

                {/* Symmetrical Sound Control Icon */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleMute();
                  }}
                  className="w-11 h-11 flex items-center justify-center rounded-full bg-gold-400 hover:bg-gold-300 text-dark-950 transition-all transform hover:scale-105 active:scale-95 cursor-pointer shadow-lg shadow-gold-500/20"
                  id="btn-toggle-video-mute"
                  title={isMuted ? "Ativar som" : "Desativar som"}
                >
                  {isMuted ? (
                    <VolumeX className="w-4 h-4 text-black" />
                  ) : (
                    <Volume2 className="w-4 h-4 text-black animate-pulse" />
                  )}
                </button>
              </div>
            </div>
          </>
        ) : (
          /* Error/Fallback display to guarantee video viewability */
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-dark-800 to-dark-950">
            <div className="w-16 h-16 rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center mb-4">
              <Volume2 className="w-6 h-6 text-gold-300 fill-gold-300/20" />
            </div>
            <h4 className="text-white font-display font-medium text-lg mb-2">Procedimento Exclusivo</h4>
            <p className="text-white/60 text-xs max-w-sm mb-5">
              Não conseguimos reproduzir o vídeo diretamente no seu navegador. Clique no botão abaixo para assistir o procedimento completo na plataforma de origem.
            </p>
            <a
              href={VIDEO_FALLBACK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 bg-gold-400 hover:bg-gold-300 text-dark-950 font-semibold text-xs rounded-full uppercase tracking-widest transition-all flex items-center gap-2 cursor-pointer shadow-md"
              id="fallback-video-btn"
            >
              <span>Assistir Procedimento</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        )}
      </div>

      {/* Narrative Description Column (5 cols) */}
      <div className="md:col-span-5 flex flex-col justify-center text-left space-y-4">
        <div className="h-0.5 w-12 bg-gold-400" />
        <h3 className="text-lg md:text-xl font-serif text-gold-100 italic leading-relaxed">
          &ldquo;Descubra como a beleza pode ser realçada com técnica, sensibilidade e propósito.&rdquo;
        </h3>
        <p className="text-sm text-gold-200/80 leading-relaxed font-sans font-light">
          Resultados naturais e verdadeiramente transformadores. Acompanhe a delicadeza e a experiência de ser cuidada por quem entende que sua beleza é única, e merece atenção especial.
        </p>
        <div className="pt-2">
          <span className="text-xs font-semibold tracking-wider text-gold-400 font-display flex items-center gap-1.5 uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse" /> Sensibilidade & Técnica Avançada
          </span>
        </div>
      </div>
    </div>
  );
}
