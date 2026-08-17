import React from 'react';
import { IMAGES } from '../data/content';
import { getWhatsAppLink } from '../types';
import { 
  Building, 
  ShieldCheck, 
  Award, 
  Sparkles, 
  MessageCircle, 
  CheckCircle2,
  TrendingUp,
  Zap
} from 'lucide-react';

export const PartnershipCredibility: React.FC = () => {
  return (
    <section className="relative py-16 md:py-24 bg-[#0A3D2A] border-t border-[#C9A227]/20">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel text-xs uppercase tracking-[0.3em] font-semibold text-[#C9A227] mb-4 border border-[#C9A227]/30">
            <Award className="w-3.5 h-3.5 text-[#C9A227]" />
            <span>Solidez, Segurança & Confiança</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white tracking-tight leading-tight">
            Parceria de Credibilidade: <span className="text-[#00C853]">iGreen</span> + <span className="text-white">Vibra</span> & <span className="underline decoration-[#C9A227] underline-offset-8 text-[#EED484]">Comerc Energia</span>
          </h2>
          <p className="text-white/70 text-base sm:text-lg font-light mt-4">
            A força das maiores gigantes de energia do Brasil garantindo a entrega, solidez e o fornecimento contínuo de créditos sustentáveis na sua conta.
          </p>
        </div>

        {/* Content Box with mandatory image in Glass Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center glass-panel rounded-3xl border border-[#C9A227]/30 p-6 sm:p-10 shadow-2xl backdrop-blur-xl bg-[#0A3D2A]/90">
          
          {/* Left Column: Mandatory Partnership Image */}
          <div className="lg:col-span-6 relative flex justify-center">
            <div className="relative rounded-2xl overflow-hidden glass-panel p-2 border border-[#C9A227]/40 shadow-xl w-full max-w-lg">
              <img
                src={IMAGES.partnershipVibra}
                alt="iGreen Energy, Vibra e Comerc Energia - Parceria de Credibilidade e Solidez Nacional"
                className="w-full h-auto object-cover rounded-xl"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>

          {/* Right Column: Key Institutional Guarantees */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <h3 className="text-2xl font-serif font-bold text-white mb-4">
              Por que você pode confiar de olhos fechados?
            </h3>
            
            <div className="space-y-4 text-white/75 text-sm leading-relaxed mb-6 font-light">
              <p>
                A <strong className="text-white font-semibold">iGreen Energy</strong> atua em forte aliança estratégica com a <strong className="text-[#EED484] font-semibold">Vibra Energia</strong> (líder nacional em energia e combustíveis) e a <strong className="text-[#EED484] font-semibold">Comerc Energia</strong> (uma das maiores geradoras de energia renovável e soluções sustentáveis do país).
              </p>
              <p>
                Essa união proporciona capacidade estrutural, financeira e regulatória para fornecer energia limpa em larga escala, atendendo clientes residenciais, comerciais e industriais em múltiplas concessionárias por todo o território nacional.
              </p>
            </div>

            {/* Trust Checklist */}
            <div className="space-y-3 mb-8">
              <div className="flex items-start gap-3 p-3 rounded-xl glass-panel border border-[#C9A227]/20">
                <ShieldCheck className="w-5 h-5 text-[#00C853] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-serif font-bold text-white">Regulamentação ANEEL & CCEE</h4>
                  <p className="text-xs text-white/70 font-light">Total conformidade com a Lei Federal 14.300 e o marco regulatório do setor elétrico.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-xl glass-panel border border-[#C9A227]/20">
                <CheckCircle2 className="w-5 h-5 text-[#C9A227] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-serif font-bold text-white">Segurança no Fornecimento com Vibra & Comerc</h4>
                  <p className="text-xs text-white/70 font-light">Sua concessionária continua distribuindo a energia normalmente com o desconto embutido garantido pelas usinas parceiras.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-xl glass-panel border border-[#C9A227]/20">
                <TrendingUp className="w-5 h-5 text-[#00C853] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-serif font-bold text-white">Milhares de Clientes Atendidos em Todo o Brasil</h4>
                  <p className="text-xs text-white/70 font-light">Economia real gerada todos os meses com solidez institucional de grandes corporações.</p>
                </div>
              </div>
            </div>

            {/* Direct CTA */}
            <a
              id="credibility-whatsapp-btn"
              href={getWhatsAppLink("Olá Carlos! Quero tirar dúvidas sobre a segurança e funcionamento da iGreen Energy.")}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-button py-3.5 px-6 rounded-xl flex items-center justify-center gap-2.5 text-xs sm:text-sm font-bold uppercase tracking-wider shadow-lg w-full sm:w-auto"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>Tirar Dúvidas sobre Segurança</span>
            </a>

          </div>

        </div>

      </div>
    </section>
  );
};
