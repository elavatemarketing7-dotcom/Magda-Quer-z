import { useState, useEffect } from "react";
import { Sparkles, ArrowRight, CheckCircle2, Phone, ChevronRight, X, AlertCircle } from "lucide-react";
import { QUIZ_QUESTIONS, EXPERT, IMAGES } from "../data";

interface QuizOverlayProps {
  onEnterSite: () => void;
}

export default function QuizOverlay({ onEnterSite }: QuizOverlayProps) {
  const [step, setStep] = useState<"welcome" | "quiz" | "analyzing" | "result">("welcome");
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<{ [key: number]: string }>({});
  const [analysisProgress, setAnalysisProgress] = useState(0);

  // Handle Analyzing Progress Bar
  useEffect(() => {
    if (step !== "analyzing") return;
    
    setAnalysisProgress(0);
    const interval = setInterval(() => {
      setAnalysisProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setStep("result");
          }, 600);
          return 100;
        }
        return prev + 5; // increment speed
      });
    }, 100);

    return () => clearInterval(interval);
  }, [step]);

  const handleSelectOption = (option: string) => {
    const currentQuestion = QUIZ_QUESTIONS[currentQuestionIndex];
    setAnswers(prev => ({ ...prev, [currentQuestion.id]: option }));

    if (currentQuestionIndex < QUIZ_QUESTIONS.length - 1) {
      setTimeout(() => {
        setCurrentQuestionIndex(prev => prev + 1);
      }, 250);
    } else {
      setTimeout(() => {
        setStep("analyzing");
      }, 250);
    }
  };

  const currentQuestion = QUIZ_QUESTIONS[currentQuestionIndex];
  const progressPercent = Math.round(((currentQuestionIndex) / QUIZ_QUESTIONS.length) * 100);

  // Generate WhatsApp links
  const getQuizWhatsappLink = () => {
    const q1 = answers[1] || "";
    const q2 = answers[2] || "";
    const q3 = answers[3] || "";
    const q4 = answers[4] || "";

    const text = `Olá Dra. Magda! Acabei de finalizar o Quiz de Avaliação Personalizada no seu site.\n\n` +
      `🎯 *Meu Objetivo:* ${q1}\n` +
      `💉 *Injetáveis:* ${q2}\n` +
      `✨ *Inegociável:* ${q3}\n` +
      `🎂 *Faixa Etária:* ${q4}\n\n` +
      `*Resultado:* Perfil Compatível! Gostaria de agendar minha avaliação presencial e enviar este resultado para a senhora.`;
    return `${EXPERT.whatsappUrl}&text=${encodeURIComponent(text)}`;
  };

  const getDirectWhatsappLink = () => {
    const text = `Olá Dra. Magda! Gostaria de tirar dúvidas e agendar uma primeira consulta de Harmonização Facial.`;
    return `${EXPERT.whatsappUrl}&text=${encodeURIComponent(text)}`;
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-dark-950 p-3 sm:p-4 overflow-y-auto animate-fade-in"
      id="quiz-overlay-root"
    >
      {/* Absolute Background subtle ambient glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-64 h-64 sm:w-80 sm:h-80 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
      
      {/* Compact Main Card */}
      <div 
        className="relative w-full max-w-sm sm:max-w-md bg-dark-900 border border-gold-500/20 rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-7 shadow-2xl premium-glow flex flex-col justify-between overflow-hidden my-auto"
        id="quiz-card-container"
      >
        {/* Sparkle lines top/bottom */}
        <div className="absolute top-0 left-0 right-0 h-[2px] sm:h-1 bg-gradient-to-r from-gold-300 via-gold-500 to-gold-400" />

        {/* WELCOME / INTRO SCREEN */}
        {step === "welcome" && (
          <div className="flex flex-col text-center space-y-4 sm:space-y-6 py-2 sm:py-4" id="quiz-welcome-panel">
            {/* Elegant Expert Floating Portrait */}
            <div className="relative mx-auto w-18 h-18 sm:w-24 sm:h-24 mb-1">
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-gold-500 to-gold-200 animate-spin-slow p-[1.5px] sm:p-[2px]">
                <div className="w-full h-full rounded-full bg-dark-900" />
              </div>
              <img 
                src={IMAGES.expertPrincipal} 
                alt={EXPERT.name} 
                className="absolute inset-[3px] sm:inset-[4px] w-12 h-12 sm:w-16 sm:h-16 rounded-full object-cover border border-gold-300/30 mx-auto"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-0.5 -right-0.5 bg-gold-500 text-dark-950 p-1 sm:p-1.5 rounded-full shadow-md">
                <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              </div>
            </div>

            <div className="space-y-1.5 sm:space-y-2">
              <p className="text-[9px] sm:text-[10px] tracking-[0.2em] sm:tracking-[0.25em] uppercase text-gold-400 font-semibold font-display">
                Avaliação Personalizada
              </p>
              <h2 className="text-xl sm:text-2xl font-serif text-gold-100 font-medium leading-tight">
                Método Dra. {EXPERT.name}
              </h2>
              <p className="text-[11px] sm:text-xs text-gold-200/70 max-w-xs mx-auto font-sans font-light leading-relaxed">
                Antes de acessar meu site principal, responda a 4 perguntas simples para descobrir se o nosso método de naturalidade é compatível com você.
              </p>
            </div>

            <div className="flex flex-col space-y-2 sm:space-y-3 pt-1">
              <button
                onClick={() => setStep("quiz")}
                className="w-full py-2.5 sm:py-3 px-4 sm:px-5 rounded-lg sm:rounded-xl bg-gradient-to-r from-gold-500 to-gold-400 hover:from-gold-400 hover:to-gold-300 text-dark-950 font-display font-semibold text-[11px] sm:text-xs uppercase tracking-wider transition-all transform hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-gold-500/10"
                id="btn-start-quiz"
              >
                <span>Iniciar Avaliação Rápida</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={onEnterSite}
                className="w-full py-2.5 sm:py-3 px-4 sm:px-5 rounded-lg sm:rounded-xl border border-gold-500/20 hover:border-gold-300 bg-white/5 hover:bg-white/10 text-gold-300 hover:text-white font-display font-semibold text-[11px] sm:text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-1 cursor-pointer"
                id="btn-skip-quiz"
              >
                <span>Ir direto para o site</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <p className="text-[9px] sm:text-[10px] text-white/40">
              Leva menos de 1 minuto • 100% gratuito e sem compromisso
            </p>
          </div>
        )}

        {/* ACTIVE QUIZ SCREEN */}
        {step === "quiz" && (
          <div className="flex flex-col space-y-3.5 sm:space-y-5 py-1" id="quiz-questions-panel">
            {/* Top compact indicator */}
            <div className="flex items-center justify-between border-b border-gold-500/10 pb-2 sm:pb-3">
              <div className="flex items-center gap-2">
                <img 
                  src={IMAGES.expertPrincipal} 
                  alt={EXPERT.name} 
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-cover border border-gold-400/30"
                  referrerPolicy="no-referrer"
                />
                <div className="text-left">
                  <p className="text-[9px] text-white/40 uppercase tracking-widest">Especialista</p>
                  <p className="text-xs font-display text-gold-200 font-semibold leading-none">Dra. {EXPERT.name}</p>
                </div>
              </div>
              <button 
                onClick={onEnterSite}
                className="p-1 rounded-full text-white/50 hover:text-white hover:bg-white/5 cursor-pointer"
                title="Pular Quiz"
                id="btn-close-quiz-questions"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Progress Bar */}
            <div className="space-y-1">
              <div className="flex justify-between text-[9px] sm:text-[10px] text-gold-400 font-semibold tracking-wider uppercase">
                <span>Pergunta {currentQuestionIndex + 1} de {QUIZ_QUESTIONS.length}</span>
                <span>{progressPercent}%</span>
              </div>
              <div className="h-1 sm:h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-gold-500 to-gold-300 transition-all duration-300 rounded-full"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {/* Question Text */}
            <div className="min-h-[40px] sm:min-h-[50px] flex items-center text-left py-0.5">
              <h3 className="text-sm sm:text-base font-serif font-semibold text-gold-100 leading-snug">
                {currentQuestion.question}
              </h3>
            </div>

            {/* Compact Options buttons */}
            <div className="flex flex-col space-y-1.5 sm:space-y-2.5">
              {currentQuestion.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleSelectOption(option)}
                  className="w-full text-left p-2.5 sm:p-3.5 rounded-lg sm:rounded-xl border border-white/5 hover:border-gold-500/30 bg-white/[0.02] hover:bg-gold-500/[0.05] text-white hover:text-gold-200 text-[11px] sm:text-xs font-sans leading-relaxed transition-all cursor-pointer transform active:scale-[0.99] flex items-start gap-2.5 sm:gap-3 group"
                  id={`quiz-option-${currentQuestion.id}-${index}`}
                >
                  <span className="flex items-center justify-center w-4.5 h-4.5 sm:w-5 sm:h-5 rounded-full bg-white/5 border border-white/10 text-[9px] sm:text-[10px] font-semibold text-white/50 group-hover:bg-gold-500 group-hover:text-dark-950 group-hover:border-gold-500 shrink-0 transition-colors">
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span>{option}</span>
                </button>
              ))}
            </div>

            {/* Footer bypass link */}
            <div className="text-center pt-2.5 border-t border-gold-500/10">
              <button
                onClick={onEnterSite}
                className="text-[9px] sm:text-[10px] font-display font-semibold tracking-wider text-white/40 hover:text-gold-300 transition-colors uppercase cursor-pointer"
                id="btn-bypass-questions"
              >
                Pular esta avaliação e ir direto ao site
              </button>
            </div>
          </div>
        )}

        {/* ANALYZING SCREEN */}
        {step === "analyzing" && (
          <div className="flex flex-col items-center text-center py-6 sm:py-10 space-y-4 sm:space-y-6" id="quiz-analyzing-panel">
            <div className="relative">
              <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full border border-gold-500/10 bg-gold-500/5 flex items-center justify-center animate-pulse">
                <Sparkles className="w-6 h-6 sm:w-8 sm:h-8 text-gold-400 animate-spin-slow" />
              </div>
            </div>

            <div className="space-y-1 sm:space-y-2">
              <h3 className="text-base sm:text-lg font-serif text-gold-100 font-medium">Cruzando suas respostas...</h3>
              <p className="text-[11px] sm:text-xs text-white/50 max-w-xs mx-auto">
                Avaliando compatibilidade com o conceito de Harmonização Natural da Dra. Magda Queróz.
              </p>
            </div>

            {/* Loading / Analyzing Bar */}
            <div className="w-full max-w-xs space-y-1">
              <div className="h-1.5 sm:h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
                <div 
                  className="h-full bg-gradient-to-r from-gold-500 via-gold-400 to-gold-300 transition-all duration-100"
                  style={{ width: `${analysisProgress}%` }}
                />
              </div>
              <div className="flex justify-between items-center text-[9px] sm:text-[10px] text-gold-400 font-mono tracking-widest font-semibold uppercase">
                <span>Analisando</span>
                <span>{analysisProgress}%</span>
              </div>
            </div>
          </div>
        )}

        {/* PERSONALIZED RESULT SCREEN */}
        {step === "result" && (
          <div className="flex flex-col justify-between h-full py-0.5 text-left space-y-3 sm:space-y-4" id="quiz-result-panel">
            
            {/* Header compatibility message */}
            <div className="bg-gold-500/10 border border-gold-500/20 rounded-lg sm:rounded-xl p-2.5 sm:p-3 flex items-start gap-2">
              <CheckCircle2 className="w-4.5 h-4.5 text-gold-400 shrink-0 mt-0.5 animate-bounce" />
              <div className="text-left">
                <p className="text-[10px] sm:text-xs font-display font-bold text-gold-300 tracking-wider uppercase leading-tight">
                  Perfil Compatível. Você é a Paciente ideal.
                </p>
                <p className="text-[10px] sm:text-[11px] text-white/70 font-sans leading-tight mt-0.5">
                  Parabéns! Suas expectativas alinham-se perfeitamente com a ética de naturalidade da Dra. Magda.
                </p>
              </div>
            </div>

            {/* Compact Specialist Frame bust-up */}
            <div className="relative rounded-lg sm:rounded-xl overflow-hidden border border-gold-300/10 min-h-[84px] sm:min-h-[100px] flex items-stretch bg-gradient-to-r from-dark-950 to-dark-900">
              <img 
                src={IMAGES.expertPrincipal} 
                alt={EXPERT.name} 
                className="w-18 sm:w-24 object-cover object-top border-r border-gold-300/10"
                referrerPolicy="no-referrer"
              />
              <div className="p-2 sm:p-3 text-left flex flex-col justify-center space-y-0.5">
                <span className="text-[8px] sm:text-[9px] font-semibold tracking-widest text-gold-400 uppercase font-display leading-none">
                  Método Exclusivo
                </span>
                <p className="text-[10px] sm:text-[11px] font-serif font-medium text-gold-200 leading-snug">
                  &ldquo;Com base nas suas respostas, o Método da Dra. Magda Queróz consegue entregar exatamente a naturalidade e segurança que você procura.&rdquo;
                </p>
              </div>
            </div>

            {/* Actions styled as big compact action buttons */}
            <div className="flex flex-col space-y-1.5 sm:space-y-2 pt-0.5">
              
              {/* Button 1: Send my evaluation */}
              <a
                href={getQuizWhatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 sm:py-3 px-3 sm:px-4 rounded-lg sm:rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-display font-semibold text-[10px] sm:text-xs uppercase tracking-wider transition-all transform hover:scale-[1.01] active:scale-[0.99] flex items-center justify-between cursor-pointer shadow-lg shadow-emerald-500/10"
                id="btn-result-send-assessment"
              >
                <span className="flex items-center gap-2">
                  <span className="flex items-center justify-center w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-white/20 text-white text-[9px] sm:text-[10px] font-bold">1</span>
                  <span>Enviar avaliação à Dra.</span>
                </span>
                <ChevronRight className="w-3.5 h-3.5 text-white/80" />
              </a>

              {/* Button 2: Chat without obligation */}
              <a
                href={getDirectWhatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 sm:py-3 px-3 sm:px-4 rounded-lg sm:rounded-xl border border-gold-500/30 bg-gold-500/5 hover:bg-gold-500/10 text-gold-300 hover:text-gold-200 font-display font-semibold text-[10px] sm:text-xs uppercase tracking-wider transition-all flex items-center justify-between cursor-pointer"
                id="btn-result-direct-whatsapp"
              >
                <span className="flex items-center gap-2">
                  <span className="flex items-center justify-center w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-gold-400/20 text-gold-300 text-[9px] sm:text-[10px] font-bold">2</span>
                  <span>Falar no WhatsApp</span>
                </span>
                <Phone className="w-3.5 h-3.5 text-gold-400" />
              </a>

              {/* Button 3: Continue to site */}
              <button
                onClick={onEnterSite}
                className="w-full py-2.5 sm:py-3 px-3 sm:px-4 rounded-lg sm:rounded-xl border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10 text-white/80 hover:text-white font-display font-semibold text-[10px] sm:text-xs uppercase tracking-wider transition-all flex items-center justify-between cursor-pointer"
                id="btn-result-continue-to-site"
              >
                <span className="flex items-center gap-2">
                  <span className="flex items-center justify-center w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-white/15 text-white/60 text-[9px] sm:text-[10px] font-bold">3</span>
                  <span>Continuar no site</span>
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-white/50" />
              </button>
            </div>

            {/* Extra assurance */}
            <p className="text-[9px] sm:text-[10px] text-center text-white/40 pt-0.5 flex items-center justify-center gap-1">
              <AlertCircle className="w-3 h-3 text-gold-400/70" /> Sigilo absoluto garantido.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
