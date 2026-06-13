import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, Building2, MoreVertical, MapPin, Phone, Mail, Globe, CheckCircle2, X, Plus, AlertCircle, BarChart3, Clock } from 'lucide-react';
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
        className="relative w-full max-w-2xl bg-surface rounded-3xl shadow-2xl overflow-hidden border border-slate-100 z-10 max-h-[85vh] flex flex-col"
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

const dummyRestaurants = [
  { id: 1, name: 'Ocean Seafood', plan: 'Enterprise', status: 'active', branches: 4, revenue: '₹4.5L/mo', owner: 'John Smith', location: 'New York, NY' },
  { id: 2, name: 'Burger Hub', plan: 'Pro', status: 'active', branches: 1, revenue: '₹1.2L/mo', owner: 'Sarah Connor', location: 'Austin, TX' },
  { id: 3, name: 'Roma Pizzeria', plan: 'Basic', status: 'suspended', branches: 1, revenue: '₹45K/mo', owner: 'Luigi Mario', location: 'Chicago, IL' },
  { id: 4, name: 'Thai Kitchen', plan: 'Pro', status: 'active', branches: 2, revenue: '₹2.1L/mo', owner: 'Anna Lee', location: 'Seattle, WA' },
];

const dummyRequests = [
  { id: 101, name: 'Steakhouse 99', owner: 'Mike Tyson', date: '2 hours ago', location: 'Las Vegas, NV' },
  { id: 102, name: 'Vegan Bytes', owner: 'Emma Watson', date: '5 hours ago', location: 'Portland, OR' },
];

const Restaurants = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [addOpen, setAddOpen] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [selectedRest, setSelectedRest] = useState(null);

  const tabs = [
    { id: 'all', label: 'All Restaurants', icon: Building2 },
    { id: 'approvals', label: 'Approval Requests', icon: Clock },
    { id: 'performance', label: 'Performance', icon: BarChart3 },
  ];

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          <h1 className="text-xl lg:text-2xl font-black text-text-primary tracking-tight uppercase">Restaurants</h1>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Manage tenant accounts and branches</p>
        </div>
        <button
          onClick={() => setAddOpen(true)}
          className="btn-primary h-12 px-5 rounded-xl flex items-center justify-center gap-2 font-black uppercase text-[10px] tracking-widest shadow-xl shadow-primary/20 active:scale-95 transition-all w-full sm:w-auto"
        >
          <Plus className="w-4 h-4" /> Add Restaurant
        </button>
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

      {activeTab === 'all' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card bg-surface border-none shadow-xl shadow-slate-100/50 flex flex-col min-h-[500px]">
          <div className="p-5 lg:p-6 border-b border-slate-50 flex flex-col sm:flex-row justify-between gap-4 shrink-0">
            <div className="relative flex-1 sm:max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search restaurants by name or owner..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-surface rounded-xl outline-none font-bold text-[11px] transition-all"
              />
            </div>
            <button className="p-2.5 bg-slate-50 hover:bg-slate-100 text-slate-600 rounded-xl transition-colors shrink-0 flex items-center gap-2 px-4">
              <Filter className="w-4 h-4" />
              <span className="text-[10px] font-black uppercase tracking-widest">Filter</span>
            </button>
          </div>

          <div className="flex-1 overflow-auto p-5 lg:p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6">
              {dummyRestaurants
                .filter(r => r.name.toLowerCase().includes(searchTerm.toLowerCase()))
                .map((rest) => (
                <div key={rest.id} className="p-5 bg-slate-50 hover:bg-primary/5 rounded-2xl border border-transparent hover:border-primary/10 transition-all flex flex-col group cursor-pointer" onClick={() => { setSelectedRest(rest); setDetailsOpen(true); }}>
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center shrink-0">
                      <Building2 className="w-6 h-6 text-primary" />
                    </div>
                    <span className={cn(
                      "px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest",
                      rest.status === 'active' ? "bg-emerald-100 text-emerald-600" : "bg-rose-100 text-rose-600"
                    )}>
                      {rest.status}
                    </span>
                  </div>
                  
                  <h4 className="text-sm font-black text-text-primary uppercase tracking-wide group-hover:text-primary transition-colors">{rest.name}</h4>
                  <p className="text-[10px] font-bold text-slate-400 mt-1 flex items-center gap-1"><MapPin className="w-3 h-3" /> {rest.location}</p>
                  
                  <div className="mt-4 pt-4 border-t border-slate-200 grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Plan</p>
                      <p className="text-xs font-black text-slate-700 mt-0.5">{rest.plan}</p>
                    </div>
                    <div>
                      <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Branches</p>
                      <p className="text-xs font-black text-slate-700 mt-0.5">{rest.branches}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {activeTab === 'approvals' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card p-5 lg:p-6 bg-surface border-none shadow-xl shadow-slate-100/50">
          <h3 className="text-sm font-black uppercase tracking-widest mb-6">Pending Registration Requests</h3>
          <div className="space-y-4">
            {dummyRequests.map(req => (
              <div key={req.id} className="flex flex-col md:flex-row md:items-center justify-between p-4 bg-slate-50 rounded-2xl gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-amber-100 text-amber-500 rounded-xl flex items-center justify-center">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-text-primary uppercase">{req.name}</h4>
                    <p className="text-[10px] font-bold text-slate-400 mt-1">Owner: {req.owner} • {req.location}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="flex-1 md:flex-none px-4 py-2 bg-white text-slate-600 hover:text-rose-500 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-sm transition-colors border border-slate-200">
                    Reject
                  </button>
                  <button className="flex-1 md:flex-none px-4 py-2 bg-emerald-50 text-emerald-600 hover:bg-emerald-100 rounded-xl text-[10px] font-black uppercase tracking-widest transition-colors">
                    Approve
                  </button>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {activeTab === 'performance' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="card p-5 lg:p-6 bg-surface border-none shadow-xl shadow-slate-100/50">
            <h3 className="text-sm font-black uppercase tracking-widest mb-6">Top Performing Tenants</h3>
            <div className="space-y-4">
              {dummyRestaurants.sort((a, b) => parseInt(b.revenue.replace(/\D/g,'')) - parseInt(a.revenue.replace(/\D/g,''))).map((rest, i) => (
                <div key={rest.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-black text-slate-300">#{i + 1}</span>
                    <div>
                      <h4 className="text-[11px] font-black text-text-primary uppercase">{rest.name}</h4>
                      <p className="text-[9px] font-bold text-slate-400">{rest.branches} Branches</p>
                    </div>
                  </div>
                  <span className="text-xs font-black text-emerald-500">{rest.revenue}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="card p-5 lg:p-6 bg-surface border-none shadow-xl shadow-slate-100/50 flex flex-col items-center justify-center text-center">
            <BarChart3 className="w-16 h-16 text-slate-200 mb-4" />
            <h3 className="text-sm font-black uppercase tracking-widest text-slate-500">Advanced Analytics Hub</h3>
            <p className="text-[10px] font-bold text-slate-400 mt-2 max-w-sm">Tenant-specific deep dive metrics are being aggregated.</p>
            <button className="mt-4 px-4 py-2 bg-slate-100 text-slate-600 rounded-xl text-[10px] font-black uppercase tracking-widest transition-colors">
              Generate Report
            </button>
          </div>
        </motion.div>
      )}

      {/* Add Restaurant Modal */}
      <AnimatePresence>
        {addOpen && (
          <Modal isOpen={addOpen} onClose={() => setAddOpen(false)} title="Register New Restaurant">
            <form className="space-y-5" onSubmit={e => { e.preventDefault(); setAddOpen(false); }}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Restaurant Name</label>
                  <input type="text" className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-surface rounded-xl outline-none font-bold text-sm transition-all" required />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Owner Name</label>
                  <input type="text" className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-surface rounded-xl outline-none font-bold text-sm transition-all" required />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                  <input type="email" className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-surface rounded-xl outline-none font-bold text-sm transition-all" required />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Phone Number</label>
                  <input type="tel" className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-surface rounded-xl outline-none font-bold text-sm transition-all" required />
                </div>
              </div>
              
              <div className="space-y-1.5">
                <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Assign Subscription Plan</label>
                <select className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-surface rounded-xl outline-none font-bold text-sm transition-all">
                  <option value="trial">14-Day Free Trial</option>
                  <option value="basic">Basic Plan (₹999/mo)</option>
                  <option value="pro">Pro Plan (₹2,999/mo)</option>
                  <option value="enterprise">Enterprise Plan (₹7,999/mo)</option>
                </select>
              </div>

              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setAddOpen(false)} className="flex-1 py-3.5 bg-slate-100 text-slate-600 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-200 transition-all">Cancel</button>
                <button type="submit" className="flex-1 py-3.5 btn-primary rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-primary/20 transition-all">Create Account</button>
              </div>
            </form>
          </Modal>
        )}
      </AnimatePresence>

      {/* Restaurant Details Modal */}
      <AnimatePresence>
        {detailsOpen && selectedRest && (
          <Modal isOpen={detailsOpen} onClose={() => { setDetailsOpen(false); setSelectedRest(null); }} title="Restaurant Profile">
            <div className="space-y-6">
              <div className="flex items-start gap-4 p-4 bg-slate-50 rounded-2xl">
                <div className="w-16 h-16 bg-white rounded-xl shadow-sm flex items-center justify-center shrink-0">
                  <Building2 className="w-8 h-8 text-primary" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <h4 className="text-lg font-black text-text-primary uppercase tracking-tight">{selectedRest.name}</h4>
                    <span className={cn(
                      "px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest",
                      selectedRest.status === 'active' ? "bg-emerald-100 text-emerald-600" : "bg-rose-100 text-rose-600"
                    )}>
                      {selectedRest.status}
                    </span>
                  </div>
                  <p className="text-xs font-bold text-slate-500 mt-1">Owned by {selectedRest.owner}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                <div className="p-3 border border-slate-100 rounded-xl">
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Active Plan</p>
                  <p className="text-xs font-black text-primary mt-1">{selectedRest.plan}</p>
                </div>
                <div className="p-3 border border-slate-100 rounded-xl">
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Branches</p>
                  <p className="text-xs font-black text-text-primary mt-1">{selectedRest.branches} Active</p>
                </div>
                <div className="p-3 border border-slate-100 rounded-xl sm:col-span-1 col-span-2">
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Avg. Revenue</p>
                  <p className="text-xs font-black text-emerald-500 mt-1">{selectedRest.revenue}</p>
                </div>
              </div>

              <div className="space-y-3">
                <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-2">Branch Locations</h5>
                {[...Array(selectedRest.branches)].map((_, i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-transparent hover:border-slate-200 transition-colors">
                    <div className="flex items-center gap-3">
                      <MapPin className="w-4 h-4 text-slate-400" />
                      <div>
                        <p className="text-[11px] font-black text-text-primary uppercase">{selectedRest.name} - Branch {i + 1}</p>
                        <p className="text-[9px] font-bold text-slate-400">Terminal Count: {i === 0 ? 3 : 1}</p>
                      </div>
                    </div>
                    <button className="text-[9px] font-black text-primary uppercase tracking-widest hover:underline">Manage</button>
                  </div>
                ))}
              </div>

              <div className="flex gap-3 pt-4 border-t border-slate-100">
                <button 
                  onClick={() => { setDetailsOpen(false); setSelectedRest(null); }} 
                  className="flex-1 py-3.5 bg-slate-100 text-slate-600 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-200 transition-all"
                >
                  Close
                </button>
                <button 
                  className={cn(
                    "flex-1 py-3.5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all",
                    selectedRest.status === 'active' ? "bg-rose-50 text-rose-600 hover:bg-rose-100" : "bg-emerald-50 text-emerald-600 hover:bg-emerald-100"
                  )}
                >
                  {selectedRest.status === 'active' ? 'Suspend Account' : 'Activate Account'}
                </button>
              </div>
            </div>
          </Modal>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Restaurants;
