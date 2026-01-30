
import React from 'react';
import { MOCK_RECIPES, TESTIMONIALS } from './constants';
import RecipeCard from './components/RecipeCard';

// Declarando fbq globalmente para o TypeScript não reclamar
declare global {
  interface Window {
    fbq: any;
  }
}

const App: React.FC = () => {
  const checkoutUrl = "https://pay.kiwify.com.br/Y4Cuat4?afid=pDTjfJQy";

  const handleCheckout = (e: React.MouseEvent) => {
    e.preventDefault();
    
    // Dispara o evento de rastreamento do Facebook
    if (typeof window.fbq === 'function') {
      window.fbq('track', 'InitiateCheckout');
    }
    
    // Redireciona via navegação real (Kiwify não aceita iframe)
    window.open(checkoutUrl, '_blank');
  };

  return (
    <div className="min-h-screen selection:bg-emerald-100 selection:text-emerald-900 font-normal text-slate-900">
      {/* Promo Bar */}
      <div className="bg-emerald-900 text-white text-center py-2 px-4 text-xs md:text-sm font-bold tracking-wide">
        ⚡ OFERTA ESPECIAL: 70% DE DESCONTO NAS PRÓXIMAS 24 HORAS!
      </div>

      {/* Hero Section */}
      <header id="home" className="relative pt-12 pb-10 md:pt-20 md:pb-12 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-emerald-50 via-white to-white px-6 overflow-hidden">
        <div className="absolute top-20 -right-20 w-96 h-96 bg-emerald-100/50 rounded-full blur-[100px] -z-10 animate-pulse"></div>
        <div className="absolute top-1/2 -left-20 w-64 h-64 bg-teal-50/50 rounded-full blur-[80px] -z-10"></div>
        
        <div className="container mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 animate-in fade-in slide-in-from-left-12 duration-1000">
            <div className="inline-flex items-center gap-2 bg-emerald-100/80 backdrop-blur-sm text-emerald-700 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest border border-emerald-200">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Nutrição Canina & Felina
            </div>
            
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold leading-[1.1] text-slate-900 tracking-tight">
                30 Receitas Saudáveis para seu Pet – <br />
                <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">PDF Pronto para Download!</span>
              </h1>
              
              <div className="pt-2 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300">
                <img 
                  src="https://i.imgur.com/6jrXI3L.png" 
                  alt="Visual da Headline" 
                  className="w-full max-w-md rounded-2xl shadow-xl shadow-emerald-900/10 border border-emerald-50"
                />
              </div>
            </div>
            
            <p className="text-xl text-slate-600 leading-relaxed max-w-xl font-normal">
              Deixe seu cão feliz e saudável! <span className="text-slate-900 font-bold">Baixe agora o PDF</span> com 30 receitas práticas e nutritivas.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5">
              {/* Botão Hero - Verde Pulsante com onClick para Pixel e Redirecionamento */}
              <button 
                onClick={handleCheckout}
                className="animate-soft-pulse group relative bg-emerald-600 text-white text-center px-10 py-5 rounded-2xl font-bold text-xl hover:bg-emerald-700 transition-all shadow-2xl shadow-emerald-200 hover:-translate-y-1 active:translate-y-0 overflow-hidden"
              >
                <span className="relative z-10">GARANTIR MEU ACESSO</span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
              </button>
              <div className="flex flex-col justify-center">
                <div className="flex items-center gap-1 text-amber-400 text-lg">
                  ★★★★★
                </div>
                <p className="text-slate-500 text-sm font-bold">Aprovado por Veterinários</p>
              </div>
            </div>

            <div className="flex items-center gap-6 pt-4">
              <div className="flex -space-x-3">
                {[45, 64, 91, 102].map(i => (
                  <img key={i} className="w-12 h-12 rounded-full border-4 border-white shadow-sm hover:z-10 transition-transform hover:scale-110" src={`https://picsum.photos/id/${i}/100/100`} alt="User" />
                ))}
                <div className="w-12 h-12 rounded-full border-4 border-white bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-bold shadow-sm">+5k</div>
              </div>
              <div className="h-10 w-px bg-slate-200"></div>
              <div>
                <p className="text-slate-900 font-bold leading-none">Junte-se à comunidade</p>
                <p className="text-slate-500 text-sm mt-1 font-normal">Donos de pets apaixonados</p>
              </div>
            </div>
          </div>

          <div className="relative animate-in fade-in zoom-in duration-1000 delay-200 lg:ml-auto">
            <div className="relative z-10 bg-white p-4 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.1)] rotate-2 hover:rotate-0 transition-transform duration-500">
              <img 
                src="https://i.imgur.com/yWvrXw9.png" 
                alt="Guia Pet Chef" 
                className="rounded-[2rem] w-full object-cover h-[450px] lg:h-[550px]"
              />
              
              <div className="absolute -top-12 -left-12 bg-white/90 backdrop-blur-md p-5 rounded-3xl shadow-xl z-20 border border-emerald-50 hidden md:flex items-center gap-4 animate-bounce duration-[3000ms]">
                <div className="bg-emerald-100 w-12 h-12 rounded-2xl flex items-center justify-center text-2xl">🥦</div>
                <div>
                  <p className="text-emerald-700 font-bold leading-none">100%</p>
                  <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mt-1">Ingredientes Naturais</p>
                </div>
              </div>

              <div className="absolute -bottom-8 -right-8 bg-slate-900 p-6 rounded-3xl shadow-2xl z-20 text-white hidden md:block max-w-[200px] border border-slate-800">
                <div className="flex gap-1 mb-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                  <div className="w-2 h-2 rounded-full bg-emerald-500/50"></div>
                </div>
                <p className="font-bold text-sm">Receitas para brilho no pelo e mais energia!</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Features Section */}
      <section className="pt-12 pb-24 bg-white px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">O que você vai receber</h2>
            <div className="w-20 h-1.5 bg-emerald-500 mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="group p-8 rounded-[2rem] bg-slate-50 border border-slate-100 space-y-4 hover:bg-emerald-50 transition-all hover:shadow-xl hover:shadow-emerald-100/50 hover:-translate-y-1">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-3xl shadow-sm group-hover:scale-110 transition-transform">📖</div>
              <h3 className="text-xl font-bold text-slate-900">Guia Digital Completo</h3>
              <p className="text-slate-600 leading-relaxed font-normal">
                <span className="text-emerald-600 font-bold">30 receitas detalhadas</span>, de <span className="text-slate-900 font-bold">petiscos rápidos</span> a <span className="text-slate-900 font-bold">pratos gourmets</span> para ocasiões especiais.
              </p>
            </div>
            <div className="group p-8 rounded-[2rem] bg-slate-50 border border-slate-100 space-y-4 hover:bg-emerald-50 transition-all hover:shadow-xl hover:shadow-emerald-100/50 hover:-translate-y-1">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-3xl shadow-sm group-hover:scale-110 transition-transform">🧪</div>
              <h3 className="text-xl font-bold text-slate-900">Manual Proibido</h3>
              <p className="text-slate-600 leading-relaxed font-normal">
                Uma <span className="text-emerald-600 font-bold">lista definitiva</span> do que <span className="text-slate-900 font-bold">nunca dar ao seu pet</span> para <span className="text-slate-900 font-bold">evitar intoxicações</span> e emergências.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 overflow-hidden relative bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-emerald-50 via-white to-white">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-500"></div>
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 tracking-tight">Histórias de Sucesso 🐾</h2>
            <p className="text-slate-600 font-normal">Veja o que os pais de pet estão dizendo sobre a transformação na saúde de seus bichinhos.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {TESTIMONIALS.map(t => (
              <div key={t.id} className="bg-white/80 backdrop-blur-md p-8 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-emerald-900/5 relative group hover:border-emerald-500/50 transition-all hover:-translate-y-1">
                <p className="text-xl italic text-slate-700 mb-8 leading-relaxed font-normal">"{t.content}"</p>
                <div className="flex items-center gap-4">
                  <img src={t.avatar} alt={t.name} className="w-14 h-14 rounded-full border-2 border-emerald-500 group-hover:scale-110 transition-transform" />
                  <div>
                    <p className="font-bold text-emerald-600">{t.name}</p>
                    <p className="text-slate-500 text-sm font-normal">{t.petName}</p>
                  </div>
                </div>
                <div className="absolute top-8 right-8 text-8xl text-emerald-500/10 select-none font-serif">“</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing / CTA Section */}
      <section id="buy" className="py-32 px-6 overflow-hidden relative bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-emerald-50 via-white to-white">
        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="bg-white rounded-[3.5rem] p-8 md:p-20 text-slate-900 shadow-[0_50px_100px_rgba(16,185,129,0.1)] flex flex-col lg:flex-row items-center gap-16 border border-emerald-50">
            <div className="flex-1 space-y-8">
              <div className="space-y-4">
                <h2 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight">Chegou a hora de mudar o <span className="text-emerald-600">futuro do seu pet.</span></h2>
                <div className="pb-4 animate-in fade-in slide-in-from-bottom-2 duration-700">
                  <img 
                    src="https://i.imgur.com/6jrXI3L.png" 
                    alt="Chamada para Ação" 
                    className="w-full max-w-sm rounded-2xl shadow-lg border border-emerald-50/50"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "Acesso Vitalício", 
                  "30 Receitas Saudáveis", 
                  "Lista de Alimentos Proibidos", 
                  "Dicas de Preparo", 
                  "Guia de Nutrientes", 
                  "Garantia Incondicional"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="bg-emerald-100 p-1.5 rounded-full text-emerald-600">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                    </div>
                    <p className="font-bold text-sm text-slate-700">{item}</p>
                  </div>
                ))}
              </div>
              
              <div className="pt-8 border-t border-slate-100">
                <div className="flex items-center gap-4 mb-2">
                  <span className="text-slate-400 line-through text-2xl font-bold">R$ 97,00</span>
                  <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-lg text-xs font-bold">70% OFF</span>
                </div>
                <div className="flex items-end gap-3 mb-8">
                  <span className="text-emerald-600 text-7xl font-bold tracking-tighter">R$ 19,90</span>
                  <span className="text-slate-500 mb-2 font-bold">à vista</span>
                </div>
                
                {/* Botão Seção Preço - Verde Pulsante com onClick para Pixel e Redirecionamento */}
                <button 
                  onClick={handleCheckout}
                  className="animate-soft-pulse group relative w-full bg-emerald-600 text-white py-7 rounded-[2rem] text-2xl font-bold hover:bg-emerald-700 transition-all shadow-2xl shadow-emerald-200 active:scale-95 overflow-hidden flex items-center justify-center"
                >
                  <span className="relative z-10">SIM! QUERO MEU PET SAUDÁVEL</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite]"></div>
                </button>
                
                <div className="flex flex-col sm:flex-row items-center justify-between mt-8 gap-4">
                  <p className="text-slate-400 text-sm font-bold flex items-center gap-2">
                    🛡️ Compra 100% Segura
                  </p>
                  <div className="flex gap-4 opacity-40">
                    <span className="font-bold text-xs">VISA</span>
                    <span className="font-bold text-xs">MASTERCARD</span>
                    <span className="font-bold text-xs">PIX</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex-1 relative lg:max-w-md w-full">
              <div className="absolute -inset-4 bg-emerald-100 rounded-[3rem] -rotate-3 -z-10"></div>
              <img src="https://i.imgur.com/yWvrXw9.png" alt="Pet Guide Mockup" className="rounded-[2.5rem] shadow-2xl w-full rotate-3 transition-transform duration-500" />
              <div className="absolute -top-10 -right-10 bg-amber-500 text-white p-8 rounded-full shadow-2xl font-bold text-center -rotate-12 flex flex-col justify-center items-center w-36 h-36 border-8 border-white animate-pulse">
                <p className="text-[10px] uppercase tracking-tighter">Oferta</p>
                <p className="text-2xl leading-none">R$ 19</p>
                <p className="text-[10px] uppercase tracking-tighter font-bold text-white/80">Limitada</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Guarantee Section */}
      <section className="py-24 bg-white px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="relative bg-slate-50 rounded-[3rem] p-8 md:p-16 border border-slate-200 shadow-2xl overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-100/40 rounded-full blur-3xl -z-10 group-hover:bg-emerald-200/40 transition-colors duration-700"></div>
            
            <div className="flex flex-col md:flex-row items-center gap-16 relative z-10">
              <div className="shrink-0 relative group">
                <div className="relative w-48 h-48 flex items-center justify-center animate-in zoom-in duration-1000">
                  <svg className="absolute inset-0 w-full h-full drop-shadow-2xl" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M100 10L112.361 22.3607H130L142.361 34.7214V52.3607L154.721 64.7214L154.721 82.3607L167.082 94.7214L167.082 112.361L154.721 124.721L154.721 142.361L142.361 154.721V172.361L130 184.721H112.361L100 197.082L87.6393 184.721H70L57.6393 172.361V154.721L45.2786 142.361L45.2786 124.721L32.918 112.361L32.918 94.7214L45.2786 82.3607L45.2786 64.7214L57.6393 52.3607V34.7214L70 22.3607H87.6393L100 10Z" fill="#10B981" />
                    <circle cx="100" cy="100" r="70" fill="white" />
                    <circle cx="100" cy="100" r="64" fill="#065F46" />
                    <circle cx="100" cy="100" r="60" fill="white" />
                  </svg>
                  <div className="relative z-10 text-center">
                    <span className="block text-4xl md:text-5xl font-black text-emerald-600 leading-none">7</span>
                    <span className="block text-[10px] md:text-xs font-bold text-emerald-800 uppercase tracking-[0.15em] mt-1">Dias de</span>
                    <span className="block text-[10px] md:text-xs font-bold text-emerald-800 uppercase tracking-[0.15em]">Garantia</span>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/40 to-white/0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000 rotate-12 pointer-events-none"></div>
                </div>
              </div>
              
              <div className="flex-1 space-y-6 text-center md:text-left">
                <div className="inline-flex items-center gap-2 bg-emerald-100 px-3 py-1 rounded-full text-emerald-700 text-xs font-bold uppercase tracking-widest">
                  🛡️ Selo de Confiança PetChef
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
                  Sua satisfação <br className="hidden md:block"/> ou seu <span className="text-emerald-600">dinheiro de volta.</span>
                </h2>
                <div className="space-y-4">
                  <p className="text-slate-600 leading-relaxed font-normal text-lg">
                    Damos a você <span className="text-slate-900 font-bold">7 dias completos</span> para testar nossas receitas e ver a reação do seu melhor amigo.
                  </p>
                  <p className="text-slate-500 leading-relaxed font-normal text-sm italic">
                    "Sem letras miúdas, sem pegadinhas. Se não servir para o seu pet, não serve para nós. Devolvemos 100% do seu investimento com apenas um clique."
                  </p>
                </div>
                
                <div className="flex flex-wrap justify-center md:justify-start gap-4 pt-4">
                  <div className="flex items-center gap-2 text-emerald-600 font-bold text-xs uppercase tracking-tighter">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>
                    Compra Protegida
                  </div>
                  <div className="flex items-center gap-2 text-emerald-600 font-bold text-xs uppercase tracking-tighter">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>
                    Reembolso Instantâneo
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-24 bg-slate-950 text-slate-500 px-6">
        <div className="container mx-auto max-w-6xl text-center">
          <div className="flex items-center justify-center gap-2 text-white mb-8">
            <span className="text-3xl">🐾</span>
            <span className="text-2xl font-bold tracking-tighter">PetChef AI</span>
          </div>
          <p className="max-w-2xl mx-auto mb-12 text-slate-400 leading-relaxed font-normal">
            Saúde pet começa no prato. Junte-se a milhares de famílias que estão proporcionando uma vida mais longa e vibrante para seus melhores amigos.
          </p>
          <div className="flex justify-center gap-8 mb-16 text-sm font-bold text-white/50">
            <a href="#" className="hover:text-emerald-500 transition-colors font-normal">Termos</a>
            <a href="#" className="hover:text-emerald-500 transition-colors font-normal">Privacidade</a>
            <a href="#" className="hover:text-emerald-500 transition-colors font-normal">Afiliados</a>
          </div>
          <div className="pt-12 border-t border-white/5">
            <p className="text-xs uppercase tracking-[0.2em] font-bold opacity-30">© 2026 PetChef AI Digital Products. All Rights Reserved.</p>
            <p className="mt-6 text-[10px] max-w-lg mx-auto leading-relaxed opacity-20 italic font-normal">
              Atenção: Este conteúdo é informativo e não substitui a consulta veterinária. Sempre consulte um profissional antes de fazer mudanças drásticas na dieta do seu pet.
            </p>
          </div>
        </div>
      </footer>
      
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
        @keyframes soft-pulse {
          0% { transform: scale(1); box-shadow: 0 20px 50px rgba(16, 185, 129, 0.1); }
          50% { transform: scale(1.05); box-shadow: 0 25px 60px rgba(16, 185, 129, 0.3); }
          100% { transform: scale(1); box-shadow: 0 20px 50px rgba(16, 185, 129, 0.1); }
        }
        .animate-soft-pulse {
          animation: soft-pulse 2s infinite ease-in-out;
        }
        html { scroll-behavior: smooth; }
      `}} />
    </div>
  );
};

export default App;
