import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CreditCard, CheckCircle2, Edit, X, Users, Plus, Trash2, Power, Tag, Clock, CalendarDays, Calendar } from 'lucide-react';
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
          <button type="button" onClick={onClose} className="p-2 hover:bg-slate-100 rounded-xl transition-all">
            <X className="w-4 h-4 text-slate-400" />
          </button>
        </div>
        <div className="p-6 overflow-y-auto">{children}</div>
      </motion.div>
    </div>,
    document.body
  );
};

const initialPlans = [
  { id: 1, name: 'Basic', type: 'monthly', price: '₹999', period: '/mo', features: ['Up to 5 tables', 'Basic POS', 'Email Support'], active: 436, color: 'bg-amber-500', isDisabled: false },
  { id: 2, name: 'Pro', type: 'monthly', price: '₹2,999', period: '/mo', features: ['Unlimited tables', 'Kitchen Display', 'Inventory System', 'Priority Support'], active: 400, color: 'bg-emerald-500', isDisabled: false },
  { id: 3, name: 'Enterprise', type: 'monthly', price: '₹7,999', period: '/mo', features: ['Multi-branch', 'Custom Analytics', 'API Access', '24/7 Account Manager', 'White-label'], active: 150, color: 'bg-primary', isDisabled: false },
  { id: 4, name: 'Pro Annual', type: 'yearly', price: '₹29,999', period: '/yr', features: ['Unlimited tables', 'Kitchen Display', 'Inventory System', 'Priority Support', 'Save 16%'], active: 120, color: 'bg-emerald-500', isDisabled: false },
  { id: 5, name: '14-Day Free', type: 'trial', price: '₹0', period: '/14d', features: ['All Pro Features', 'No Credit Card Required'], active: 45, color: 'bg-slate-500', isDisabled: false },
];

const dummyCoupons = [
  { code: 'SUMMER20', discount: '20%', type: 'percentage', uses: 145, maxUses: 500, expiry: '31 Aug 2026', active: true },
  { code: 'WELCOME50', discount: '₹500', type: 'fixed', uses: 890, maxUses: null, expiry: 'Never', active: true },
  { code: 'EARLYBIRD', discount: '50%', type: 'percentage', uses: 100, maxUses: 100, expiry: 'Expired', active: false },
];

const Subscriptions = () => {
  const [activeTab, setActiveTab] = useState('monthly');
  const [plans, setPlans] = useState(initialPlans);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('create');
  const [selectedPlan, setSelectedPlan] = useState(null);
  
  const [couponOpen, setCouponOpen] = useState(false);

  const [formData, setFormData] = useState({ name: '', price: '', period: 'monthly', features: '' });

  const tabs = [
    { id: 'monthly', label: 'Monthly Plans', icon: Calendar },
    { id: 'yearly', label: 'Yearly Plans', icon: CalendarDays },
    { id: 'trial', label: 'Trial Plans', icon: Clock },
    { id: 'coupons', label: 'Coupons & Discounts', icon: Tag },
  ];

  const openCreateModal = () => {
    setModalMode('create');
    setFormData({ name: '', price: '', period: activeTab === 'yearly' ? 'yearly' : 'monthly', features: '' });
    setSelectedPlan(null);
    setModalOpen(true);
  };

  const openEditModal = (plan) => {
    setModalMode('edit');
    setSelectedPlan(plan);
    setFormData({
      name: plan.name,
      price: plan.price.replace('₹', '').replace(/,/g, ''),
      period: plan.period === '/mo' ? 'monthly' : plan.period === '/yr' ? 'yearly' : 'trial',
      features: plan.features.join('\n')
    });
    setModalOpen(true);
  };

  const handleToggleDisable = (planId) => {
    setPlans(plans.map(p => p.id === planId ? { ...p, isDisabled: !p.isDisabled } : p));
  };

  const handleDelete = (planId) => {
    if(window.confirm('Are you sure you want to delete this plan?')) {
      setPlans(plans.filter(p => p.id !== planId));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const featuresArray = formData.features.split('\n').map(f => f.trim()).filter(f => f);
    const formattedPrice = `₹${Number(formData.price).toLocaleString()}`;
    const formattedPeriod = formData.period === 'monthly' ? '/mo' : formData.period === 'yearly' ? '/yr' : '/trial';

    if (modalMode === 'create') {
      const newPlan = {
        id: Date.now(),
        name: formData.name,
        type: formData.period === 'monthly' ? 'monthly' : formData.period === 'yearly' ? 'yearly' : 'trial',
        price: formattedPrice,
        period: formattedPeriod,
        features: featuresArray,
        active: 0,
        color: 'bg-indigo-500',
        isDisabled: false
      };
      setPlans([...plans, newPlan]);
    } else {
      setPlans(plans.map(p => p.id === selectedPlan.id ? {
        ...p,
        name: formData.name,
        price: formattedPrice,
        period: formattedPeriod,
        type: formData.period === 'monthly' ? 'monthly' : formData.period === 'yearly' ? 'yearly' : 'trial',
        features: featuresArray
      } : p));
    }
    setModalOpen(false);
  };

  const displayedPlans = plans.filter(p => p.type === activeTab);
  const totalActive = plans.reduce((sum, plan) => sum + plan.active, 0);

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          <h1 className="text-xl lg:text-2xl font-black text-text-primary tracking-tight uppercase">Subscriptions</h1>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Manage SaaS Plans & Billing Cycles</p>
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <div className="flex items-center gap-3 px-4 py-3 bg-primary/10 rounded-xl">
            <Users className="w-4 h-4 text-primary" />
            <span className="text-[10px] font-black text-primary uppercase tracking-widest">{totalActive} Total Active</span>
          </div>
          <button
            onClick={activeTab === 'coupons' ? () => setCouponOpen(true) : openCreateModal}
            className="btn-primary h-12 px-5 rounded-xl flex items-center justify-center gap-2 font-black uppercase text-[10px] tracking-widest shadow-xl shadow-primary/20 active:scale-95 transition-all whitespace-nowrap"
          >
            <Plus className="w-4 h-4" /> {activeTab === 'coupons' ? 'Create Coupon' : 'Create Plan'}
          </button>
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

      {activeTab !== 'coupons' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 min-h-[400px]">
          {displayedPlans.map((plan) => (
            <div key={plan.id} className={cn("card p-6 lg:p-8 border-none shadow-xl shadow-slate-100/50 flex flex-col relative overflow-hidden group transition-all", plan.isDisabled ? "bg-slate-50 opacity-75" : "bg-surface")}>
              <div className={cn("absolute top-0 left-0 w-full h-1", plan.isDisabled ? "bg-slate-300" : plan.color)} />

              {plan.isDisabled && (
                <div className="absolute top-4 right-4 px-2 py-1 bg-slate-200 text-slate-500 text-[8px] font-black uppercase tracking-widest rounded-md">
                  Disabled
                </div>
              )}

              <div className="mb-6 lg:mb-8 mt-2">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{plan.name} Plan</span>
                <div className="flex items-baseline gap-1 mt-2">
                  <h2 className={cn("text-2xl lg:text-3xl font-black tracking-tighter", plan.isDisabled ? "text-slate-500" : "text-text-primary")}>{plan.price}</h2>
                  <span className="text-xs font-bold text-slate-400">{plan.period}</span>
                </div>
                <div className="mt-3 px-3 py-1.5 bg-slate-100 rounded-lg inline-block text-[10px] font-black text-slate-500 uppercase tracking-widest">
                  {plan.active} Active Tenants
                </div>
              </div>

              <div className="flex-1 space-y-3 lg:space-y-4 mb-6 lg:mb-8">
                {plan.features.map(feature => (
                  <div key={feature} className="flex items-center gap-3">
                    <CheckCircle2 className={cn("w-4 h-4 shrink-0", plan.isDisabled ? "text-slate-400" : "text-emerald-500")} />
                    <span className={cn("text-xs font-bold", plan.isDisabled ? "text-slate-400" : "text-slate-600")}>{feature}</span>
                  </div>
                ))}
              </div>

              <div className="flex gap-2 mt-auto">
                <button
                  onClick={() => openEditModal(plan)}
                  className="flex-1 py-3 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl text-[10px] font-black uppercase tracking-widest transition-colors flex items-center justify-center gap-2"
                >
                  <Edit className="w-3.5 h-3.5" /> Edit
                </button>
                <button
                  onClick={() => handleToggleDisable(plan.id)}
                  className="p-3 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl transition-colors flex items-center justify-center"
                  title={plan.isDisabled ? "Enable Plan" : "Disable Plan"}
                >
                  <Power className={cn("w-4 h-4", plan.isDisabled ? "text-emerald-500" : "text-amber-500")} />
                </button>
                <button
                  onClick={() => handleDelete(plan.id)}
                  className="p-3 bg-rose-50 hover:bg-rose-100 text-rose-500 rounded-xl transition-colors flex items-center justify-center"
                  title="Delete Plan"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
          {displayedPlans.length === 0 && (
            <div className="col-span-full py-20 text-center bg-surface rounded-3xl border border-slate-100 border-dashed">
              <CreditCard className="w-12 h-12 text-slate-200 mx-auto mb-4" />
              <p className="text-sm font-black text-slate-400 uppercase tracking-widest">No {activeTab} plans found</p>
              <button onClick={openCreateModal} className="mt-4 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl text-[10px] font-black uppercase tracking-widest transition-colors">
                Create First Plan
              </button>
            </div>
          )}
        </motion.div>
      )}

      {activeTab === 'coupons' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card bg-surface border-none shadow-xl shadow-slate-100/50 flex flex-col min-h-[500px]">
          <div className="flex-1 overflow-auto p-5 lg:p-6">
            <div className="hidden lg:grid grid-cols-5 gap-4 mb-4 px-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">
              <div>Coupon Code</div>
              <div>Discount</div>
              <div>Usage</div>
              <div>Expiry</div>
              <div>Status</div>
            </div>
            
            <div className="space-y-3">
              {dummyCoupons.map((coupon, i) => (
                <div key={i} className="group flex flex-col lg:grid lg:grid-cols-5 lg:items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-transparent hover:border-slate-200 transition-all">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/10 text-primary rounded-xl flex items-center justify-center">
                      <Tag className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-[13px] font-black text-text-primary uppercase tracking-wide">{coupon.code}</h4>
                    </div>
                  </div>
                  
                  <div>
                    <span className="lg:hidden text-[10px] font-black text-slate-400 uppercase tracking-widest mr-2">Discount:</span>
                    <span className="text-xs font-black text-text-primary">{coupon.discount}</span>
                  </div>

                  <div>
                    <span className="lg:hidden text-[10px] font-black text-slate-400 uppercase tracking-widest mr-2">Usage:</span>
                    <span className="text-xs font-black text-slate-600">{coupon.uses} / {coupon.maxUses || '∞'}</span>
                  </div>

                  <div>
                    <span className="lg:hidden text-[10px] font-black text-slate-400 uppercase tracking-widest mr-2">Expiry:</span>
                    <span className="text-xs font-black text-slate-600">{coupon.expiry}</span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className={cn(
                      "px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest",
                      coupon.active ? "bg-emerald-100 text-emerald-600" : "bg-rose-100 text-rose-600"
                    )}>
                      {coupon.active ? 'Active' : 'Inactive'}
                    </span>
                    <button className="lg:hidden p-2 bg-slate-100 text-rose-500 rounded-lg">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* Create/Edit Plan Modal */}
      <AnimatePresence>
        {modalOpen && (
          <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={modalMode === 'create' ? "Create New Plan" : `Edit ${selectedPlan?.name} Plan`}>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-1.5">
                <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Plan Name *</label>
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-surface rounded-xl outline-none font-bold text-sm transition-all" 
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Price (₹) *</label>
                  <input 
                    type="number" 
                    value={formData.price}
                    onChange={(e) => setFormData({...formData, price: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-surface rounded-xl outline-none font-bold text-sm transition-all" 
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Billing Period</label>
                  <select 
                    value={formData.period}
                    onChange={(e) => setFormData({...formData, period: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-surface rounded-xl outline-none font-bold text-sm transition-all"
                  >
                    <option value="monthly">Monthly</option>
                    <option value="yearly">Yearly</option>
                    <option value="trial">Trial Period</option>
                  </select>
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Features (one per line) *</label>
                <textarea 
                  value={formData.features}
                  onChange={(e) => setFormData({...formData, features: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-surface rounded-xl outline-none font-bold text-sm transition-all min-h-[100px] resize-none" 
                  placeholder="Unlimited tables&#10;Analytics&#10;24/7 Support"
                  required
                />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setModalOpen(false)} className="flex-1 py-3.5 bg-slate-100 text-slate-600 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-200 transition-all">Cancel</button>
                <button type="submit" className="flex-1 py-3.5 btn-primary rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-primary/20 transition-all">
                  {modalMode === 'create' ? 'Create Plan' : 'Save Changes'}
                </button>
              </div>
            </form>
          </Modal>
        )}
      </AnimatePresence>

      {/* Create Coupon Modal */}
      <AnimatePresence>
        {couponOpen && (
          <Modal isOpen={couponOpen} onClose={() => setCouponOpen(false)} title="Create Discount Coupon">
            <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); setCouponOpen(false); }}>
              <div className="space-y-1.5">
                <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Coupon Code</label>
                <input type="text" placeholder="e.g. SUMMER20" className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-surface rounded-xl outline-none font-bold text-sm transition-all uppercase" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Discount Type</label>
                  <select className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-surface rounded-xl outline-none font-bold text-sm transition-all">
                    <option value="percentage">Percentage (%)</option>
                    <option value="fixed">Fixed Amount (₹)</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Value</label>
                  <input type="number" placeholder="20" className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-surface rounded-xl outline-none font-bold text-sm transition-all" required />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Max Uses (Optional)</label>
                  <input type="number" placeholder="Leave empty for infinite" className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-surface rounded-xl outline-none font-bold text-sm transition-all" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Expiry Date</label>
                  <input type="date" className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-surface rounded-xl outline-none font-bold text-sm transition-all" />
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setCouponOpen(false)} className="flex-1 py-3.5 bg-slate-100 text-slate-600 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-200 transition-all">Cancel</button>
                <button type="submit" className="flex-1 py-3.5 btn-primary rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-primary/20 transition-all">Create Coupon</button>
              </div>
            </form>
          </Modal>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Subscriptions;
