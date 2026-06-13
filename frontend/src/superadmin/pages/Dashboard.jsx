import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Building2,
  TrendingUp,
  Users,
  CreditCard,
  Activity,
  MoreVertical,
  AlertCircle,
  X,
  ChevronRight,
  ShoppingBag,
  Bell,
  CheckCircle2,
  Database,
  Cpu,
  Wifi,
  BarChart3
} from 'lucide-react';
import { cn } from "../../utils/cn";
import { createPortal } from 'react-dom';

const dashboardData = {
  stats: {
    total_restaurants: 1284,
    total_revenue: 842500,
    active_users: 45291,
    live_orders: 892,
  },
  charts: {
    monthlyRevenue: [
      { month: 'Jan', revenue: 450000 },
      { month: 'Feb', revenue: 520000 },
      { month: 'Mar', revenue: 480000 },
      { month: 'Apr', revenue: 610000 },
      { month: 'May', revenue: 590000 },
      { month: 'Jun', revenue: 750000 },
      { month: 'Jul', revenue: 842500 },
    ],
    subscriptions: {
      enterprise: 25,
      pro: 45,
      basic: 30
    }
  }
};

const recentActivities = [
  { id: 1, message: 'New Restaurant Onboarded: Spicy Grill (NY)', time: '2 mins ago', type: 'success' },
  { id: 2, message: 'Subscription Upgraded: Ocean Seafood (Pro → Enterprise)', time: '1 hour ago', type: 'success' },
  { id: 3, message: 'Server Load Alert: Database CPU > 80%', time: '3 hours ago', type: 'warning' },
  { id: 4, message: 'Payment Failed: Burger Hub (Invoice #1092)', time: '5 hours ago', type: 'error' },
];

const systemStatus = [
  { name: 'API Gateway', status: 'operational', uptime: '99.99%', icon: Wifi },
  { name: 'Database Clusters', status: 'degraded', uptime: '99.95%', icon: Database },
  { name: 'Compute Nodes', status: 'operational', uptime: '100%', icon: Cpu },
];

// Modal Component
const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;
  return createPortal(
    <div className="fixed inset-0 z-[999] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-lg bg-surface rounded-3xl shadow-2xl overflow-hidden border border-slate-100 z-10"
      >
        <div className="px-6 py-5 border-b border-slate-50 flex justify-between items-center">
          <h3 className="text-sm font-black uppercase tracking-widest text-text-primary">{title}</h3>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-xl transition-all">
            <X className="w-4 h-4 text-slate-400" />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </motion.div>
    </div>,
    document.body
  );
};

const Dashboard = () => {
  const [alertsOpen, setAlertsOpen] = useState(false);
  const [statusOpen, setStatusOpen] = useState(false);

  const stats = [
    { id: 'revenue', name: 'Total Revenue', value: `₹${dashboardData.stats.total_revenue.toLocaleString()}`, icon: TrendingUp, change: '+18.2%', isUp: true, color: 'bg-emerald-50 text-emerald-600' },
    { id: 'restaurants', name: 'Total Restaurants', value: dashboardData.stats.total_restaurants.toLocaleString(), icon: Building2, change: '+12.5%', isUp: true, color: 'bg-primary/10 text-primary' },
    { id: 'users', name: 'Active Users', value: dashboardData.stats.active_users.toLocaleString(), icon: Users, change: '+5.4%', isUp: true, color: 'bg-indigo-50 text-indigo-500' },
    { id: 'orders', name: 'Live Orders', value: dashboardData.stats.live_orders.toLocaleString(), icon: ShoppingBag, change: '+24.1%', isUp: true, color: 'bg-amber-50 text-amber-500' },
  ];

  const currentRevenueData = dashboardData.charts.monthlyRevenue;
  const maxRevenue = Math.max(...currentRevenueData.map(d => d.revenue), 1);

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          <h1 className="text-xl lg:text-2xl font-black text-text-primary tracking-tight uppercase">Platform Overview</h1>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Superadmin Command Center</p>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => setAlertsOpen(true)} className="relative p-3 bg-white hover:bg-slate-50 text-slate-600 rounded-xl shadow-sm border border-slate-100 transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full animate-pulse" />
          </button>
          <button onClick={() => setStatusOpen(true)} className="flex items-center gap-2 px-4 py-3 bg-white hover:bg-slate-50 text-slate-600 rounded-xl shadow-sm border border-slate-100 transition-colors">
            <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-widest">System Status</span>
          </button>
        </div>
      </div>

      {/* Top Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {stats.map((stat) => (
          <div
            key={stat.id}
            className="card p-5 lg:p-6 bg-surface border-none shadow-xl shadow-slate-100/50 hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-300 group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110", stat.color)}>
                <stat.icon className="w-5 h-5" />
              </div>
              <div className={cn("flex items-center gap-1 text-[10px] font-black tracking-widest px-2 py-1 rounded-lg", stat.isUp ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600")}>
                {stat.isUp ? '↑' : '↓'} {stat.change}
              </div>
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.name}</p>
              <h3 className="text-2xl font-black text-text-primary tracking-tighter mt-1">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 card p-5 lg:p-6 bg-surface border-none shadow-xl shadow-slate-100/50">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h3 className="text-sm font-black uppercase tracking-widest">Revenue Growth</h3>
              <p className="text-[10px] font-bold text-slate-400 mt-1">Last 7 months MRR</p>
            </div>
            <button className="p-2 hover:bg-slate-50 text-slate-400 rounded-xl transition-colors">
              <MoreVertical className="w-5 h-5" />
            </button>
          </div>
          
          <div className="h-[250px] flex items-end gap-2 sm:gap-4 lg:gap-8 px-2 mt-4 relative">
            <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-[9px] font-black text-slate-300 uppercase tracking-widest pb-6">
              <span>₹8L</span>
              <span>₹4L</span>
              <span>₹0</span>
            </div>
            <div className="flex-1 flex items-end gap-2 sm:gap-4 lg:gap-8 pl-8 h-[226px]">
              {currentRevenueData.map((d, i) => (
                <div key={i} className="flex-1 flex flex-col justify-end items-center group relative h-full">
                  <div className="absolute -top-8 bg-slate-800 text-white text-[10px] font-black px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-10">
                    ₹{(d.revenue / 100000).toFixed(1)}L
                  </div>
                  <div 
                    className="w-full bg-primary/20 rounded-t-lg group-hover:bg-primary transition-all duration-500 relative overflow-hidden"
                    style={{ height: `${(d.revenue / maxRevenue) * 100}%` }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent opacity-0 group-hover:opacity-100" />
                  </div>
                  <span className="text-[9px] font-black text-slate-400 uppercase mt-3">{d.month}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Subscription Distribution */}
        <div className="card p-5 lg:p-6 bg-surface border-none shadow-xl shadow-slate-100/50 flex flex-col">
          <h3 className="text-sm font-black uppercase tracking-widest mb-6">Subscription Mix</h3>
          <div className="flex-1 flex flex-col justify-center gap-6">
            <div className="relative w-32 h-32 mx-auto">
              <svg viewBox="0 0 36 36" className="w-full h-full transform -rotate-90">
                {/* Enterprise */}
                <circle cx="18" cy="18" r="16" fill="none" className="stroke-primary" strokeWidth="4" strokeDasharray={`${dashboardData.charts.subscriptions.enterprise} 100`} />
                {/* Pro */}
                <circle cx="18" cy="18" r="16" fill="none" className="stroke-emerald-500" strokeWidth="4" strokeDasharray={`${dashboardData.charts.subscriptions.pro} 100`} strokeDashoffset={`-${dashboardData.charts.subscriptions.enterprise}`} />
                {/* Basic */}
                <circle cx="18" cy="18" r="16" fill="none" className="stroke-amber-500" strokeWidth="4" strokeDasharray={`${dashboardData.charts.subscriptions.basic} 100`} strokeDashoffset={`-${dashboardData.charts.subscriptions.enterprise + dashboardData.charts.subscriptions.pro}`} />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center flex-col">
                <span className="text-xl font-black text-text-primary tracking-tighter">986</span>
                <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Active</span>
              </div>
            </div>

            <div className="space-y-3">
              {[
                { label: 'Enterprise', value: '25%', color: 'bg-primary' },
                { label: 'Pro', value: '45%', color: 'bg-emerald-500' },
                { label: 'Basic', value: '30%', color: 'bg-amber-500' }
              ].map(item => (
                <div key={item.label} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={cn("w-2 h-2 rounded-full", item.color)} />
                    <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">{item.label}</span>
                  </div>
                  <span className="text-[11px] font-black text-text-primary">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Live System Status */}
        <div className="card p-5 lg:p-6 bg-surface border-none shadow-xl shadow-slate-100/50">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-sm font-black uppercase tracking-widest">Live System Status</h3>
            <button onClick={() => setStatusOpen(true)} className="text-[10px] font-black text-primary uppercase tracking-widest hover:underline">View All</button>
          </div>
          <div className="space-y-4">
            {systemStatus.map((sys, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-transparent hover:border-slate-200 transition-colors">
                <div className="flex items-center gap-4">
                  <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", sys.status === 'operational' ? 'bg-emerald-100 text-emerald-500' : 'bg-amber-100 text-amber-500')}>
                    <sys.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-black uppercase tracking-widest text-text-primary">{sys.name}</h4>
                    <p className="text-[10px] font-bold text-slate-400 mt-1">Uptime: {sys.uptime}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className={cn("animate-ping absolute inline-flex h-full w-full rounded-full opacity-75", sys.status === 'operational' ? 'bg-emerald-400' : 'bg-amber-400')} />
                    <span className={cn("relative inline-flex rounded-full h-2.5 w-2.5", sys.status === 'operational' ? 'bg-emerald-500' : 'bg-amber-500')} />
                  </span>
                  <span className="text-[9px] font-black uppercase tracking-widest text-slate-500">{sys.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="card p-5 lg:p-6 bg-surface border-none shadow-xl shadow-slate-100/50">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-sm font-black uppercase tracking-widest">Recent Activity Feed</h3>
            <button onClick={() => setAlertsOpen(true)} className="text-[10px] font-black text-primary uppercase tracking-widest hover:underline">View All</button>
          </div>
          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex gap-4">
                <div className="mt-1 relative">
                  <div className={cn(
                    "w-2 h-2 rounded-full ring-4 ring-white relative z-10",
                    activity.type === 'success' ? "bg-emerald-500" :
                    activity.type === 'warning' ? "bg-amber-500" : "bg-rose-500"
                  )} />
                  <div className="absolute top-2 bottom-[-16px] left-1/2 -translate-x-1/2 w-0.5 bg-slate-100" />
                </div>
                <div>
                  <p className="text-xs font-black text-text-primary">{activity.message}</p>
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Notifications Modal */}
      <AnimatePresence>
        {alertsOpen && (
          <Modal isOpen={alertsOpen} onClose={() => setAlertsOpen(false)} title="Platform Notifications">
            <div className="space-y-4">
              {recentActivities.map(activity => (
                <div key={`modal-notif-${activity.id}`} className={cn("p-4 rounded-2xl flex items-start gap-3", 
                  activity.type === 'error' ? 'bg-rose-50' : 
                  activity.type === 'warning' ? 'bg-amber-50' : 'bg-slate-50'
                )}>
                  {activity.type === 'error' ? <AlertCircle className="w-5 h-5 text-rose-500 shrink-0" /> :
                   activity.type === 'warning' ? <AlertCircle className="w-5 h-5 text-amber-500 shrink-0" /> :
                   <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />}
                  <div>
                    <h4 className="text-xs font-black text-text-primary">{activity.message}</h4>
                    <p className="text-[10px] font-bold text-slate-500 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <button onClick={() => setAlertsOpen(false)} className="w-full mt-6 btn-primary py-3.5 rounded-xl flex items-center justify-center gap-2 font-black uppercase text-[10px] tracking-widest shadow-xl shadow-primary/20">
              Mark All as Read
            </button>
          </Modal>
        )}
      </AnimatePresence>

      {/* System Status Modal */}
      <AnimatePresence>
        {statusOpen && (
          <Modal isOpen={statusOpen} onClose={() => setStatusOpen(false)} title="Detailed System Status">
            <div className="space-y-5">
              <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100">
                <div className="flex items-center gap-2 mb-2">
                  <AlertCircle className="w-4 h-4 text-amber-600" />
                  <span className="text-[10px] font-black text-amber-600 uppercase tracking-widest">Active Incident</span>
                </div>
                <p className="text-xs font-bold text-amber-700">Database clusters in ap-south-1 are experiencing high read latency (avg 450ms). Failover nodes are spinning up.</p>
              </div>
              <div className="space-y-3">
                {systemStatus.map((sys, i) => (
                  <div key={`modal-sys-${i}`} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                    <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">{sys.name}</span>
                    <span className={cn("text-[9px] font-black uppercase tracking-widest px-2 py-1 rounded-md", 
                      sys.status === 'operational' ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'
                    )}>
                      {sys.uptime} Uptime
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Modal>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Dashboard;
