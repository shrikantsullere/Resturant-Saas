import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users as UsersIcon, Shield, Lock, Activity, UserX, Search, Filter, Edit, Key, LogIn, ChevronRight, CheckCircle2, X } from 'lucide-react';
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

const dummyUsers = [
  { id: 1, name: 'John Smith', role: 'Owner', email: 'john@oceanseafood.com', restaurant: 'Ocean Seafood', status: 'Active', lastLogin: '2 mins ago' },
  { id: 2, name: 'Sarah Connor', role: 'Owner', email: 'sarah@burgerhub.com', restaurant: 'Burger Hub', status: 'Active', lastLogin: '1 hour ago' },
  { id: 3, name: 'Mike Ross', role: 'Manager', email: 'mike@oceanseafood.com', restaurant: 'Ocean Seafood', status: 'Active', lastLogin: '5 hours ago' },
  { id: 4, name: 'Anna Lee', role: 'Cashier', email: 'anna@thaikitchen.com', restaurant: 'Thai Kitchen', status: 'Active', lastLogin: '1 day ago' },
  { id: 5, name: 'Tom Hanks', role: 'Customer', email: 'tom@example.com', restaurant: 'Global', status: 'Active', lastLogin: '3 days ago' },
  { id: 6, name: 'Bad Actor', role: 'Employee', email: 'spam@spam.com', restaurant: 'Roma Pizzeria', status: 'Blocked', lastLogin: '1 week ago' },
];

const dummyLogs = [
  { id: 1, user: 'John Smith', action: 'Successful Login', ip: '192.168.1.1', time: '10:45 AM, 16 May 2026', location: 'New York, US' },
  { id: 2, user: 'Unknown', action: 'Failed Login (Invalid Password)', ip: '145.22.1.99', time: '09:12 AM, 16 May 2026', location: 'Moscow, RU' },
  { id: 3, user: 'Sarah Connor', action: 'Password Changed', ip: '10.0.0.5', time: '08:30 AM, 15 May 2026', location: 'Austin, TX' },
];

const Users = () => {
  const [activeTab, setActiveTab] = useState('owners');
  const [searchTerm, setSearchTerm] = useState('');
  const [editUser, setEditUser] = useState(null);

  const tabs = [
    { id: 'owners', label: 'Restaurant Owners', icon: Shield },
    { id: 'employees', label: 'Employees', icon: UsersIcon },
    { id: 'customers', label: 'Customers', icon: UsersIcon },
    { id: 'blocked', label: 'Blocked Users', icon: UserX },
    { id: 'activity', label: 'Login Activity', icon: Activity },
  ];

  const getFilteredUsers = () => {
    let filtered = dummyUsers;
    if (activeTab === 'owners') filtered = dummyUsers.filter(u => u.role === 'Owner' && u.status === 'Active');
    else if (activeTab === 'employees') filtered = dummyUsers.filter(u => ['Manager', 'Cashier', 'Chef', 'Waiter'].includes(u.role) && u.status === 'Active');
    else if (activeTab === 'customers') filtered = dummyUsers.filter(u => u.role === 'Customer' && u.status === 'Active');
    else if (activeTab === 'blocked') filtered = dummyUsers.filter(u => u.status === 'Blocked');
    
    return filtered.filter(u => u.name.toLowerCase().includes(searchTerm.toLowerCase()) || u.email.toLowerCase().includes(searchTerm.toLowerCase()));
  };

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          <h1 className="text-xl lg:text-2xl font-black text-text-primary tracking-tight uppercase">User Management</h1>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Cross-tenant IAM and security</p>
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

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card bg-surface border-none shadow-xl shadow-slate-100/50 flex flex-col min-h-[500px]">
        
        {activeTab !== 'activity' && (
          <div className="p-5 lg:p-6 border-b border-slate-50 flex justify-between gap-4 shrink-0">
            <div className="relative w-full max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search by name or email..."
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

        <div className="flex-1 overflow-auto p-5 lg:p-6">
          {activeTab !== 'activity' ? (
            <div className="space-y-3">
              <div className="hidden lg:grid grid-cols-6 gap-4 mb-2 px-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                <div className="col-span-2">User Details</div>
                <div>Role</div>
                <div>Restaurant</div>
                <div>Last Login</div>
                <div>Actions</div>
              </div>
              {getFilteredUsers().map(user => (
                <div key={user.id} className="group flex flex-col lg:grid lg:grid-cols-6 lg:items-center gap-4 p-4 bg-slate-50 rounded-2xl hover:bg-primary/5 border border-transparent hover:border-primary/10 transition-all">
                  <div className="col-span-2 flex items-center gap-3">
                    <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center shrink-0">
                      <span className="text-xs font-black text-slate-500 uppercase">{user.name.charAt(0)}</span>
                    </div>
                    <div>
                      <h4 className="text-[12px] font-black text-text-primary uppercase">{user.name}</h4>
                      <p className="text-[9px] font-bold text-slate-400">{user.email}</p>
                    </div>
                  </div>
                  <div>
                    <span className={cn("px-2 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest inline-flex items-center gap-1", 
                      user.role === 'Owner' ? "bg-amber-100 text-amber-600" :
                      user.role === 'Customer' ? "bg-indigo-100 text-indigo-600" :
                      "bg-emerald-100 text-emerald-600"
                    )}>
                      {user.role === 'Owner' && <Shield className="w-3 h-3" />}
                      {user.role}
                    </span>
                  </div>
                  <div className="text-[11px] font-bold text-slate-600">{user.restaurant}</div>
                  <div className="text-[10px] font-bold text-slate-500">{user.lastLogin}</div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => setEditUser(user)} className="p-2 bg-white text-slate-600 hover:text-primary rounded-lg shadow-sm border border-slate-100 transition-colors">
                      <Edit className="w-4 h-4" />
                    </button>
                    {activeTab !== 'blocked' ? (
                      <button className="p-2 bg-white text-slate-600 hover:text-rose-500 rounded-lg shadow-sm border border-slate-100 transition-colors">
                        <UserX className="w-4 h-4" />
                      </button>
                    ) : (
                      <button className="p-2 bg-white text-slate-600 hover:text-emerald-500 rounded-lg shadow-sm border border-slate-100 transition-colors">
                        <CheckCircle2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-sm font-black uppercase tracking-widest">Global Security Log</h3>
                <button className="text-[10px] font-black text-primary uppercase tracking-widest hover:underline">Download Logs</button>
              </div>
              <div className="relative border-l-2 border-slate-100 ml-4 space-y-6">
                {dummyLogs.map((log, i) => (
                  <div key={i} className="relative pl-6">
                    <div className={cn("absolute -left-[9px] top-1 w-4 h-4 rounded-full border-2 border-white", 
                      log.action.includes('Failed') ? 'bg-rose-500' : 
                      log.action.includes('Changed') ? 'bg-amber-500' : 'bg-emerald-500'
                    )} />
                    <div className="p-4 bg-slate-50 rounded-2xl">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <span className={cn("text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-md", 
                            log.action.includes('Failed') ? 'bg-rose-100 text-rose-600' : 
                            log.action.includes('Changed') ? 'bg-amber-100 text-amber-600' : 'bg-emerald-100 text-emerald-600'
                          )}>
                            {log.action}
                          </span>
                          <h4 className="text-sm font-bold text-text-primary mt-2">{log.user}</h4>
                        </div>
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{log.time}</span>
                      </div>
                      <p className="text-[10px] font-bold text-slate-500">IP: {log.ip} • {log.location}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </motion.div>

      {/* Edit User/Permissions Modal */}
      <AnimatePresence>
        {editUser && (
          <Modal isOpen={!!editUser} onClose={() => setEditUser(null)} title="Manage User Access">
            <div className="space-y-5">
              <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl">
                <div className="w-12 h-12 bg-slate-200 rounded-full flex items-center justify-center shrink-0">
                  <span className="text-lg font-black text-slate-500 uppercase">{editUser.name.charAt(0)}</span>
                </div>
                <div>
                  <h4 className="text-sm font-black text-text-primary uppercase tracking-wide">{editUser.name}</h4>
                  <p className="text-xs font-bold text-slate-500">{editUser.email}</p>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Account Role</label>
                <select 
                  defaultValue={editUser.role} 
                  className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-surface rounded-xl outline-none font-bold text-sm transition-all"
                >
                  <option value="Owner">Restaurant Owner (Full Admin)</option>
                  <option value="Manager">Manager</option>
                  <option value="Cashier">Cashier</option>
                  <option value="Waiter">Waiter</option>
                </select>
              </div>

              <div className="space-y-3 pt-4 border-t border-slate-100">
                <h4 className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Quick Actions</h4>
                <div className="grid grid-cols-2 gap-3">
                  <button className="flex flex-col items-center justify-center gap-2 p-3 bg-slate-50 hover:bg-slate-100 rounded-xl transition-all border border-slate-200">
                    <Key className="w-5 h-5 text-slate-500" />
                    <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest">Reset Password</span>
                  </button>
                  <button className="flex flex-col items-center justify-center gap-2 p-3 bg-slate-50 hover:bg-slate-100 rounded-xl transition-all border border-slate-200">
                    <LogIn className="w-5 h-5 text-slate-500" />
                    <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest">Force Logout</span>
                  </button>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button type="button" onClick={() => setEditUser(null)} className="flex-1 py-3.5 bg-slate-100 text-slate-600 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-200 transition-all">Cancel</button>
                <button type="button" className="flex-1 py-3.5 btn-primary rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-primary/20 transition-all">Save Changes</button>
              </div>
            </div>
          </Modal>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Users;
