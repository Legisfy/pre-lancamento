import React, { useState, useEffect } from 'react';
import { createClient } from "@supabase/supabase-js";
import { 
  Users, 
  Layers,
  Eye,
  ClipboardList, 
  BarChart3, 
  Zap, 
  Calendar, 
  Map as MapIcon, 
  Bot, 
  CheckCircle2, 
  ArrowRight,
  ShieldCheck,
  LayoutDashboard,
  Star,
  Lock,
  ChevronRight,
  Infinity,
  Send,
  UserPlus,
  MapPin,
  AlertTriangle,
  XCircle,
  FileSearch,
  Clock
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const TopBanner = ({ onOpenModal }: { onOpenModal: () => void }) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 7,
    hrs: 11,
    mins: 59,
    secs: 25
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.secs > 0) return { ...prev, secs: prev.secs - 1 };
        if (prev.mins > 0) return { ...prev, mins: prev.mins - 1, secs: 59 };
        if (prev.hrs > 0) return { ...prev, hrs: prev.hrs - 1, mins: 59, secs: 59 };
        if (prev.days > 0) return { ...prev, days: prev.days - 1, hrs: 23, mins: 59, secs: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full bg-[#F8F8F8] py-[5px] z-[100] overflow-hidden border-b border-slate-200 shadow-md">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Text Area */}
        <div className="flex items-center gap-2">
          <p className="text-xs md:text-sm font-black text-black uppercase tracking-tight">
            ÚLTIMAS VAGAS DISPONÍVEIS PARA O <span className="bg-[#1A1A1A] text-slate-200 px-2 py-0.5 rounded ml-1 border border-white/10 shadow-lg">ACESSO VIP</span>
          </p>
        </div>

        {/* Countdown Area */}
        <div className="flex items-center gap-3 md:gap-6 bg-black text-white px-6 py-2 rounded-xl shadow-xl border border-white/5">
          <div className="flex items-center gap-2 text-slate-400">
            <Clock className="w-5 h-5 animate-pulse" />
            <span className="text-[10px] md:text-xs font-black uppercase tracking-widest hidden lg:block">EXPIRA EM...</span>
          </div>
          <div className="flex items-center gap-3 md:gap-5">
             <div className="flex flex-col items-center min-w-[32px] md:min-w-[40px]">
                <span className="text-sm md:text-lg font-black">{String(timeLeft.days).padStart(2, '0')}</span>
                <span className="text-[7px] md:text-[8px] text-white/40 font-bold uppercase">Dias</span>
             </div>
             <div className="text-white/20 font-light text-xl">|</div>
             <div className="flex flex-col items-center min-w-[32px] md:min-w-[40px]">
                <span className="text-sm md:text-lg font-black text-slate-200">{String(timeLeft.hrs).padStart(2, '0')}</span>
                <span className="text-[7px] md:text-[8px] text-white/40 font-bold uppercase">Hrs</span>
             </div>
             <div className="text-white/20 font-light text-xl">|</div>
             <div className="flex flex-col items-center min-w-[32px] md:min-w-[40px]">
                <span className="text-sm md:text-lg font-black">{String(timeLeft.mins).padStart(2, '0')}</span>
                <span className="text-[7px] md:text-[8px] text-white/40 font-bold uppercase">Mins</span>
             </div>
             <div className="text-white/20 font-light text-xl">|</div>
             <div className="flex flex-col items-center min-w-[32px] md:min-w-[40px]">
                <span className="text-sm md:text-lg font-black text-slate-200">{String(timeLeft.secs).padStart(2, '0')}</span>
                <span className="text-[7px] md:text-[8px] text-white/40 font-bold uppercase">Segs</span>
             </div>
          </div>
        </div>

        {/* Button Area */}
        <button 
          onClick={onOpenModal}
          className="bg-[#1A1A1A] hover:bg-[#252525] text-slate-200 border border-white/10 px-8 py-2 md:py-3 rounded-lg font-black text-xs md:text-sm uppercase tracking-widest transition-all hover:scale-105 active:scale-95 shadow-[0_5px_30px_rgba(0,0,0,0.3)] flex items-center gap-2 group whitespace-nowrap"
        >
          ENTRAR COMO VIP
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};

const Logo = () => (
  <div className="flex flex-col items-start cursor-pointer">
    <img 
      src="https://wvvxstgpjodmfxpekhkf.supabase.co/storage/v1/object/public/LEGISFY/legisfy%20branco.png" 
      alt="Legisfy" 
      className="h-20 md:h-28 w-auto object-contain"
    />
  </div>
);

const Badge = () => (
  <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-red-600 border-2 border-white/20 mb-8 animate-pulse mx-auto shadow-[0_0_30px_rgba(220,38,38,0.5)]">
    <div className="w-2 h-2 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
    <span className="text-[10px] md:text-[11px] font-black text-white uppercase tracking-[0.2em]">
      RESTAM APENAS 20 VAGAS | ACESSO ANTECIPADO
    </span>
  </div>
);

const TypewriterText = ({ texts }: { texts: string[] }) => {
  const [index, setIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (!isDeleting && currentText === texts[index]) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && currentText === "") {
        setIsDeleting(false);
        setIndex((prev) => (prev + 1) % texts.length);
      } else {
        const nextChar = isDeleting 
          ? texts[index].substring(0, currentText.length - 1)
          : texts[index].substring(0, currentText.length + 1);
        setCurrentText(nextChar);
      }
    }, isDeleting ? 50 : 100);
    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, index, texts]);

  return (
    <span className="text-chrome border-r-2 border-slate-400 pr-1">
      {currentText}
    </span>
  );
};

const VipModal = ({ isOpen, onClose, onFormSubmit, formData, setFormData }: { 
  isOpen: boolean, 
  onClose: () => void, 
  onFormSubmit: (e: React.FormEvent) => void,
  formData: { name: string, email: string, whatsapp: string },
  setFormData: React.Dispatch<React.SetStateAction<{ name: string, email: string, whatsapp: string }>>
}) => {
  const formatWhatsApp = (value: string) => {
    const numbers = value.replace(/\D/g, "");
    if (numbers.length <= 2) return numbers;
    if (numbers.length <= 3) return `(${numbers.slice(0, 2)}) ${numbers.slice(2)}`;
    if (numbers.length <= 7) return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 3)} ${numbers.slice(3)}`;
    return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 3)} ${numbers.slice(3, 7)}-${numbers.slice(7, 11)}`;
  };

  const handleWhatsappChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatWhatsApp(e.target.value);
    setFormData({ ...formData, whatsapp: formatted });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          {/* Overlay */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />
          
          {/* Modal Container */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-xl p-[1px] rounded-3xl bg-gradient-to-r from-white/30 via-white/10 to-white/30 overflow-hidden shadow-2xl"
          >
            <div className="bg-[#0A0A0A] p-6 lg:p-12 rounded-3xl border border-white/5 relative flex flex-col items-center">
              {/* Reset Close Button */}
              <button 
                onClick={onClose}
                className="absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center hover:bg-white/5 transition-colors group"
              >
                <XCircle className="w-6 h-6 text-white/30 group-hover:text-white transition-colors" />
              </button>

              <Badge />
              
              <h2 className="text-xl md:text-2xl font-black text-white text-center mb-2 uppercase tracking-tight">
                ACESSO GRUPO VIP EXCLUSIVO
              </h2>
              <p className="text-xs font-bold text-white/40 mb-10 uppercase tracking-widest text-center">
                Preencha os dados abaixo e garanta sua vaga.
              </p>

              <form onSubmit={onFormSubmit} className="space-y-6 w-full">
                <div className="grid grid-cols-1 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-[0.3em] text-white/30 mb-2 px-1 text-left">Nome Completo</label>
                    <input 
                      type="text" 
                      required
                      placeholder="Ex: Vereador João Silva"
                      className="w-full px-5 py-4 lg:py-5 rounded-2xl bg-white/5 border-2 border-white/10 focus:border-white/40 focus:bg-white/10 transition-all outline-none text-sm text-white shadow-inner"
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-[0.3em] text-white/30 mb-2 px-1 text-left">WhatsApp</label>
                      <input 
                        type="text" 
                        required
                        placeholder="(00) 0 0000-0000"
                        className="w-full px-5 py-4 lg:py-5 rounded-2xl bg-white/5 border-2 border-white/10 focus:border-white/40 focus:bg-white/10 transition-all outline-none text-sm text-white shadow-inner"
                        value={formData.whatsapp}
                        onChange={handleWhatsappChange}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-[0.3em] text-white/30 mb-2 px-1 text-left">E-mail Profissional</label>
                      <input 
                        type="email" 
                        required
                        placeholder="seu@email.com"
                        className="w-full px-5 py-4 lg:py-5 rounded-2xl bg-white/5 border-2 border-white/10 focus:border-white/40 focus:bg-white/10 transition-all outline-none text-sm text-white shadow-inner"
                        value={formData.email}
                        onChange={e => setFormData({...formData, email: e.target.value})}
                      />
                    </div>
                  </div>
                </div>
                
                <button 
                  type="submit"
                  className="w-full bg-white text-black font-black py-5 lg:py-6 rounded-2xl hover:bg-zinc-200 transition-all flex items-center justify-center gap-3 group text-[10px] md:text-xs uppercase tracking-[0.3em] shadow-[0_0_50px_rgba(255,255,255,0.1)]"
                >
                  SOLICITAR ACESSO AGORA
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const SocialProof = () => (
  <div className="flex items-center gap-3">
    <div className="flex -space-x-3">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="w-8 h-8 rounded-full border-2 border-legisfy-dark overflow-hidden bg-slate-800 shadow-xl">
          <img 
            src={`https://i.pravatar.cc/100?u=legisfy_pol${i}`} 
            alt="Político" 
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
          />
        </div>
      ))}
    </div>
    <div className="flex flex-col">
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((s) => (
          <Star key={s} className="w-2.5 h-2.5 text-yellow-500 fill-yellow-500" />
        ))}
      </div>
      <span className="text-[8px] font-bold text-white/40 uppercase tracking-widest leading-none mt-0.5">
        30 Gabinetes Aguardando
      </span>
    </div>
  </div>
);

const PainSolutionSection = ({ onOpenModal }: { onOpenModal: () => void }) => {
  const points = [
    "Quem são seus eleitores",
    "Onde você é forte",
    "O que você já entregou",
    "Como sua equipe performa"
  ];

  return (
    <section className="relative z-10 py-24 lg:py-40 bg-[#F8FAFC] text-slate-900 overflow-hidden border-t border-slate-200">
      {/* Background subtle pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }} 
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Title Block */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center mb-20 lg:mb-32"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-200 text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-6">
            <AlertTriangle className="w-3 h-3" />
            Conscientização Especialista
          </div>
          <h2 className="text-2xl md:text-3xl lg:text-5xl font-montserrat font-black tracking-tighter leading-tight text-slate-950 italic">
            Você pode estar pensando: <br />
            <span className="text-[#0066FF] not-italic">“A eleição ainda está longe…”</span>
          </h2>
        </motion.div>

        {/* The Pivot */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center mb-16 lg:mb-24"
        >
          <p className="text-lg lg:text-xl text-slate-500 font-medium italic">
            Mas quem entende de mandato sabe:
          </p>
        </motion.div>

        {/* Content Section */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-stretch mb-24 lg:mb-40">
           <motion.div 
             initial={{ opacity: 0, x: -30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             className="flex flex-col justify-center space-y-6 lg:space-y-8"
           >
              <h3 className="text-3xl lg:text-5xl font-montserrat font-black text-slate-950 uppercase leading-tight tracking-tighter">
                Eleição não se ganha no último ano.
              </h3>
              <p className="text-2xl lg:text-3xl font-montserrat font-bold text-[#0066FF] uppercase tracking-tighter">
                Se constrói durante todo o mandato.
              </p>
           </motion.div>

           <motion.div 
             initial={{ opacity: 0, x: 30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             className="bg-white p-8 lg:p-14 rounded-[2.5rem] border border-slate-200 shadow-[0_20px_50px_rgba(0,0,0,0.05)] flex flex-col justify-between"
           >
              <p className="text-lg lg:text-xl font-black text-slate-900 mb-8 uppercase tracking-tight">É agora que se define:</p>
              <div className="space-y-6">
                 {points.map((pt, i) => (
                    <div key={i} className="flex items-center gap-5 group">
                       <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-900 group-hover:bg-slate-900 group-hover:text-white transition-colors duration-300">
                          <CheckCircle2 className="w-6 h-6" />
                       </div>
                       <span className="text-lg lg:text-xl font-bold text-slate-700 tracking-tight">{pt}</span>
                    </div>
                 ))}
              </div>
           </motion.div>
        </div>

        {/* Highlit Section (2028) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative max-w-5xl mx-auto"
        >
           <div className="bg-slate-950 text-white p-12 lg:p-24 rounded-[3.5rem] shadow-2xl relative overflow-hidden text-center">
              <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 blur-[120px] rounded-full -mr-48 -mt-48" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-slate-400/5 blur-[100px] rounded-full -ml-32 -mb-32" />
              
              <div className="relative z-10 space-y-8 flex flex-col items-center">
                 <div className="space-y-4">
                    <h4 className="text-3xl lg:text-6xl font-montserrat font-black uppercase tracking-tighter leading-tight text-white">
                       Em 2028, não vence quem começa.
                    </h4>
                    <h4 className="text-3xl lg:text-6xl font-montserrat font-black text-[#0066FF] uppercase tracking-tighter leading-tight">
                       Vence quem já vem pronto.
                    </h4>
                 </div>

                 <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onOpenModal}
                    className="bg-white text-black px-8 py-4 lg:px-12 lg:py-5 rounded-2xl font-black text-xs lg:text-sm uppercase tracking-[0.2em] shadow-xl hover:bg-slate-100 transition-all flex items-center gap-3 group"
                 >
                    Garantir minha vaga
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                 </motion.button>
              </div>
           </div>
        </motion.div>
      </div>
    </section>
  );
};

const MissionSection = ({ onOpenModal }: { onOpenModal: () => void }) => {
  const bullets = [
    { text: "Organiza eleitores e demandas", icon: Users },
    { text: "Centraliza tudo em um só lugar", icon: Layers },
    { text: "Dá clareza sobre o que está sendo feito", icon: Eye }
  ];

  return (
    <section className="relative z-10 py-32 lg:py-48 bg-[#050505] text-white overflow-hidden border-t border-white/5">
      {/* Heritage grid background from Hero */}
      <div className="absolute inset-0 bg-diamond-grid opacity-20 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-transparent to-[#050505] opacity-60 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-16 lg:gap-32 items-start">
          
          {/* Main Content - Left */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-start"
          >
            <span className="text-slate-500 text-[10px] font-bold uppercase tracking-[0.3em] mb-6">
              A missão da Legisfy
            </span>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-montserrat font-bold tracking-tight leading-[1.1] mb-8 text-white">
              É por isso que a <br />
              Legisfy está sendo construída.
            </h2>

            <p className="text-lg md:text-xl text-slate-400 leading-relaxed max-w-xl mb-12">
              Para transformar gabinetes desorganizados em operações com controle e resultado.
            </p>

            <motion.button
               whileHover={{ scale: 1.02, backgroundColor: "#f8fafc" }}
               whileTap={{ scale: 0.98 }}
               onClick={onOpenModal}
               className="bg-white text-black px-10 py-4.5 rounded-lg font-bold text-sm lg:text-base transition-all shadow-2xl shadow-white/5"
            >
               Entrar no acesso antecipado
            </motion.button>
          </motion.div>

          {/* Support Content - Right */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:mt-32"
          >
            <div className="flex flex-col">
              {bullets.map((bullet, i) => (
                <div 
                  key={i} 
                  className="py-6 border-b border-white/5 last:border-0 flex items-center gap-5 text-slate-300 font-medium group transition-all"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#0066FF] group-hover:bg-[#0066FF] group-hover:text-white transition-all duration-300">
                    <bullet.icon className="w-5 h-5" />
                  </div>
                  <span className="text-sm lg:text-lg group-hover:text-white leading-tight">{bullet.text}</span>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

const VideoSection = ({ onOpenModal }: { onOpenModal: () => void }) => (
  <section className="relative z-10 py-10 lg:py-20 bg-legisfy-dark text-white overflow-hidden border-t border-white/5">
    {/* Heritage grid background */}
    <div className="absolute inset-0 bg-diamond-grid opacity-10 pointer-events-none" />
    
    <div className="max-w-4xl mx-auto px-6 relative z-10 flex flex-col items-center">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mb-6 lg:mb-8"
      >
        <span className="text-[#0066FF] text-[8px] lg:text-[10px] font-bold uppercase tracking-[0.3em] mb-4 block">
          ACESSO EXCLUSIVO
        </span>
        <h2 className="text-lg md:text-2xl lg:text-4xl font-montserrat font-bold tracking-tight leading-tight text-white uppercase italic">
          Você terá acesso de <span className="text-chrome not-italic">01 ANO</span> da mais nova tecnologia para gabinetes de vereadores
        </h2>
      </motion.div>

      {/* Video Container */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="w-full relative aspect-video rounded-3xl overflow-hidden border border-white/10 shadow-[0_20px_100px_rgba(255,255,255,0.05)] bg-[#0A0A0A]"
      >
        <iframe 
          className="absolute inset-0 w-full h-full"
          src="https://www.youtube.com/embed/1UdgXWhbAkQ" 
          title="Legisfy Teaser"
          frameBorder="0" 
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
          referrerPolicy="strict-origin-when-cross-origin" 
          allowFullScreen
        ></iframe>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="flex flex-col items-center gap-8 mt-8"
      >
        <p className="text-sm lg:text-base text-slate-400 font-medium text-center max-w-2xl leading-relaxed">
          Faça parte do nosso seleto grupo VIP e antecipe seu acesso. Garanto que você nunca viu isso antes...
        </p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onOpenModal}
          className="bg-chrome text-slate-900 px-10 py-4 lg:px-12 lg:py-5 rounded-2xl font-black text-xs md:text-sm uppercase tracking-[0.2em] flex items-center gap-3 group shadow-[0_20px_50px_rgba(255,255,255,0.1)] border border-white/20 whitespace-nowrap"
        >
          ENTRAR NO GRUPO VIP AGORA
          <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </motion.button>
      </motion.div>
    </div>
  </section>
);

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', whatsapp: '' });

  // Configuração do Supabase
  const supabaseUrl = "https://wvvxstgpjodmfxpekhkf.supabase.co";
  const supabaseAnonKey = "sb_publishable_-HQPmdJtVkte0Uxh2d-wkg_tMCSmwZD";
  const supabase = createClient(supabaseUrl, supabaseAnonKey);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Envia os dados para a tabela "pre-lancamento" do Supabase
    try {
      const { error } = await supabase
        .from('pre-lancamento')
        .insert([
          { 
            name: formData.name, 
            whatsapp: formData.whatsapp, 
            email: formData.email 
          }
        ]);
      
      if (error) throw error;
      console.log("Dados salvos no Supabase com sucesso!");
    } catch (error) {
      console.error("Erro ao salvar dados no Supabase:", error);
    }

    setSubmitted(true);
    setIsModalOpen(false);
    setTimeout(() => {
        window.location.href = "https://chat.whatsapp.com/LkbxO39fHkp1hGjKm6Yiud?mode=gi_t";
    }, 100);
  };

  return (
    <div className="min-h-screen bg-legisfy-dark text-white overflow-x-hidden selection:bg-white selection:text-black pt-[200px] md:pt-[100px] lg:pt-[80px]">
      <TopBanner onOpenModal={() => setIsModalOpen(true)} />
      
      <VipModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onFormSubmit={handleSubmit}
        formData={formData}
        setFormData={setFormData}
      />
      {/* Background Effects */}
      <div className="fixed inset-0 bg-mesh opacity-40 pointer-events-none" />
      <div className="fixed inset-0 bg-diamond-grid opacity-30 pointer-events-none" />
      
      {/* Hero Section - Optimized for Above the Fold */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 min-h-[calc(100vh-80px)] lg:min-h-screen flex items-center py-12 lg:py-0">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center w-full -mt-4 lg:-mt-12">
          
          {/* Left Column: Logo + Copy + Form */}
          <motion.div
             initial={{ opacity: 0, x: -30 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ duration: 0.8 }}
             className="flex flex-col items-start gap-3"
          >
            <Logo />
            
            <h1 className="text-xl md:text-2xl lg:text-4xl font-montserrat font-bold tracking-tight leading-tight mb-2 text-chrome max-w-lg">
              Receba o acesso antecipado da <span className="text-chrome">mais nova tecnologia para gabinetes de Vereadores.</span>
            </h1>

            <p className="text-xs md:text-sm text-white/50 max-w-sm font-medium leading-relaxed mb-10">
              Demandas organizadas, indicações monitoradas, eleitores próximos e 
              assessores produtivos. A estrutura completa em um único sistema.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-6">
              <SocialProof />
              <motion.button
                 whileHover={{ scale: 1.05 }}
                 whileTap={{ scale: 0.95 }}
                 onClick={() => setIsModalOpen(true)}
                 className="bg-chrome text-slate-900 px-7 py-3.5 lg:px-8 lg:py-4 rounded-xl font-black text-[11px] lg:text-xs uppercase tracking-[0.2em] flex items-center gap-3 group shadow-[0_10px_40px_rgba(255,255,255,0.1)] border border-white/20 whitespace-nowrap"
              >
                 QUERO MEU ACESSO VIP
                 <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </div>

            <div className="mt-8 flex items-center gap-6 text-white/40">
               <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Seguro</span>
               </div>
               <div className="flex items-center gap-2">
                  <Star className="w-4 h-4 fill-white/10 border-none" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Premium</span>
               </div>
            </div>
          </motion.div>

          {/* Right Column: 3D Dashboard Interaction */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 50 }}
            animate={{ opacity: 1, scale: 1, x: 20 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative flex items-center justify-center pt-8 lg:pt-0 lg:translate-x-12"
          >
            <div className="relative w-full max-w-md lg:max-w-2xl">
                {/* Main Dashboard Image Container */}
                <div className="relative z-10 p-1 bg-white/5 backdrop-blur-sm rounded-[1.5rem] lg:rounded-[2rem] border border-white/10 shadow-[0_0_100px_rgba(255,255,255,0.05)] overflow-hidden group">
                   <div className="absolute inset-0 bg-gradient-to-tr from-legisfy-cyan/10 via-transparent to-white/5 opacity-50" />
                   <img 
                     src="https://wvvxstgpjodmfxpekhkf.supabase.co/storage/v1/object/public/LEGISFY/dash%20legisfy.png" 
                     alt="Legisfy Dashboard" 
                     className="w-full h-auto rounded-[1.2rem] lg:rounded-[1.5rem] shadow-2xl relative z-10 transition-transform duration-700 group-hover:scale-[1.02]"
                   />
                </div>

                {/* Floating 3D Elements */}
                
                {/* Envio de Mensagem */}
                <motion.div 
                   animate={{ y: [0, -15, 0], x: [0, 5, 0] }}
                   transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                   className="absolute -top-6 -right-8 z-30 glass p-3 lg:p-4 rounded-2xl border-white/20 backdrop-blur-3xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex items-center gap-3"
                >
                   <div className="w-8 h-8 lg:w-10 lg:h-10 bg-white rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.4)]">
                      <Send className="w-4 h-4 lg:w-5 lg:h-5 text-black" />
                   </div>
                   <div>
                      <p className="text-[7px] lg:text-[9px] text-white/40 uppercase font-bold tracking-widest">Disparo em Massa</p>
                      <p className="text-[10px] lg:text-xs font-bold">Mensagens enviadas</p>
                   </div>
                </motion.div>

                {/* Cadastro de Eleitor */}
                <motion.div 
                   animate={{ y: [0, 15, 0], x: [0, -5, 0] }}
                   transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                   className="absolute -bottom-8 -left-8 z-30 glass p-3 lg:p-4 rounded-2xl border-white/20 backdrop-blur-3xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex items-center gap-3"
                >
                   <div className="w-8 h-8 lg:w-10 lg:h-10 bg-white rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.2)]">
                      <UserPlus className="w-4 h-4 lg:w-5 lg:h-5 text-black" />
                   </div>
                   <div>
                      <p className="text-[7px] lg:text-[9px] text-white/40 uppercase font-bold tracking-widest">Base de Dados</p>
                      <p className="text-[10px] lg:text-xs font-bold">Novo Eleitor Cadastrado</p>
                   </div>
                </motion.div>

                {/* Gráficos */}
                <motion.div 
                   animate={{ scale: [1, 1.05, 1], rotate: [0, 2, 0] }}
                   transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                   className="absolute top-1/4 -left-12 z-20 glass p-2 lg:p-3 rounded-xl border-white/10 backdrop-blur-2xl shadow-2xl"
                >
                   <BarChart3 className="w-5 h-5 lg:w-8 lg:h-8 text-white" />
                </motion.div>

                {/* Mapas */}
                <motion.div 
                   animate={{ scale: [1, 1.1, 1], rotate: [0, -3, 0] }}
                   transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                   className="absolute bottom-1/4 -right-12 z-20 glass p-2 lg:p-3 rounded-xl border-white/10 backdrop-blur-2xl shadow-2xl"
                >
                   <MapPin className="w-5 h-5 lg:w-8 lg:h-8 text-white/70" />
                </motion.div>

                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-white/5 blur-[120px] rounded-full -z-10" />
            </div>
          </motion.div>

        </div>
      </main>

      <VideoSection onOpenModal={() => setIsModalOpen(true)} />

      <PainSolutionSection onOpenModal={() => setIsModalOpen(true)} />
      <MissionSection onOpenModal={() => setIsModalOpen(true)} />
      
      {/* Footer */}
      <footer className="relative z-10 py-20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex flex-col items-center md:items-start gap-4">
             <div className="flex items-center">
                <img 
                  src="https://wvvxstgpjodmfxpekhkf.supabase.co/storage/v1/object/public/LEGISFY/legisfy%20branco.png" 
                  alt="Legisfy Logo" 
                  className="h-12 md:h-20 w-auto opacity-90 hover:opacity-100 transition-opacity" 
                />
             </div>
             <p className="text-white/20 text-xs font-medium uppercase tracking-widest">Tecnologia de Elite para Mandatos de Elite</p>
          </div>
          <div className="flex gap-8">
            <a href="#" className="text-xs font-bold uppercase tracking-widest text-white/40 hover:text-white transition-colors">Instagram</a>
            <a href="#" className="text-xs font-bold uppercase tracking-widest text-white/40 hover:text-white transition-colors">LinkedIn</a>
            <a href="#" className="text-xs font-bold uppercase tracking-widest text-white/40 hover:text-white transition-colors">Contato</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
