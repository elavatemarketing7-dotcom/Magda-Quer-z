import { Heart } from "lucide-react";

interface TickerItem {
  label: string;
  targetId: string;
}

const TICKER_ITEMS: TickerItem[] = [
  { label: "SOBRE DRA. MAGDA", targetId: "sobre-mim" },
  { label: "PROVA VISUAL", targetId: "prova-visual" },
  { label: "HARMONIZAÇÃO DE 🧡", targetId: "harmonizacao-coracao" },
  { label: "DIFERENCIAIS", targetId: "diferenciais" },
  { label: "COMO FUNCIONA", targetId: "como-funciona" },
  { label: "ONDE NOS ENCONTRAR", targetId: "onde-encontrar" },
];

export default function MarqueeTicker() {
  const handleScroll = (targetId: string) => {
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Duplicate items several times for continuous seamless scrolling
  const listItems = [...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div 
      className="w-full bg-dark-950 border-y border-gold-500/10 py-3.5 overflow-hidden sticky top-0 z-40 backdrop-blur-md bg-dark-950/90"
      id="navigation-ticker-bar"
    >
      <div className="relative flex items-center justify-start w-full">
        <div className="animate-marquee flex gap-12 whitespace-nowrap items-center select-none">
          {listItems.map((item, index) => (
            <button
              key={`${item.targetId}-${index}`}
              onClick={() => handleScroll(item.targetId)}
              className="flex items-center gap-2 text-xs font-display font-semibold tracking-[0.18em] text-gold-300/80 hover:text-gold-100 transition-colors uppercase text-left cursor-pointer focus:outline-none"
              id={`ticker-link-${item.targetId}-${index}`}
            >
              <span>{item.label}</span>
              {index % 2 === 0 ? (
                <Heart className="w-3 h-3 text-gold-500 fill-gold-500/30" />
              ) : (
                <span className="text-gold-500">•</span>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
