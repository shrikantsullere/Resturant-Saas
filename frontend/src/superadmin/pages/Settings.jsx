import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Save, Shield, Key, Globe, Bell, X, CheckCircle2, Moon, Sun, Monitor } from 'lucide-react';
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
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-sm bg-surface rounded-3xl shadow-2xl overflow-hidden border border-slate-100 z-10 text-center"
      >
        <div className="p-8">
          {children}
        </div>
      </motion.div>
    </div>,
    document.body
  );
};

const Settings = () => {
  const [activeTab, setActiveTab] = useState('general');
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [themeMode, setThemeMode] = useState('system');

  const tabs = [
    { id: 'general', label: 'General', icon: Globe },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'appearance', label: 'Dark Mode & UI', icon: Moon },
  ];

  const handleSave = () => {
    setIsSaving(true);
    setShowSaveModal(true);
    setTimeout(() => {
      setIsSaving(false);
      setTimeout(() => setShowSaveModal(false), 2000);
    }, 1500);
  };

  const Toggle = ({ id, label, defaultChecked = false }) => {
    const [checked, setChecked] = useState(defaultChecked);
    return (
      <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-transparent hover:border-slate-200 transition-colors cursor-pointer" onClick={() => setChecked(!checked)}>
        <label htmlFor={id} className="text-xs font-bold text-slate-700 cursor-pointer pointer-events-none">{label}</label>
        <button
          id={id}
          className={cn(
            "relative inline-flex h-6 w-11 items-center rounded-full transition-colors",
            checked ? "bg-emerald-500" : "bg-slate-300"
          )}
        >
          <span className={cn(
            "inline-block h-4 w-4 transform rounded-full bg-white transition-transform",
            checked ? "translate-x-6" : "translate-x-1"
          )} />
        </button>
      </div>
    );
  };

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          <h1 className="text-xl lg:text-2xl font-black text-text-primary tracking-tight uppercase">Platform Settings</h1>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Configure global application behavior</p>
        </div>
        <button
          onClick={handleSave}
          className="btn-primary h-12 px-8 rounded-xl flex items-center justify-center gap-2 font-black uppercase text-[10px] tracking-widest shadow-xl shadow-primary/20 active:scale-95 transition-all w-full sm:w-auto"
        >
          <Save className="w-4 h-4" /> Save Changes
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1 space-y-2">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all",
                activeTab === tab.id
                  ? "bg-primary text-white shadow-lg shadow-primary/20"
                  : "bg-surface text-slate-400 hover:bg-slate-50"
              )}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        <div className="lg:col-span-3">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="card p-6 lg:p-8 bg-surface border-none shadow-xl shadow-slate-100/50 min-h-[500px]"
          >
            {activeTab === 'general' && (
              <div className="space-y-6 max-w-2xl">
                <div>
                  <h3 className="text-sm font-black uppercase tracking-widest mb-6">General Information</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Platform Name</label>
                      <input type="text" defaultValue="Kiaan POS SaaS" className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-surface rounded-xl outline-none font-bold text-sm transition-all" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Support Email</label>
                      <input type="email" defaultValue="support@kiaanpos.com" className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-surface rounded-xl outline-none font-bold text-sm transition-all" />
                    </div>
                    <div className="space-y-1.5 sm:col-span-2">
                      <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Timezone</label>
                      <select className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-surface rounded-xl outline-none font-bold text-sm transition-all">
                        <option>Asia/Kolkata (IST)</option>
                        <option>America/New_York (EST)</option>
                        <option>Europe/London (GMT)</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-100">
                  <h3 className="text-sm font-black uppercase tracking-widest mb-4">Localization</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Default Currency</label>
                      <select className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-surface rounded-xl outline-none font-bold text-sm transition-all">
                        <option>INR (₹)</option>
                        <option>USD ($)</option>
                        <option>EUR (€)</option>
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Language</label>
                      <select className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-surface rounded-xl outline-none font-bold text-sm transition-all">
                        <option>English (US)</option>
                        <option>Hindi</option>
                        <option>Spanish</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div className="space-y-6 max-w-2xl">
                <h3 className="text-sm font-black uppercase tracking-widest mb-4">Email Notifications</h3>
                <div className="space-y-3">
                  <Toggle id="n1" label="New tenant registration alerts" defaultChecked={true} />
                  <Toggle id="n2" label="Subscription payment failures" defaultChecked={true} />
                  <Toggle id="n3" label="System downtime alerts" defaultChecked={true} />
                  <Toggle id="n4" label="Weekly performance reports" defaultChecked={false} />
                </div>
                
                <h3 className="text-sm font-black uppercase tracking-widest mb-4 pt-6 border-t border-slate-100">Push Notifications</h3>
                <div className="space-y-3">
                  <Toggle id="n5" label="Critical bug reports" defaultChecked={true} />
                  <Toggle id="n6" label="New support tickets" defaultChecked={false} />
                </div>
              </div>
            )}

            {activeTab === 'security' && (
              <div className="space-y-6 max-w-2xl">
                <h3 className="text-sm font-black uppercase tracking-widest mb-4">Password & Authentication</h3>
                <div className="space-y-3">
                  <Toggle id="s1" label="Require Two-Factor Authentication (2FA) for all Superadmins" defaultChecked={true} />
                  <Toggle id="s2" label="Enforce strict password policy (Min 12 chars, symbols, numbers)" defaultChecked={true} />
                  <Toggle id="s3" label="Require 2FA for Tenant Owners" defaultChecked={false} />
                </div>
                
                <div className="pt-6 border-t border-slate-100">
                  <h3 className="text-sm font-black uppercase tracking-widest mb-4">Session Management</h3>
                  <div className="space-y-1.5 max-w-xs">
                    <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Session Timeout (Idle)</label>
                    <select className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-surface rounded-xl outline-none font-bold text-sm transition-all">
                      <option>15 Minutes</option>
                      <option>30 Minutes</option>
                      <option>1 Hour</option>
                      <option>4 Hours</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'appearance' && (
              <div className="space-y-6 max-w-2xl">
                <h3 className="text-sm font-black uppercase tracking-widest mb-4">Theme Preferences</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[
                    { id: 'light', icon: Sun, label: 'Light Mode' },
                    { id: 'dark', icon: Moon, label: 'Dark Mode' },
                    { id: 'system', icon: Monitor, label: 'System Default' },
                  ].map(mode => (
                    <button
                      key={mode.id}
                      onClick={() => setThemeMode(mode.id)}
                      className={cn(
                        "flex flex-col items-center justify-center gap-3 p-6 rounded-2xl border-2 transition-all",
                        themeMode === mode.id
                          ? "border-primary bg-primary/5 text-primary"
                          : "border-slate-100 bg-slate-50 text-slate-500 hover:border-slate-200"
                      )}
                    >
                      <mode.icon className="w-8 h-8" />
                      <span className="text-[10px] font-black uppercase tracking-widest">{mode.label}</span>
                    </button>
                  ))}
                </div>
                
                <div className="pt-6 mt-6 border-t border-slate-100">
                  <h3 className="text-sm font-black uppercase tracking-widest mb-4">Custom Branding</h3>
                  <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100 flex gap-3">
                    <Monitor className="w-5 h-5 text-amber-500 shrink-0" />
                    <div>
                      <h4 className="text-xs font-black text-amber-700 uppercase">White-Label Customization</h4>
                      <p className="text-[10px] font-bold text-amber-600 mt-1">Tenant-specific branding options (logos, colors) are managed within the Subscription plans module.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {showSaveModal && (
          <Modal isOpen={showSaveModal} onClose={() => {}} title="">
            <div className="flex flex-col items-center justify-center">
              {isSaving ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="w-16 h-16 border-4 border-slate-100 border-t-primary rounded-full mb-6"
                />
              ) : (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-16 h-16 bg-emerald-100 text-emerald-500 rounded-full flex items-center justify-center mb-6"
                >
                  <CheckCircle2 className="w-8 h-8" />
                </motion.div>
              )}
              <h3 className="text-lg font-black uppercase tracking-widest text-text-primary">
                {isSaving ? 'Saving Changes...' : 'Settings Saved!'}
              </h3>
              <p className="text-xs font-bold text-slate-400 mt-2">
                {isSaving ? 'Please wait while we apply your new configurations.' : 'Your platform settings have been successfully updated.'}
              </p>
            </div>
          </Modal>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Settings;
