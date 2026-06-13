import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Search, Filter, Receipt, ArrowUpRight, ArrowDownRight, CreditCard, CheckCircle2, X, Activity, RefreshCw, AlertTriangle, FileText, Settings } from 'lucide-react';
import { cn } from "../../utils/cn";
import { createPortal } from 'react-dom';

const dummyInvoices = [
  { id: 'INV-2026-001', restaurant: 'Ocean Seafood', amount: '₹7,999', status: 'Paid', date: '15 May 2026', plan: 'Enterprise' },
  { id: 'INV-2026-002', restaurant: 'Burger Hub', amount: '₹2,999', status: 'Paid', date: '14 May 2026', plan: 'Pro' },
  { id: 'INV-2026-003', restaurant: 'Pizza Express', amount: '₹999', status: 'Pending', date: '12 May 2026', plan: 'Basic' },
  { id: 'INV-2026-004', restaurant: 'Thai Kitchen', amount: '₹999', status: 'Overdue', date: '01 May 2026', plan: 'Basic' },
];

const dummyRefunds = [
  { id: 'REF-001', restaurant: 'Vegan Bytes', amount: '₹2,999', reason: 'Accidental upgrade', status: 'Pending', date: '16 May 2026' },
  { id: 'REF-002', restaurant: 'Steakhouse 99', amount: '₹7,999', reason: 'Service cancellation', status: 'Approved', date: '10 May 2026' },
];

const dummyTransactions = [
  { id: 'TXN-9021', restaurant: 'Ocean Seafood', type: 'Credit Card', amount: '₹7,999', status: 'Success', date: '15 May 2026, 14:30' },
  { id: 'TXN-9022', restaurant: 'Burger Hub', type: 'UPI', amount: '₹2,999', status: 'Success', date: '14 May 2026, 09:15' },
  { id: 'TXN-9023', restaurant: 'Roma Pizzeria', type: 'Bank Transfer', amount: '₹999', status: 'Failed', date: '13 May 2026, 11:20' },
];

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

const Billing = () => {
  const [activeTab, setActiveTab] = useState('invoices');
  const [searchTerm, setSearchTerm] = useState('');
  const [viewInvoice, setViewInvoice] = useState(null);
  const [viewRefund, setViewRefund] = useState(null);

  const tabs = [
    { id: 'invoices', label: 'Invoices', icon: FileText },
    { id: 'transactions', label: 'Transactions', icon: Activity },
    { id: 'refunds', label: 'Refund Requests', icon: RefreshCw },
    { id: 'tax', label: 'Tax & GST', icon: Settings },
  ];

  const filteredInvoices = dummyInvoices.filter(inv => 
    inv.restaurant.toLowerCase().includes(searchTerm.toLowerCase()) ||
    inv.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          <h1 className="text-xl lg:text-2xl font-black text-text-primary tracking-tight uppercase">Billing & Revenue</h1>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Financial management and history</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {[
          { title: 'Total Revenue', value: '₹14.5L', trend: '+12.5%', icon: CreditCard, color: 'text-emerald-500', bg: 'bg-emerald-50' },
          { title: 'Pending Dues', value: '₹45K', trend: '-2.4%', icon: ArrowDownRight, color: 'text-amber-500', bg: 'bg-amber-50' },
          { title: 'Failed Payments', value: '3', trend: 'This Week', icon: AlertTriangle, color: 'text-rose-500', bg: 'bg-rose-50' },
          { title: 'Tax Collected', value: '₹2.6L', trend: '+5.1%', icon: Receipt, color: 'text-primary', bg: 'bg-primary/10' }
        ].map((stat, i) => (
          <div key={i} className="card p-5 bg-surface border-none shadow-xl shadow-slate-100/50">
            <div className="flex items-center justify-between mb-3">
              <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", stat.bg, stat.color)}>
                <stat.icon className="w-5 h-5" />
              </div>
              <span className={cn("text-[10px] font-black uppercase tracking-widest", 
                stat.trend.startsWith('+') ? "text-emerald-500" : stat.trend.startsWith('-') ? "text-amber-500" : "text-rose-500"
              )}>
                {stat.trend}
              </span>
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.title}</p>
              <h3 className="text-2xl font-black text-text-primary tracking-tighter mt-1">{stat.value}</h3>
            </div>
          </div>
        ))}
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

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card bg-surface border-none shadow-xl shadow-slate-100/50 flex flex-col min-h-[400px]">
        {activeTab !== 'tax' && (
          <div className="p-5 border-b border-slate-50 flex justify-between gap-4 shrink-0">
            <div className="relative w-full max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder={`Search ${activeTab}...`}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-surface rounded-xl outline-none font-bold text-[11px] transition-all"
              />
            </div>
            <button className="p-2.5 bg-slate-50 hover:bg-slate-100 text-slate-600 rounded-xl transition-colors">
              <Filter className="w-4 h-4" />
            </button>
          </div>
        )}

        <div className="flex-1 overflow-auto p-5">
          {activeTab === 'invoices' && (
            <div className="space-y-3">
              <div className="hidden lg:grid grid-cols-6 gap-4 mb-2 px-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                <div className="col-span-2">Restaurant</div>
                <div>Invoice ID</div>
                <div>Amount</div>
                <div>Status</div>
                <div>Action</div>
              </div>
              {filteredInvoices.map((inv) => (
                <div key={inv.id} className="group flex flex-col lg:grid lg:grid-cols-6 lg:items-center gap-4 p-4 bg-slate-50 rounded-2xl hover:border-primary/10 border border-transparent transition-all">
                  <div className="col-span-2">
                    <h4 className="text-[12px] font-black text-text-primary uppercase">{inv.restaurant}</h4>
                    <p className="text-[9px] font-bold text-slate-400 mt-0.5">{inv.plan} Plan • {inv.date}</p>
                  </div>
                  <div className="text-[11px] font-bold text-slate-500">{inv.id}</div>
                  <div className="text-xs font-black text-text-primary">{inv.amount}</div>
                  <div>
                    <span className={cn("px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest",
                      inv.status === 'Paid' ? "bg-emerald-100 text-emerald-600" :
                      inv.status === 'Pending' ? "bg-amber-100 text-amber-600" : "bg-rose-100 text-rose-600"
                    )}>
                      {inv.status}
                    </span>
                  </div>
                  <button onClick={() => setViewInvoice(inv)} className="w-fit px-3 py-1.5 bg-white text-slate-600 hover:text-primary rounded-lg text-[10px] font-black uppercase tracking-widest shadow-sm">
                    View
                  </button>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'transactions' && (
            <div className="space-y-3">
              {dummyTransactions.map(txn => (
                <div key={txn.id} className="flex justify-between items-center p-4 bg-slate-50 rounded-2xl border border-transparent hover:border-slate-200">
                  <div className="flex items-center gap-4">
                    <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center shrink-0", txn.status === 'Success' ? 'bg-emerald-100 text-emerald-500' : 'bg-rose-100 text-rose-500')}>
                      {txn.status === 'Success' ? <CheckCircle2 className="w-5 h-5" /> : <AlertTriangle className="w-5 h-5" />}
                    </div>
                    <div>
                      <h4 className="text-[12px] font-black text-text-primary uppercase">{txn.restaurant}</h4>
                      <p className="text-[9px] font-bold text-slate-400">{txn.type} • {txn.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-black text-text-primary">{txn.amount}</p>
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{txn.id}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'refunds' && (
            <div className="space-y-3">
              {dummyRefunds.map(ref => (
                <div key={ref.id} className="flex flex-col md:flex-row md:items-center justify-between p-4 bg-slate-50 rounded-2xl gap-4">
                  <div>
                    <h4 className="text-[12px] font-black text-text-primary uppercase">{ref.restaurant} <span className="text-primary ml-2">{ref.amount}</span></h4>
                    <p className="text-[10px] font-bold text-slate-500 mt-1">Reason: {ref.reason}</p>
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">ID: {ref.id} • {ref.date}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={cn("px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest", ref.status === 'Pending' ? 'bg-amber-100 text-amber-600' : 'bg-emerald-100 text-emerald-600')}>
                      {ref.status}
                    </span>
                    {ref.status === 'Pending' && (
                      <button onClick={() => setViewRefund(ref)} className="px-4 py-2 bg-white text-slate-600 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-sm hover:text-primary">
                        Review
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'tax' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-sm font-black uppercase tracking-widest text-slate-600">Tax Configurations</h3>
                <div className="p-4 border border-slate-100 rounded-2xl space-y-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-xs font-black text-text-primary uppercase">Global GST Rate</p>
                      <p className="text-[10px] font-bold text-slate-400">Applied to all subscriptions</p>
                    </div>
                    <span className="px-3 py-1 bg-slate-100 rounded-lg text-sm font-black text-slate-700">18%</span>
                  </div>
                  <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                    <div>
                      <p className="text-xs font-black text-text-primary uppercase">Company PAN / Tax ID</p>
                    </div>
                    <span className="text-sm font-bold text-slate-700">ABCDE1234F</span>
                  </div>
                  <button className="w-full py-2.5 bg-slate-100 text-slate-600 hover:bg-slate-200 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all">
                    Edit Tax Settings
                  </button>
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="text-sm font-black uppercase tracking-widest text-slate-600">Tax Reports (Current Year)</h3>
                <div className="p-4 bg-primary/5 rounded-2xl border border-primary/10">
                  <h4 className="text-3xl font-black text-primary tracking-tighter">₹2,64,500</h4>
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">Total GST Collected</p>
                  
                  <button className="w-full mt-6 py-2.5 btn-primary rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-primary/20 flex items-center justify-center gap-2">
                    <Download className="w-4 h-4" /> Download GST Report
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </motion.div>

      {/* View Invoice Modal */}
      <AnimatePresence>
        {viewInvoice && (
          <Modal isOpen={!!viewInvoice} onClose={() => setViewInvoice(null)} title={`Invoice ${viewInvoice.id}`}>
            <div className="space-y-6">
              <div className="flex justify-between items-start pb-6 border-b border-slate-100">
                <div>
                  <h4 className="text-xl font-black text-text-primary uppercase tracking-tight">{viewInvoice.restaurant}</h4>
                  <p className="text-[10px] font-bold text-slate-400 mt-1">Billed to: admin@{viewInvoice.restaurant.toLowerCase().replace(/\s+/g, '')}.com</p>
                </div>
                <div className="text-right">
                  <span className={cn(
                    "px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest",
                    viewInvoice.status === 'Paid' ? "bg-emerald-100 text-emerald-600" :
                    viewInvoice.status === 'Pending' ? "bg-amber-100 text-amber-600" :
                    "bg-rose-100 text-rose-600"
                  )}>
                    {viewInvoice.status}
                  </span>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between p-4 bg-slate-50 rounded-2xl">
                  <div>
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Subscription Plan</p>
                    <p className="text-sm font-bold text-slate-700 mt-1">{viewInvoice.plan} Plan - Monthly</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Amount</p>
                    <p className="text-sm font-black text-text-primary mt-1">{viewInvoice.amount}</p>
                  </div>
                </div>
                
                <div className="flex justify-between p-4 border-2 border-slate-50 rounded-2xl">
                  <span className="text-xs font-black uppercase tracking-widest text-slate-700">Total Due</span>
                  <span className="text-lg font-black text-primary">{viewInvoice.amount}</span>
                </div>
              </div>
              
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setViewInvoice(null)} className="flex-1 py-3.5 bg-slate-100 text-slate-600 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-200 transition-all">Close</button>
                <button type="button" className="flex-1 py-3.5 btn-primary rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-2">
                  <Download className="w-4 h-4" /> Download PDF
                </button>
              </div>
            </div>
          </Modal>
        )}
      </AnimatePresence>

      {/* Review Refund Modal */}
      <AnimatePresence>
        {viewRefund && (
          <Modal isOpen={!!viewRefund} onClose={() => setViewRefund(null)} title="Review Refund Request">
            <div className="space-y-5">
              <div className="p-4 bg-slate-50 rounded-2xl">
                <h4 className="text-sm font-black text-text-primary uppercase tracking-wide">{viewRefund.restaurant}</h4>
                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div>
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Refund Amount</p>
                    <p className="text-sm font-black text-rose-500 mt-0.5">{viewRefund.amount}</p>
                  </div>
                  <div>
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Request Date</p>
                    <p className="text-xs font-bold text-slate-700 mt-0.5">{viewRefund.date}</p>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-slate-200">
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Customer Reason</p>
                  <p className="text-xs font-bold text-slate-600 mt-1">"{viewRefund.reason}"</p>
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setViewRefund(null)} className="flex-1 py-3.5 bg-white border border-slate-200 text-slate-600 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-50 transition-all">Cancel</button>
                <button type="button" className="flex-1 py-3.5 bg-rose-50 text-rose-600 hover:bg-rose-100 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all">Reject</button>
                <button type="button" className="flex-1 py-3.5 bg-emerald-500 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-emerald-500/20 hover:bg-emerald-600 transition-all">Approve Refund</button>
              </div>
            </div>
          </Modal>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Billing;
