import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Headset, MessageSquare, AlertCircle, Sparkles, X, CheckCircle2, Send, Clock, User } from 'lucide-react';
import { cn } from "../../utils/cn";
import { createPortal } from 'react-dom';

const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;
  return createPortal(
    <div className="fixed inset-0 z-[999] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="relative w-full max-w-lg bg-surface rounded-3xl shadow-2xl overflow-hidden border border-slate-100 z-10 max-h-[85vh] flex flex-col"
      >
        <div className="px-6 py-5 border-b border-slate-50 flex justify-between items-center shrink-0">
          <h3 className="text-sm font-black uppercase tracking-widest text-text-primary">{title}</h3>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-xl transition-all">
            <X className="w-4 h-4 text-slate-400" />
          </button>
        </div>
        <div className="p-6 overflow-y-auto">{children}</div>
      </motion.div>
    </div>,
    document.body
  );
};

const dummyTickets = [
  { id: 'TKT-001', type: 'bug', title: 'POS Sync Issue in Branch B', status: 'open', priority: 'high', restaurant: 'Ocean Seafood', time: '2h ago' },
  { id: 'TKT-002', type: 'feature', title: 'Need custom discount rules', status: 'pending', priority: 'medium', restaurant: 'Burger Hub', time: '5h ago' },
  { id: 'TKT-003', type: 'complaint', title: 'Billing receipt formatting', status: 'resolved', priority: 'low', restaurant: 'Pizza Express', time: '1d ago' },
  { id: 'TKT-004', type: 'support', title: 'How to add new employee role?', status: 'open', priority: 'medium', restaurant: 'Thai Kitchen', time: '2d ago' },
];

const Support = () => {
  const [activeTab, setActiveTab] = useState('tickets');
  const [replyOpen, setReplyOpen] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState(null);

  const tabs = [
    { id: 'tickets', label: 'Support Tickets', icon: Headset },
    { id: 'complaints', label: 'Complaints', icon: AlertCircle },
    { id: 'bugs', label: 'Bug Reports', icon: X },
    { id: 'features', label: 'Feature Requests', icon: Sparkles },
    { id: 'chat', label: 'Live Chat', icon: MessageSquare },
  ];

  const handleReply = (e) => {
    e.preventDefault();
    setReplyOpen(false);
    setSelectedTicket(null);
  };

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          <h1 className="text-xl lg:text-2xl font-black text-text-primary tracking-tight uppercase">Support Center</h1>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Manage tenant requests and issues</p>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "flex items-center gap-2 px-4 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap",
              activeTab === tab.id
                ? "bg-primary text-white shadow-lg shadow-primary/20"
                : "bg-slate-50 text-slate-400 hover:bg-slate-100"
            )}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab !== 'chat' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card bg-surface border-none shadow-xl shadow-slate-100/50 flex flex-col min-h-[500px]">
          <div className="p-5 lg:p-6 border-b border-slate-50 flex justify-between items-center shrink-0">
            <h2 className="text-sm font-black uppercase tracking-widest text-text-primary">Recent {tabs.find(t => t.id === activeTab)?.label}</h2>
          </div>
          
          <div className="flex-1 overflow-auto p-5 lg:p-6">
            <div className="space-y-4">
              {dummyTickets
                .filter(t => activeTab === 'tickets' || (activeTab === 'bugs' && t.type === 'bug') || (activeTab === 'features' && t.type === 'feature') || (activeTab === 'complaints' && t.type === 'complaint'))
                .map((ticket) => (
                <div key={ticket.id} className="p-5 bg-slate-50 rounded-2xl flex flex-col md:flex-row gap-4 justify-between md:items-center border border-transparent hover:border-primary/10 transition-all">
                  <div className="flex items-start gap-4">
                    <div className={cn(
                      "w-10 h-10 rounded-xl flex items-center justify-center shrink-0",
                      ticket.priority === 'high' ? "bg-rose-100 text-rose-500" :
                      ticket.priority === 'medium' ? "bg-amber-100 text-amber-500" :
                      "bg-emerald-100 text-emerald-500"
                    )}>
                      {ticket.type === 'bug' ? <X className="w-5 h-5" /> :
                       ticket.type === 'feature' ? <Sparkles className="w-5 h-5" /> :
                       ticket.type === 'complaint' ? <AlertCircle className="w-5 h-5" /> :
                       <Headset className="w-5 h-5" />}
                    </div>
                    <div>
                      <h4 className="text-[13px] font-black text-text-primary uppercase tracking-wide">{ticket.title}</h4>
                      <div className="flex items-center gap-3 mt-1.5">
                        <span className="text-[10px] font-bold text-slate-500 flex items-center gap-1">
                          <User className="w-3 h-3" /> {ticket.restaurant}
                        </span>
                        <span className="text-[10px] font-bold text-slate-400 flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {ticket.time}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 md:w-auto w-full justify-between mt-2 md:mt-0 pt-3 md:pt-0 border-t border-slate-200 md:border-none">
                    <div className="flex gap-2">
                      <span className={cn(
                        "px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest",
                        ticket.status === 'open' ? "bg-primary/10 text-primary" :
                        ticket.status === 'pending' ? "bg-amber-100 text-amber-600" :
                        "bg-emerald-100 text-emerald-600"
                      )}>
                        {ticket.status}
                      </span>
                    </div>
                    <button 
                      onClick={() => { setSelectedTicket(ticket); setReplyOpen(true); }}
                      className="px-4 py-2 bg-white text-slate-600 hover:text-primary rounded-xl text-[10px] font-black uppercase tracking-widest shadow-sm transition-colors"
                    >
                      View & Reply
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {activeTab === 'chat' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card bg-surface border-none shadow-xl shadow-slate-100/50 flex flex-col h-[600px] items-center justify-center text-center">
           <div className="w-20 h-20 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-6">
             <MessageSquare className="w-10 h-10" />
           </div>
           <h3 className="text-lg font-black uppercase tracking-widest text-text-primary">Live Chat Coming Soon</h3>
           <p className="text-xs font-bold text-slate-400 mt-2 max-w-sm">The live support chat module is currently being integrated with our AI backend. Check back later.</p>
        </motion.div>
      )}

      <AnimatePresence>
        {replyOpen && selectedTicket && (
          <Modal isOpen={replyOpen} onClose={() => { setReplyOpen(false); setSelectedTicket(null); }} title={`Ticket: ${selectedTicket.id}`}>
            <form onSubmit={handleReply} className="space-y-5">
              <div className="p-4 bg-slate-50 rounded-2xl">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Reported by</span>
                  <span className="text-[10px] font-bold text-text-primary">{selectedTicket.restaurant}</span>
                </div>
                <h4 className="text-sm font-black text-text-primary uppercase">{selectedTicket.title}</h4>
                <p className="text-xs font-bold text-slate-500 mt-2">The system keeps lagging when trying to sync orders from terminal 2 to terminal 3 during peak hours.</p>
              </div>

              <div className="space-y-1.5">
                <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Your Reply</label>
                <textarea 
                  className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-surface rounded-xl outline-none font-bold text-sm transition-all min-h-[120px] resize-none" 
                  placeholder="Type your response to the tenant here..."
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Update Status</label>
                <select className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-surface rounded-xl outline-none font-bold text-sm transition-all">
                  <option value="open">Keep Open</option>
                  <option value="pending">Mark as Pending</option>
                  <option value="resolved">Mark as Resolved</option>
                </select>
              </div>

              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => { setReplyOpen(false); setSelectedTicket(null); }} className="flex-1 py-3.5 bg-slate-100 text-slate-600 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-200 transition-all">Cancel</button>
                <button type="submit" className="flex-1 py-3.5 btn-primary rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-2">
                  <Send className="w-4 h-4" /> Send Reply
                </button>
              </div>
            </form>
          </Modal>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Support;
