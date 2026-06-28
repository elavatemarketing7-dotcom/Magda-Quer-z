import { useState } from "react";
import { 
  Phone, 
  Instagram, 
  MapPin, 
  CheckCircle, 
  Heart, 
  Sparkles, 
  Check, 
  MessageSquare, 
  UserCheck, 
  Calendar,
  Compass,
  FileText,
  HelpCircle,
  HelpCircle as QuestionIcon
} from "lucide-react";

import { 
  EXPERT, 
  IMAGES, 
  BEFORE_AFTER_GALLERY, 
  HEARTS_GALLERY, 
  PATIENT_COMMENTS, 
  DIFFERENTIATORS, 
  CONSULTATION_STEPS 
} from "./data";

import QuizOverlay from "./components/QuizOverlay";
import MarqueeTicker from "./components/MarqueeTicker";
import VideoPlayer from "./components/VideoPlayer";
import Lightbox from "./components/Lightbox";
import AutoScrollRow from "./components/AutoScrollRow";

export default function App() {
  const [showQuiz, setShowQuiz] = useState(true);
  
  // Lightbox States
  const [activeGallery, setActiveGallery] = useState<"before-after" | "hearts" | "comments" | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);

  const openLightbox = (galleryType: "before-after" | "hearts" | "comments", index: number) => {
    setActiveGallery(galleryType);
    setActiveImageIndex(index);
  };

  const getActiveGalleryImages = () => {
    if (activeGallery === "before-after") return BEFORE_AFTER_GALLERY;
    if (activeGallery === "hearts") return HEARTS_GALLERY;
    if (activeGallery === "comments") return PATIENT_COMMENTS;
    return [];
  };

  const handlePrevImage = () => {
    if (activeImageIndex === null) return;
    const images = getActiveGalleryImages();
    setActiveImageIndex((prev) => (prev === 0 ? images.length - 1 : prev! - 1));
  };

  const handleNextImage = () => {
    if (activeImageIndex === null) return;
    const images = getActiveGalleryImages();
    setActiveImageIndex((prev) => (prev === images.length - 1 ? 0 : prev! + 1));
  };

  // WhatsApp Link Utilities
  const getCustomWhatsappLink = (suffixText: string) => {
    return `${EXPERT.whatsappUrl}&text=${encodeURIComponent(suffixText)}`;
  };

  return (
    <div className="min-h-screen bg-dark-950 text-white font-sans antialiased overflow-x-hidden selection:bg-gold-500 selection:text-dark-950">
      
      {/* 1. QUIZ OVERLAY CONTAINER (Controlled by state) */}
      {showQuiz && (
        <QuizOverlay onEnterSite={() => setShowQuiz(false)} />
      )}

      {/* Floating WhatsApp Action Button for Mobile / Desktop */}
      <a
        href={getCustomWhatsappLink("Olá Dra. Magda! Vi seu site e gostaria de agendar uma consulta para Harmonização Facial.")}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-emerald-500 hover:bg-emerald-400 text-white p-4 rounded-full shadow-2xl transition-all transform hover:scale-110 active:scale-95 flex items-center justify-center cursor-pointer border border-emerald-400/20 group animate-bounce"
        title="Falar no WhatsApp"
        id="floating-whatsapp-trigger"
      >
        <Phone className="w-6 h-6 fill-white stroke-none" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 text-xs font-display font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap">
          Agendar Agora
        </span>
      </a>

      {/* 2. SLOW PASSING MARQUEE NAVIGATION TICKER */}
      <MarqueeTicker />

      {/* 3. HERO SECTION */}
      <header className="relative pt-12 pb-20 md:py-32 px-4 max-w-7xl mx-auto" id="hero-fold">
        {/* Subtle decorative visual elements */}
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-12 w-80 h-80 bg-gold-400/5 rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Hero Left Copywriting */}
          <div className="lg:col-span-7 flex flex-col text-left space-y-6 order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 bg-gold-500/10 border border-gold-500/20 py-1.5 px-3.5 rounded-full w-fit">
              <Sparkles className="w-4.5 h-4.5 text-gold-400 animate-pulse" />
              <span className="text-[10px] md:text-xs font-display font-semibold text-gold-300 tracking-[0.2em] uppercase">
                Estética Facial Exclusiva & Natural
              </span>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-gold-100 font-light leading-tight">
                Eu sou a <span className="font-semibold text-white block mt-1">Dra. Magda Queróz</span>
              </h1>
              <h2 className="text-lg md:text-xl font-display font-medium text-gold-300/90 leading-relaxed max-w-xl">
                Ajudo você a redescobrir a sua versão mais radiante, descansada e segura, preservando a sua identidade única.
              </h2>
            </div>

            <p className="text-sm md:text-base text-white/70 max-w-xl leading-relaxed font-light">
              Minha filosofia é afastar-se por completo dos rostos congelados ou padronizados. Com técnicas avançadas de Harmonização Facial, estruturo e trago simetria ao seu rosto com refinamento, suavidade e máxima biossegurança.
            </p>

            {/* Core CTA */}
            <div className="flex flex-col space-y-3 pt-4">
              <a
                href={getCustomWhatsappLink("Olá Dra. Magda! Vi seu site e gostaria de agendar uma consulta no WhatsApp.")}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-fit px-8 py-4 rounded-full bg-gradient-to-r from-gold-500 to-gold-400 hover:from-gold-400 hover:to-gold-300 text-dark-950 font-display font-bold text-xs md:text-sm uppercase tracking-widest transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-3 cursor-pointer shadow-lg shadow-gold-500/10"
                id="btn-hero-cta"
              >
                <Phone className="w-4 h-4 fill-dark-950 stroke-none" />
                <span>Agendar consulta no whatsapp</span>
              </a>
              <p className="text-[11px] text-white/50 pl-2 tracking-wide font-sans">
                *Totalmente sem compromisso ou burocracias.
              </p>
            </div>

            {/* Mini Quick Trust Flags */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gold-500/10 max-w-lg">
              <div className="text-left">
                <p className="text-lg font-serif font-bold text-gold-300">100%</p>
                <p className="text-[10px] text-white/50 uppercase tracking-widest">Personalizado</p>
              </div>
              <div className="text-left">
                <p className="text-lg font-serif font-bold text-gold-300">Premium</p>
                <p className="text-[10px] text-white/50 uppercase tracking-widest">Procedimentos</p>
              </div>
              <div className="text-left">
                <p className="text-lg font-serif font-bold text-gold-300">Seguro</p>
                <p className="text-[10px] text-white/50 uppercase tracking-widest">Biossegurança</p>
              </div>
            </div>
          </div>

          {/* Hero Right Visual Column */}
          <div className="lg:col-span-5 relative order-1 lg:order-2" id="hero-image-wrapper">
            <div className="absolute inset-0 bg-gradient-to-tr from-gold-500/20 to-transparent rounded-3xl blur-2xl pointer-events-none -z-10" />
            
            {/* Elegant Portrait Frame with Gold Accents */}
            <div className="relative mx-auto max-w-sm lg:max-w-none rounded-3xl p-3 border border-gold-500/20 bg-dark-900/50 backdrop-blur-sm">
              <div className="absolute top-0 right-0 transform translate-x-3 -translate-y-3 bg-gold-400 text-dark-950 text-[10px] font-display font-bold py-1 px-3.5 rounded-full uppercase tracking-widest shadow-lg">
                Dra. Magda Queróz
              </div>
              <img
                src={IMAGES.expertPrincipal}
                alt={`Dra. ${EXPERT.name}`}
                className="w-full aspect-[4/5] object-cover rounded-2xl shadow-2xl border border-white/5"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>

        {/* 4. INTEGRATED PRESENTATION VIDEO ROW */}
        <div className="mt-20 md:mt-32" id="apresentacao-video">
          <VideoPlayer />
        </div>
      </header>

      {/* 5. SEÇÃO SOBRE MIM */}
      <section 
        className="py-20 md:py-32 bg-dark-900/40 border-t border-gold-500/10" 
        id="sobre-mim"
      >
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Secondary Photo */}
          <div className="lg:col-span-5 relative" id="about-image-wrapper">
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-gold-500/30 to-gold-200/5 blur-lg pointer-events-none" />
            <div className="relative bg-dark-950 border border-gold-500/10 p-2.5 rounded-2xl">
              <img
                src={IMAGES.expertSecondary}
                alt="Dra. Magda em atendimento"
                className="w-full aspect-[4/5] object-cover rounded-xl"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-6 left-6 right-6 bg-dark-900/95 border border-gold-500/10 p-4 rounded-xl backdrop-blur-md text-left">
                <span className="text-[9px] font-bold text-gold-400 uppercase tracking-widest font-display">Acompanhamento Exclusivo</span>
                <p className="text-xs text-white/80 mt-1">
                  Atendimento intimista, focado na escuta atenta e no planejamento sob medida de cada detalhe do seu tratamento.
                </p>
              </div>
            </div>
          </div>

          {/* About Narrative Content */}
          <div className="lg:col-span-7 text-left space-y-6">
            <div className="space-y-2">
              <span className="text-xs text-gold-400 font-display font-semibold uppercase tracking-widest">
                Autoridade Pessoal
              </span>
              <h2 className="text-3xl md:text-4xl font-serif text-white font-light">
                Sensibilidade na <span className="font-semibold block">Prática Estética</span>
              </h2>
            </div>

            <p className="text-sm md:text-base text-white/75 leading-relaxed font-light">
              Diferente das clínicas corporativas que focam em volume de atendimentos rápidos, eu acredito no atendimento artesanal. Para mim, a Harmonização Facial é uma fusão entre ciência de ponta e percepção artística.
            </p>
            
            <p className="text-sm md:text-base text-white/75 leading-relaxed font-light">
              Meu objetivo no consultório é fazer com que você se sinta acolhida, escutada e segura. Nós conversaremos abertamente para alinhar suas expectativas, analisando suas proporções naturais e traçando um plano elegante e ético que eleva sua autoestima de forma natural.
            </p>

            {/* Personal Differentiator Bullets */}
            <div className="space-y-4 pt-4 border-t border-gold-500/10">
              <div className="flex items-start gap-3">
                <div className="p-1 rounded-full bg-gold-500/10 text-gold-400 shrink-0 mt-0.5">
                  <Check className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-display font-semibold text-gold-100">Avaliação Detalhada sem Pressa</h4>
                  <p className="text-xs text-white/60 leading-relaxed">
                    Reservamos um tempo generoso na primeira consulta para estudar suas expressões e mímica facial em movimento.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-1 rounded-full bg-gold-500/10 text-gold-400 shrink-0 mt-0.5">
                  <Check className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-display font-semibold text-gold-100">Presença Dedicada da Especialista</h4>
                  <p className="text-xs text-white/60 leading-relaxed">
                    Você não falará com consultores comerciais. Todo o diálogo médico, aplicação e pós-procedimento é feito exclusivamente por mim.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-1 rounded-full bg-gold-500/10 text-gold-400 shrink-0 mt-0.5">
                  <Check className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-display font-semibold text-gold-100">Resultados Estilosos e Elegantes</h4>
                  <p className="text-xs text-white/60 leading-relaxed">
                    Busco rejuvenescer trazendo frescor. A intenção é que digam que você está linda e descansada, e não que passou por um procedimento.
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Instagram Link */}
            <div className="pt-4 flex items-center">
              <a
                href={EXPERT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-display font-bold text-gold-400 hover:text-gold-300 transition-colors uppercase tracking-widest cursor-pointer"
                id="about-instagram-link"
              >
                <Instagram className="w-4 h-4" />
                <span>Acompanhar meus bastidores no Instagram</span>
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* 6. BLOCO RESULTADOS REAIS (Antes e Depois Grid) */}
      <section 
        className="py-20 md:py-32 max-w-7xl mx-auto px-4" 
        id="prova-visual"
      >
        <div className="text-center space-y-3 mb-12">
          <span className="text-xs text-gold-400 font-display font-semibold uppercase tracking-widest">
            Galeria de Transformações
          </span>
          <h2 className="text-3xl md:text-4xl font-serif text-white font-light">
            Resultados <span className="font-semibold italic">Reais e Harmoniosos</span>
          </h2>
          <p className="text-sm text-white/50 max-w-xl mx-auto font-light">
            Veja detalhes de procedimentos focados na delicadeza e na proporção ideal. Clique na imagem para abrir em tela cheia e analisar os detalhes.
          </p>
        </div>

        {/* Before & After Grid */}
        <AutoScrollRow id="before-after-scroller" speedMultiplier={0.8}>
          {BEFORE_AFTER_GALLERY.map((img, index) => (
            <div
              key={`before-after-${index}`}
              onClick={() => openLightbox("before-after", index)}
              className="group relative aspect-square rounded-xl overflow-hidden bg-dark-900 border border-gold-500/10 cursor-pointer shadow-md transition-all duration-300 hover:border-gold-400/30 hover:scale-[1.02] min-w-[220px] md:min-w-[260px] shrink-0"
              id={`before-after-card-${index}`}
            >
              <img
                src={img}
                alt={`Antes e Depois - Caso ${index + 1}`}
                className="w-full h-full object-contain bg-white group-hover:scale-[1.03] transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-950/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <span className="text-[10px] tracking-widest font-display font-bold uppercase text-gold-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 animate-pulse" /> Ver em Tela Cheia
                </span>
              </div>
            </div>
          ))}
        </AutoScrollRow>

        {/* Dynamic empty slots placeholder for future extensions */}
        <div className="mt-4 text-center">
          <p className="text-[11px] text-white/40 italic">
            *Resultados podem variar de pessoa para pessoa. Cada tratamento é planejado individualmente.
          </p>
        </div>
      </section>

      {/* 7. BLOCO HARMONIZAÇÃO DE CORAÇÃO (Depoimentos "de 💚") */}
      <section 
        className="py-20 md:py-32 bg-dark-900/20 border-t border-gold-500/5" 
        id="harmonizacao-coracao"
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center space-y-3 mb-12">
            <span className="text-xs text-gold-400 font-display font-semibold uppercase tracking-widest">
              Conexão & Afeto
            </span>
            <h2 className="text-3xl md:text-4xl font-serif text-white font-light">
              Harmonização de <span className="font-semibold text-gold-300 font-serif inline-flex items-center gap-1">Coração <Heart className="w-6 h-6 fill-gold-500 text-gold-500 inline shrink-0" /></span>
            </h2>
            <p className="text-sm text-white/50 max-w-xl mx-auto font-light">
              A maior validação do meu propósito é ler as mensagens espontâneas enviadas pelas minhas pacientes. Clique em qualquer uma delas para ler o relato em tela cheia.
            </p>
          </div>

          {/* Feedback screenshots group */}
          <AutoScrollRow id="hearts-scroller" speedMultiplier={0.8}>
            {HEARTS_GALLERY.map((img, index) => (
              <div
                key={`heart-${index}`}
                onClick={() => openLightbox("hearts", index)}
                className="group relative aspect-[9/16] rounded-xl overflow-hidden bg-dark-900/60 border border-gold-500/10 cursor-pointer shadow-md transition-all duration-300 hover:border-gold-400/30 hover:scale-[1.02] min-w-[150px] md:min-w-[180px] shrink-0"
                id={`heart-card-${index}`}
              >
                <img
                  src={img}
                  alt={`Mensagem Paciente ${index + 1}`}
                  className="w-full h-full object-contain bg-white group-hover:scale-[1.02] transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                  <span className="text-[9px] tracking-widest font-display font-bold uppercase text-gold-300 flex items-center gap-1">
                    <Heart className="w-3.5 h-3.5 text-gold-400 fill-gold-400/20" /> Ler Depoimento
                  </span>
                </div>
              </div>
            ))}
          </AutoScrollRow>

          {/* Patient Comments screenshot block */}
          <div className="space-y-6">
            <h3 className="text-lg font-serif text-gold-200 font-light text-center uppercase tracking-widest">
              Opinião de quem já viveu a experiência
            </h3>
            
            <AutoScrollRow id="comments-scroller" speedMultiplier={0.8}>
              {PATIENT_COMMENTS.map((img, index) => (
                <div
                  key={`comment-${index}`}
                  onClick={() => openLightbox("comments", index)}
                  className="group relative rounded-xl overflow-hidden bg-dark-900 border border-gold-500/10 cursor-pointer shadow-md transition-all duration-300 hover:border-gold-400/30 min-w-[240px] md:min-w-[280px] shrink-0"
                  id={`comment-card-${index}`}
                >
                  <img
                    src={img}
                    alt={`Comentário Paciente ${index + 1}`}
                    className="w-full h-auto object-contain bg-white group-hover:scale-[1.01] transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="text-[10px] tracking-widest font-display font-bold uppercase text-gold-300 bg-dark-950/90 py-2 px-4 rounded-full border border-gold-500/10 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" /> Ver em Tela Cheia
                    </span>
                  </div>
                </div>
              ))}
            </AutoScrollRow>
          </div>
        </div>
      </section>

      {/* 8. POR QUE CONFIAR EM MIM (Diferenciais) */}
      <section 
        className="py-20 md:py-32 max-w-7xl mx-auto px-4" 
        id="diferenciais"
      >
        <div className="text-center space-y-3 mb-16">
          <span className="text-xs text-gold-400 font-display font-semibold uppercase tracking-widest">
            Minhas Premissas de Cuidado
          </span>
          <h2 className="text-3xl md:text-4xl font-serif text-white font-light">
            Por Que Escolher a <span className="font-semibold italic block sm:inline">Dra. Magda Queróz?</span>
          </h2>
          <p className="text-sm text-white/50 max-w-xl mx-auto font-light">
            Conheça as diretrizes éticas e técnicas inegociáveis que norteiam cada atendimento no meu consultório particular.
          </p>
        </div>

        {/* Bento/Grid Cards Layout */}
        <div 
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          id="differentiators-grid"
        >
          {DIFFERENTIATORS.map((card, idx) => (
            <div
              key={`diff-${idx}`}
              className="p-6 md:p-8 bg-dark-900 border border-gold-500/10 rounded-2xl text-left space-y-4 shadow-lg hover:border-gold-400/20 hover:scale-[1.01] transition-all"
              id={`diff-card-${idx}`}
            >
              <div className="w-10 h-10 rounded-xl bg-gold-500/10 border border-gold-500/20 flex items-center justify-center text-gold-400 font-display font-semibold text-sm">
                0{idx + 1}
              </div>
              <div className="space-y-2">
                <h4 className="text-base font-display font-semibold text-gold-200">
                  {card.title}
                </h4>
                <p className="text-xs md:text-sm text-white/60 leading-relaxed font-sans font-light">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. INTERMEDIATE CTA */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-dark-950 via-dark-900 to-dark-950 border-y border-gold-500/10 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6 relative z-10">
          <h3 className="text-2xl md:text-3xl font-serif text-white font-light leading-tight">
            Está em dúvida se o seu perfil é ideal para os meus tratamentos?
          </h3>
          <p className="text-sm text-gold-200/80 max-w-xl mx-auto font-light">
            Clique no botão abaixo para conversar diretamente comigo. Avaliaremos seus objetivos sem pressa e traçaremos o melhor caminho juntos.
          </p>
          
          <div className="flex flex-col items-center space-y-3 pt-2">
            <a
              href={getCustomWhatsappLink("Olá Dra. Magda! Vi o site e gostaria de tirar uma dúvida sobre Harmonização Facial.")}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-fit px-8 py-4 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white font-display font-bold text-xs md:text-sm uppercase tracking-widest transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-3 cursor-pointer shadow-lg shadow-emerald-500/20 border border-emerald-400/20"
              id="btn-intermediate-cta"
            >
              <Phone className="w-4 h-4 fill-white stroke-none animate-pulse" />
              <span>Converse Comigo no WhatsApp</span>
            </a>
            <span className="text-[10px] text-white/40 uppercase tracking-widest">
              Canal de Atendimento Seguro e Privado
            </span>
          </div>
        </div>
      </section>

      {/* 10. COMO FUNCIONA A PRIMEIRA CONSULTA */}
      <section 
        className="py-20 md:py-32 max-w-7xl mx-auto px-4" 
        id="como-funciona"
      >
        <div className="text-center space-y-3 mb-16">
          <span className="text-xs text-gold-400 font-display font-semibold uppercase tracking-widest">
            Acolhimento & Segurança
          </span>
          <h2 className="text-3xl md:text-4xl font-serif text-white font-light">
            Como Funciona a <span className="font-semibold italic">Primeira Consulta</span>
          </h2>
          <p className="text-sm text-white/50 max-w-xl mx-auto font-light">
            Planejada para ser uma experiência tranquila e esclarecedora. Sem obrigatoriedade ou vendas forçadas.
          </p>
        </div>

        {/* 3 Step List Layout */}
        <div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 relative"
          id="steps-grid"
        >
          {CONSULTATION_STEPS.map((step, idx) => (
            <div
              key={`step-${idx}`}
              className="flex flex-col text-left space-y-4 relative z-10 group"
              id={`step-card-${idx}`}
            >
              <div className="flex items-baseline gap-2">
                <span className="text-5xl md:text-6xl font-serif font-extralight text-gold-500/30 group-hover:text-gold-500/50 transition-colors">
                  {step.step}
                </span>
                <span className="text-xs uppercase tracking-widest text-gold-400 font-semibold font-display">Passo</span>
              </div>
              <div className="space-y-2">
                <h4 className="text-base md:text-lg font-display font-semibold text-gold-100">
                  {step.title}
                </h4>
                <p className="text-xs md:text-sm text-white/60 leading-relaxed font-sans font-light">
                  {step.description}
                </p>
              </div>
            </div>
          ))}

          {/* Background horizontal connecting line for desktop only */}
          <div className="hidden md:block absolute top-12 left-12 right-12 h-[1px] bg-gradient-to-r from-gold-500/20 via-transparent to-transparent -z-10" />
        </div>
      </section>

      {/* 11. ONDE NOS ENCONTRAR (Endereço e Mapa Integrado) */}
      <section 
        className="py-20 md:py-32 bg-dark-900 border-t border-gold-500/10" 
        id="onde-encontrar"
      >
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Address and details (5 cols) */}
          <div className="lg:col-span-5 text-left space-y-6">
            <div className="space-y-2">
              <span className="text-xs text-gold-400 font-display font-semibold uppercase tracking-widest">
                Localização & Conforto
              </span>
              <h2 className="text-3xl md:text-4xl font-serif text-white font-light">
                Onde Fica Nosso <span className="font-semibold block">Consultório Privado</span>
              </h2>
            </div>

            <p className="text-sm md:text-base text-white/70 leading-relaxed font-light">
              Estamos localizados em uma área nobre, tranquila e discreta de Tangará da Serra. O ambiente foi minuciosamente preparado para garantir o seu conforto e privacidade em cada atendimento.
            </p>

            <div className="space-y-4 pt-4 border-t border-gold-500/10">
              <div className="flex gap-3 text-left">
                <MapPin className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-widest text-white/50">Endereço</h4>
                  <p className="text-xs md:text-sm text-gold-200 mt-0.5 leading-relaxed font-sans font-light">
                    {EXPERT.address}
                  </p>
                </div>
              </div>

              <div className="flex gap-3 text-left">
                <Calendar className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-widest text-white/50">Horários de Atendimento</h4>
                  <p className="text-xs md:text-sm text-gold-200 mt-0.5 leading-relaxed font-sans font-light">
                    Segunda a Sexta • das 09:00 às 18:00 • Com hora marcada exclusivamente.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(EXPERT.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-display font-bold text-gold-400 hover:text-gold-300 transition-colors uppercase tracking-widest cursor-pointer"
                id="address-external-map-link"
              >
                <span>Como chegar no Google Maps</span>
                <Sparkles className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Interactive Styled IFrame Map (7 cols) */}
          <div className="lg:col-span-7 h-96 w-full rounded-2xl overflow-hidden border border-gold-500/20 shadow-xl premium-glow relative" id="location-map-wrapper">
            <iframe
              title="Localização Dra. Magda Queróz"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3876.1084650535317!2d-57.50202532514339!3d-14.621430096531126!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x93a40bbf6b1f237f%3A0xc023c509b2b80eb!2sAv.%20Pres.%20Tancredo%20de%20Almeida%20Neves%2C%201397%20-%20Parque%20das%20Mans%C3%B5es%2C%20Tangar%C3%A1%20da%20Serra%20-%20MT%2C%2078300-000!5e0!3m2!1spt-BR!2sbr!4v1719600000000!5m2!1spt-BR!2sbr"
              className="w-full h-full border-0 filter grayscale invert contrast-110 opacity-85 hover:opacity-100 transition-opacity duration-300"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

        </div>
      </section>

      {/* 12. CTA FINAL (Decisão) */}
      <section className="py-24 md:py-32 bg-dark-950 text-center relative overflow-hidden" id="contato">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-3xl mx-auto px-4 space-y-8 relative z-10">
          <div className="inline-flex items-center gap-1 bg-gold-500/10 border border-gold-500/20 py-1.5 px-3 rounded-full w-fit mx-auto">
            <Sparkles className="w-3.5 h-3.5 text-gold-400 animate-pulse" />
            <span className="text-[10px] font-display font-semibold text-gold-300 tracking-[0.2em] uppercase">
              Vagas Limitadas de Atendimento
            </span>
          </div>

          <div className="space-y-4">
            <h2 className="text-3xl md:text-5xl font-serif text-white font-light leading-tight">
              Sua beleza merece ser tratada de forma <span className="font-semibold italic block text-gold-300">única e pessoal.</span>
            </h2>
            <p className="text-sm md:text-base text-white/60 max-w-xl mx-auto font-sans font-light">
              Clique abaixo agora e agende sua primeira avaliação presencial de Harmonização Facial comigo. Dê o primeiro passo para resgatar sua real autoestima com total segurança.
            </p>
          </div>

          <div className="flex flex-col items-center space-y-4">
            <a
              href={getCustomWhatsappLink("Olá Dra. Magda! Vi o final do seu site e gostaria de agendar uma consulta de Harmonização Facial.")}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-10 py-5 rounded-full bg-gradient-to-r from-gold-500 to-gold-400 hover:from-gold-400 hover:to-gold-300 text-dark-950 font-display font-bold text-xs md:text-sm uppercase tracking-widest transition-all transform hover:scale-[1.03] active:scale-[0.97] flex items-center justify-center gap-3 cursor-pointer shadow-xl shadow-gold-500/20"
              id="btn-final-cta"
            >
              <Phone className="w-4.5 h-4.5 fill-dark-950 stroke-none" />
              <span>Clique aqui para agendar no WhatsApp</span>
            </a>
            <p className="text-xs text-white/40">
              *Primeira consulta para estudo detalhado de mímica facial e simetrias, totalmente sem compromisso.
            </p>
          </div>
        </div>
      </section>

      {/* 13. RODAPÉ SIMPLES */}
      <footer className="bg-dark-950 border-t border-gold-500/10 py-12 px-4 text-center">
        <div className="max-w-7xl mx-auto flex flex-col items-center space-y-6">
          
          {/* Handwritten Style signature font */}
          <div className="space-y-1">
            <p className="font-signature text-3xl md:text-4xl text-gold-300 tracking-wide select-none">
              Dra. Magda Queróz
            </p>
            <p className="text-[9px] font-display font-semibold text-white/40 tracking-[0.25em] uppercase">
              {EXPERT.profession} • Tangará da Serra - MT
            </p>
          </div>

          <p className="text-xs text-white/50 max-w-lg leading-relaxed font-light">
            {EXPERT.address}
          </p>

          <div className="flex items-center gap-6 pt-2">
            <a
              href={EXPERT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full border border-white/10 hover:border-gold-300 hover:text-gold-300 text-white/60 transition-colors cursor-pointer"
              title="Seguir no Instagram"
              id="footer-instagram-link"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href={getCustomWhatsappLink("Olá Dra. Magda!")}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full border border-white/10 hover:border-emerald-500 hover:text-emerald-500 text-white/60 transition-colors cursor-pointer"
              title="Chamar no WhatsApp"
              id="footer-whatsapp-link"
            >
              <Phone className="w-5 h-5 fill-current stroke-none" />
            </a>
          </div>

          <div className="pt-4 border-t border-white/5 w-full max-w-md flex flex-col md:flex-row items-center justify-between text-[10px] text-white/30 space-y-2 md:space-y-0">
            <span>© 2026 Dra. Magda Queróz. Todos os direitos reservados.</span>
            <span>Estética Facial Premium</span>
          </div>
        </div>
      </footer>

      {/* 14. LIGHTBOX COMPONENT FOR FULL SCREEN POPUPS */}
      <Lightbox
        images={getActiveGalleryImages()}
        currentIndex={activeImageIndex}
        onClose={() => {
          setActiveGallery(null);
          setActiveImageIndex(null);
        }}
        onPrev={handlePrevImage}
        onNext={handleNextImage}
      />
    </div>
  );
}
