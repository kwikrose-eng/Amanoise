import { motion } from 'motion/react';
import { LayoutDashboard, Megaphone, Settings, Link, Share2, ClipboardCheck, Smartphone, Send } from 'lucide-react';

export default function CreatorDashboard() {
  return (
    <div id="creator-dashboard" className="min-h-screen bg-zinc-950 p-6 md:p-12">
      <div className="max-w-7xl mx-auto">
        <header className="mb-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-4xl font-black mb-2 uppercase tracking-tighter">Amonize <span className="text-brand">Hub</span></h1>
            <p className="text-zinc-500">Your command center for marketing and automation.</p>
          </div>
          <div className="flex items-center gap-4">
             <div className="text-right hidden md:block">
               <div className="text-sm font-bold text-white">Rose Kwik (Founder)</div>
               <div className="text-xs text-brand font-mono">CEO Status</div>
             </div>
             <div className="w-12 h-12 rounded-full border-2 border-brand p-1">
               <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=rose" alt="Admin" className="w-full h-full rounded-full" />
             </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Column 1: Marketing Content */}
          <div className="space-y-8 lg:col-span-2">
            <section className="bg-zinc-900 border border-zinc-800 rounded-[2rem] p-8">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2"><Megaphone className="text-brand" /> Content System</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-zinc-800/50 p-6 rounded-2xl border border-zinc-700/50">
                  <h4 className="text-brand text-xs font-bold uppercase tracking-widest mb-4">TikTok / Instagram Viral Hooks</h4>
                  <ul className="space-y-3 text-sm text-zinc-300">
                    <li className="p-2 border-b border-zinc-700">"This one AI tool saved me 20 hours a week..."</li>
                    <li className="p-2 border-b border-zinc-700">"Why you are failing at monetization (and how AI fixes it)."</li>
                    <li className="p-2 border-b border-zinc-700">"How I built an automated ebook engine in 1 day."</li>
                  </ul>
                </div>
                <div className="bg-zinc-800/50 p-6 rounded-2xl border border-zinc-700/50">
                  <h4 className="text-brand text-xs font-bold uppercase tracking-widest mb-4">WhatsApp Status Ideas</h4>
                  <ul className="space-y-3 text-sm text-zinc-300">
                    <li className="p-2 border-b border-zinc-700 text-green-400">Post payment proofs (Social Proof)</li>
                    <li className="p-2 border-b border-zinc-700">Behind the scenes of your AI setup</li>
                    <li className="p-2 border-b border-zinc-700 text-orange-400">Limited time discount countdown</li>
                  </ul>
                </div>
              </div>
            </section>

            <section className="bg-zinc-900 border border-zinc-800 rounded-[2rem] p-8">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2"><Settings className="text-brand" /> Recommended Automation Stack</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { name: "Gemini AI", use: "AI Response / Strategy", icon: <Send size={16}/> },
                  { name: "ManyChat", use: "WhatsApp Auto-reply", icon: <Share2 size={16}/> },
                  { name: "Gumroad", use: "Alternative Checkout", icon: <Link size={16}/> },
                ].map((tool, i) => (
                  <div key={i} className="p-4 bg-zinc-800 rounded-xl border border-zinc-700 text-center">
                    <div className="w-8 h-8 bg-zinc-900 rounded-lg flex items-center justify-center mx-auto mb-3 text-brand">
                      {tool.icon}
                    </div>
                    <div className="font-bold text-xs mb-1">{tool.name}</div>
                    <div className="text-[10px] text-zinc-500 uppercase">{tool.use}</div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Column 2: Quick Links / Stats */}
          <div className="space-y-8">
             <section className="bg-linear-to-br from-brand to-orange-600 rounded-[2rem] p-8 text-ink">
               <h3 className="text-xl font-black mb-1 uppercase tracking-tighter">Income Target</h3>
               <div className="text-4xl font-black mb-8 italic">UGX 1.5M / mo</div>
               <div className="space-y-4">
                 <div className="flex justify-between text-xs font-bold border-b border-ink/20 pb-2">
                   <span>Sales to goal</span>
                   <span>30 Units</span>
                 </div>
                 <div className="w-full bg-ink/10 h-2 rounded-full">
                   <div className="w-1/3 bg-ink h-full rounded-full" />
                 </div>
               </div>
             </section>

             <section className="bg-zinc-900 border border-zinc-800 rounded-[2rem] p-8">
                <h3 className="text-lg font-bold mb-4">Quick Responses</h3>
                <div className="space-y-3">
                  <div className="p-3 bg-zinc-800 rounded-xl text-[10px] uppercase font-bold text-zinc-400">
                    Greeting Template
                  </div>
                  <div className="p-4 bg-zinc-900 border border-zinc-800 rounded-xl text-xs text-zinc-300 italic">
                    "Hi [Name]! Thanks for reaching out. Here is the link to the AI Blueprint: [Link]. Ready to scale?"
                  </div>
                  <button className="w-full bg-zinc-800 py-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 hover:bg-zinc-750 transition-colors">
                    <ClipboardCheck size={14} /> Copy Template
                  </button>
                </div>
             </section>

             <section className="bg-zinc-900 border border-zinc-800 rounded-[2rem] p-8 text-center">
                <Smartphone className="mx-auto mb-4 text-brand" size={32} />
                <h3 className="font-bold mb-2">MM Wallet</h3>
                <div className="text-2xl font-mono">+256745922136</div>
                <div className="text-[10px] text-zinc-500 mt-2 tracking-[0.2em] uppercase font-black">Active Terminal</div>
             </section>
          </div>
        </div>
      </div>
    </div>
  );
}
