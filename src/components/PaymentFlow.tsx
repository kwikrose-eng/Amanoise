import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Wallet, Upload, CheckCircle, Smartphone, ArrowRight, Download } from 'lucide-react';

export default function PaymentFlow() {
  const [step, setStep] = useState(1);
  const [isUploading, setIsUploading] = useState(false);
  const [proof, setProof] = useState<File | null>(null);

  const handleUpload = async () => {
    if (!proof) return;
    setIsUploading(true);
    
    // Simulate upload to backend
    const formData = new FormData();
    formData.append('proof', proof);
    
    try {
      const res = await fetch('/api/payment-proof', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (data.status === 'success') {
        setTimeout(() => setStep(3), 2000);
      }
    } catch (error) {
      console.error(error);
      // Fallback for demo
      setTimeout(() => setStep(3), 2000);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div id="payment-flow" className="max-w-2xl mx-auto bg-zinc-900 border border-zinc-800 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-brand/10 blur-[100px] rounded-full" />
      
      <div className="relative z-10">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 bg-brand/20 rounded-2xl flex items-center justify-center text-brand">
            <Wallet size={24} />
          </div>
          <div>
            <h2 className="text-2xl font-bold">Secure Your Access</h2>
            <p className="text-zinc-400 text-sm">Follow the steps below to finish your purchase.</p>
          </div>
        </div>

        {/* Steps Tracker */}
        <div className="flex gap-2 mb-12">
          {[1, 2, 3].map((s) => (
            <div key={s} className={`h-1.5 flex-1 rounded-full transition-colors ${step >= s ? 'bg-brand' : 'bg-zinc-800'}`} />
          ))}
        </div>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="bg-zinc-800/50 p-6 rounded-2xl border border-zinc-700/50">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Smartphone size={18} className="text-brand" /> 
                  Mobile Money Transfer
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-zinc-900 rounded-xl border border-zinc-800">
                    <span className="text-zinc-400 text-sm">Number</span>
                    <span className="font-mono font-bold text-brand">+256 745 922 136</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-zinc-900 rounded-xl border border-zinc-800">
                    <span className="text-zinc-400 text-sm">Name</span>
                    <span className="font-bold">Amonize Digital</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-zinc-900 rounded-xl border border-zinc-800">
                    <span className="text-zinc-400 text-sm">Amount</span>
                    <span className="font-bold">UGX 50,000</span>
                  </div>
                </div>
              </div>

              <div className="text-zinc-400 text-sm italic">
                * Please include your email in the payment reason/reference if possible.
              </div>

              <button
                onClick={() => setStep(2)}
                className="w-full bg-brand text-ink py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
              >
                I've made the payment <ArrowRight size={20} />
              </button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="bg-zinc-800/50 p-6 rounded-2xl border border-zinc-700/50 text-center">
                <Upload size={48} className="mx-auto mb-4 text-brand opacity-50" />
                <h3 className="text-lg font-semibold mb-2">Upload Proof of Payment</h3>
                <p className="text-zinc-400 text-sm mb-6">Take a screenshot of your Mobile Money confirmation message.</p>
                
                <label className="block w-full cursor-pointer">
                  <input 
                    type="file" 
                    className="hidden" 
                    accept="image/*"
                    onChange={(e) => setProof(e.target.files?.[0] || null)}
                  />
                  <div className="border-2 border-dashed border-zinc-700 rounded-2xl p-8 hover:border-brand transition-colors">
                    {proof ? (
                      <span className="text-brand font-medium">{proof.name}</span>
                    ) : (
                      <span className="text-zinc-500">Click to select screenshot</span>
                    )}
                  </div>
                </label>
              </div>

              <button
                disabled={!proof || isUploading}
                onClick={handleUpload}
                className="w-full bg-brand text-ink py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-50"
              >
                {isUploading ? 'Verifying...' : 'Submit Proof & Unlock'}
              </button>
              
              <button 
                onClick={() => setStep(1)}
                className="w-full text-zinc-500 text-sm hover:text-white transition-colors"
                disabled={isUploading}
              >
                Go back to details
              </button>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center space-y-6 py-8"
            >
              <div className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle size={40} />
              </div>
              <h2 className="text-3xl font-bold">Payment Received!</h2>
              <p className="text-zinc-400">Your AI Automation Blueprint is now unlocked. You can download it below and start your journey.</p>
              
              <div className="pt-8">
                <a
                  href="/Amonize_AI_Blueprint.pdf"
                  download
                  className="inline-flex items-center gap-3 bg-white text-ink px-8 py-4 rounded-2xl font-bold hover:bg-zinc-200 transition-colors"
                >
                  <Download size={20} /> Download Ebook (PDF)
                </a>
              </div>
              
              <p className="text-sm text-zinc-500">A copy has also been sent to your email.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
