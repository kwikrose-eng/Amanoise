import { motion } from 'motion/react';
import { 
  Zap, 
  Target, 
  TrendingUp, 
  ShieldCheck, 
  Users, 
  ChevronRight,
  ArrowUpRight,
  Sparkles,
  BarChart3,
  Rocket
} from 'lucide-react';
import ChatAgent from './ChatAgent';
import PaymentFlow from './PaymentFlow';

export default function LandingPage() {
  const scrollToPayment = () => {
    document.getElementById('buy-now')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div id="landing-page" className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-zinc-800 bg-ink/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brand rounded-lg flex items-center justify-center text-ink">
              <Zap size={18} />
            </div>
            <span className="font-bold text-xl tracking-tighter uppercase">Amonize</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
            <a href="#benefits" className="hover:text-white transition-colors">Benefits</a>
            <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
            <button onClick={scrollToPayment} className="bg-white text-ink px-5 py-2 rounded-full hover:bg-zinc-200 transition-colors">
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-40 pb-20 px-6 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-brand/5 blur-[120px] rounded-full -z-10" />
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-full text-zinc-400 text-xs font-bold uppercase tracking-widest mb-8"
          >
            <Sparkles size={14} className="text-brand" /> The Future of Business is Here
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-8xl font-black tracking-tight leading-[0.9] mb-8"
          >
            MONETIZE <br /> <span className="gradient-text tracking-tighter">AI AUTOMATION</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-zinc-400 mb-12 max-w-2xl mx-auto leading-relaxed"
          >
            The ultimate blueprint for entrepreneurs to build, automate, and scale a digital income stream from scratch using high-level AI systems.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button
              onClick={scrollToPayment}
              className="group bg-brand text-ink px-10 py-5 rounded-2xl font-black text-lg flex items-center gap-3 transition-transform hover:scale-105 active:scale-95 shadow-[0_0_40px_rgba(242,125,38,0.2)]"
            >
              DOWNLOAD Blueprint Now <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <div className="flex items-center gap-6">
               <div className="flex -space-x-3">
                 {[1,2,3,4].map(i => (
                   <div key={i} className="w-10 h-10 rounded-full bg-zinc-800 border-2 border-ink flex items-center justify-center overflow-hidden">
                     <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i + 10}`} alt="User" />
                   </div>
                 ))}
               </div>
               <div className="text-left">
                 <div className="font-bold text-sm">1.2k+ Founders</div>
                 <div className="text-xs text-zinc-500">Scaling monthly globally</div>
               </div>
            </div>
          </motion.div>
        </div>
      </header>

      {/* Benefits Section */}
      <section id="benefits" className="py-24 px-6 bg-zinc-950/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row gap-12 items-end mb-16">
            <div className="flex-1">
              <h2 className="text-zinc-500 text-sm font-bold uppercase tracking-[0.2em] mb-4">Inside the blueprint</h2>
              <h3 className="text-4xl md:text-5xl font-bold tracking-tight">Everything you need to <span className="text-brand">Dominate</span> the AI Market.</h3>
            </div>
            <div className="flex-shrink-0 md:w-1/3">
              <p className="text-zinc-400">Stop trading time for money. Learn to leverage AI to do the heavy lifting while you focus on high-level strategy.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: <TrendingUp />, title: "Monetization Models", desc: "5+ tested strategies to charge premium rates for AI services." },
              { icon: <Zap />, title: "Automation Workflows", desc: "Copy-paste workflows that save you 40+ hours every single week." },
              { icon: <Users />, title: "Client Acquisition", desc: "How to find high-paying entrepreneurs ready to pay for your systems." },
              { icon: <ShieldCheck />, title: "Risk Management", desc: "Build a stable, long-term digital business that isn't just a trend." },
              { icon: <BarChart3 />, title: "Scaling Secrets", desc: "Take your small win and turn it into a 5-6 figure automated engine." },
              { icon: <Rocket />, title: "Launch Roadmap", desc: "A 30-day plan to get your first automated payment notification." },
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 bg-zinc-900 border border-zinc-800 rounded-3xl hover:border-brand/40 transition-colors group"
              >
                <div className="w-12 h-12 bg-zinc-800 text-brand rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h4 className="text-xl font-bold mb-3">{feature.title}</h4>
                <p className="text-zinc-400 text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Payment Section */}
      <section id="buy-now" className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-bold mb-6 italic">Secure Your Copy Today</h2>
          <p className="text-zinc-400">Instant access after Mobile Money verification. Limited time price of <span className="text-white font-bold">UGX 50,000</span> (was UGX 150,000).</p>
        </div>
        <PaymentFlow />
      </section>

      {/* Marketing Ideas Section (Bonus) */}
      <section className="py-24 px-6 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto">
           <div className="bg-linear-to-br from-zinc-900 to-ink p-12 rounded-[3rem] border border-zinc-800 overflow-hidden relative">
             <div className="absolute top-0 right-0 p-12 rotate-12 opacity-5">
               <Target size={300} />
             </div>
             <h2 className="text-3xl font-bold mb-8">Bonus: CEO Marketing Strategist</h2>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
               <div>
                 <h4 className="font-bold text-brand mb-4 uppercase tracking-widest text-xs">TikTok Viral Hooks</h4>
                 <ul className="space-y-4">
                   <li className="flex gap-4 items-start">
                     <span className="text-zinc-700 font-mono">01</span>
                     <p className="text-zinc-300">"Stop scrolling and watch this if you have zero skills but want an AI business..."</p>
                   </li>
                   <li className="flex gap-4 items-start">
                     <span className="text-zinc-700 font-mono">02</span>
                     <p className="text-zinc-300">"The secret system CEOs use to work less but make more using AI. (No gatekeeping)"</p>
                   </li>
                   <li className="flex gap-4 items-start">
                     <span className="text-zinc-700 font-mono">03</span>
                     <p className="text-zinc-300">"How I automated my entire client search process in 15 minutes. Link in bio."</p>
                   </li>
                 </ul>
               </div>
               <div>
                 <h4 className="font-bold text-brand mb-4 uppercase tracking-widest text-xs">WhatsApp Status Strategy</h4>
                 <div className="space-y-4">
                    <p className="text-zinc-400 text-sm">Post a screenshot of your first AI-generated deliverable. Caption it with: <span className="text-white italic">"This took 5 minutes but would have costs 3 hours. The blueprint works."</span></p>
                    <p className="text-zinc-400 text-sm">Post a countdown timer. Caption: <span className="text-white italic">"Only 5 spots left at the UGX 50k price before we scale to full price. DM to secure."</span></p>
                 </div>
               </div>
             </div>
           </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 px-6 max-w-3xl mx-auto">
        <h3 className="text-3xl font-bold mb-12 text-center underline decoration-brand underline-offset-8">Frequently Asked Questions</h3>
        <div className="space-y-8">
          {[
            { q: "Do I need technical skills?", a: "No. This blueprint is designed for beginners. We cover copy-paste workflows." },
            { q: "How long until I see results?", a: "Many students see their first wins within 14-30 days of consistent implementation." },
            { q: "Is Mobile Money the only payment method?", a: "For now, we use MM to keep it accessible for local creators. Contact WhatsApp for other options." }
          ].map((item, i) => (
            <div key={i} className="border-b border-zinc-900 pb-8 hover:border-zinc-700 transition-colors">
              <h4 className="text-lg font-bold mb-3 flex items-center gap-2">
                <ArrowUpRight size={18} className="text-brand" /> {item.q}
              </h4>
              <p className="text-zinc-400 leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-zinc-900 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
           <div className="text-zinc-500 text-sm">© 2026 Amonize Digital Systems. Professional AI Monetization.</div>
           <div className="flex gap-8 text-zinc-500 text-sm">
             <a href="#" className="hover:text-white">Privacy</a>
             <a href="#" className="hover:text-white">Terms</a>
             <a href="https://wa.me/256745922136" className="text-brand font-bold">Contact Founder</a>
           </div>
        </div>
      </footer>

      {/* AI Chat Agent */}
      <ChatAgent />

      {/* WhatsApp Floating Button */}
      <a 
        href="https://wa.me/256745922136" 
        id="whatsapp-button"
        className="fixed bottom-6 left-6 p-4 bg-[#25D366] text-white rounded-full shadow-2xl z-40 hover:scale-110 transition-transform"
        target="_blank"
        rel="noopener noreferrer"
      >
        <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 1 1-7.6-11.7 8.38 8.38 0 0 1 3.5.9L22 2l-2 5.5Z"></path></svg>
      </a>
    </div>
  );
}
