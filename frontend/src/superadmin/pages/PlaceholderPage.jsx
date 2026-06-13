import React from 'react';
import { motion } from 'framer-motion';
import { Construction } from 'lucide-react';

const PlaceholderPage = ({ title }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white/80 backdrop-blur-xl p-12 rounded-[32px] border border-slate-100 shadow-xl shadow-slate-200/20 max-w-lg w-full flex flex-col items-center gap-6"
      >
        <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center border-2 border-dashed border-slate-200 text-slate-400">
          <Construction className="w-10 h-10" />
        </div>
        
        <div>
          <h2 className="text-2xl font-black text-slate-800 uppercase tracking-tight mb-2">
            {title}
          </h2>
          <p className="text-sm font-medium text-slate-500">
            This module is currently under development. Enterprise grid views and analytics will be available here soon.
          </p>
        </div>

        <button className="px-6 py-3 bg-slate-900 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-black transition-all shadow-lg active:scale-95">
          Notify Me When Ready
        </button>
      </motion.div>
    </div>
  );
};

export default PlaceholderPage;
