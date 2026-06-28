import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect } from "react";

interface LightboxProps {
  images: string[];
  currentIndex: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export default function Lightbox({
  images,
  currentIndex,
  onClose,
  onPrev,
  onNext,
}: LightboxProps) {
  useEffect(() => {
    if (currentIndex === null) return;
    
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [currentIndex, onClose, onPrev, onNext]);

  if (currentIndex === null) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm transition-opacity duration-300"
      onClick={onClose}
      id="lightbox-container"
    >
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-50 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
        title="Fechar"
        id="btn-close-lightbox"
      >
        <X className="w-6 h-6" />
      </button>

      {/* Navigation buttons */}
      {images.length > 1 && (
        <>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onPrev();
            }}
            className="absolute left-4 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer hidden md:flex items-center justify-center"
            title="Anterior"
            id="btn-prev-lightbox"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          
          <button
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
            className="absolute right-4 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer hidden md:flex items-center justify-center"
            title="Próxima"
            id="btn-next-lightbox"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </>
      )}

      {/* Main image container */}
      <div 
        className="relative max-w-[92vw] max-h-[85vh] flex flex-col items-center justify-center"
        onClick={(e) => e.stopPropagation()}
        id="lightbox-image-wrapper"
      >
        <img
          src={images[currentIndex]}
          alt={`Resultado ${currentIndex + 1}`}
          className="max-w-full max-h-[80vh] rounded-lg object-contain select-none shadow-2xl border border-white/10"
          referrerPolicy="no-referrer"
        />
        
        {/* Mobile Swipe / Quick Navigation Helper */}
        <div className="mt-4 flex items-center justify-between w-full px-2 text-white/50 text-xs">
          <span>{currentIndex + 1} de {images.length}</span>
          <div className="flex gap-4 md:hidden">
            <button 
              onClick={onPrev} 
              className="px-3 py-1 bg-white/15 rounded-full text-white active:bg-white/30"
              id="btn-prev-mobile"
            >
              Anterior
            </button>
            <button 
              onClick={onNext} 
              className="px-3 py-1 bg-white/15 rounded-full text-white active:bg-white/30"
              id="btn-next-mobile"
            >
              Próxima
            </button>
          </div>
          <span className="hidden md:inline">Use as setas ← → do teclado</span>
        </div>
      </div>
    </div>
  );
}
