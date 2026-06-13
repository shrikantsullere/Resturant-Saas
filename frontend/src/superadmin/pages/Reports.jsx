import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BarChart3, PieChart, TrendingUp, Download, FileText, FileSpreadsheet, DownloadCloud, Calendar, Filter, X, ChevronRight } from 'lucide-react';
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

const dummyReports = [
  { id: 1, name: 'Global Sales Overview', date: 'May 2026', type: 'Sales', status: 'Ready' },
  { id: 2, name: 'Q2 Revenue Projections', date: 'Q2 2026', type: 'Revenue', status: 'Processing' },
  { id: 3, name: 'Tenant Churn Rate', date: 'Last 30 Days', type: 'Analytics', status: 'Ready' },
  { id: 4, name: 'User Login Frequency', date: 'This Week', type: 'Users', status: 'Ready' },
  { id: 5, name: 'Plan Upgrades/Downgrades', date: 'April 2026', type: 'Subscriptions', status: 'Ready' },
];

const Reports = () => {
  const [activeTab, setActiveTab] = useState('sales');
  const [exportOpen, setExportOpen] = useState(false);
  const [selectedReport, setSelectedReport] = useState(null);

  const tabs = [
    { id: 'sales', label: 'Sales Reports', icon: BarChart3 },
    { id: 'revenue', label: 'Revenue Reports', icon: TrendingUp },
    { id: 'analytics', label: 'Restaurant Analytics', icon: PieChart },
    { id: 'users', label: 'User Analytics', icon: BarChart3 },
    { id: 'subscriptions', label: 'Subscription Reports', icon: TrendingUp },
  ];

  const handleExport = (format) => {
    // In a real app, this would trigger the actual file download
    alert(`Exporting ${selectedReport ? selectedReport.name : 'Data'} as ${format.toUpperCase()}`);
    setExportOpen(false);
  };

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          <h1 className="text-xl lg:text-2xl font-black text-text-primary tracking-tight uppercase">Reports & Analytics</h1>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Exportable global insights</p>
        </div>
        <button 
          onClick={() => { setSelectedReport(null); setExportOpen(true); }}
          className="btn-primary h-12 px-5 rounded-xl flex items-center justify-center gap-2 font-black uppercase text-[10px] tracking-widest shadow-xl shadow-primary/20 active:scale-95 transition-all w-full sm:w-auto"
        >
          <DownloadCloud className="w-4 h-4" /> Global Export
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

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 lg:grid-cols-3 gap-6 min-h-[400px]">
        
        {/* Left Column - Report Generator/Filters */}
        <div className="lg:col-span-1 space-y-6">
          <div className="card p-5 lg:p-6 bg-surface border-none shadow-xl shadow-slate-100/50">
            <h3 className="text-sm font-black uppercase tracking-widest mb-4">Generate Report</h3>
            
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Time Period</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <select className="w-full pl-10 pr-4 py-3 bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-surface rounded-xl outline-none font-bold text-sm transition-all appearance-none">
                    <option>Last 7 Days</option>
                    <option>This Month</option>
                    <option>Last Month</option>
                    <option>This Quarter</option>
                    <option>Year to Date</option>
                    <option>Custom Range</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Data Segments</label>
                <div className="relative">
                  <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <select className="w-full pl-10 pr-4 py-3 bg-slate-50 border-2 border-transparent focus:border-primary/20 focus:bg-surface rounded-xl outline-none font-bold text-sm transition-all appearance-none">
                    <option>All Tenants (Global)</option>
                    <option>Enterprise Plans Only</option>
                    <option>Pro Plans Only</option>
                    <option>Specific Region</option>
                  </select>
                </div>
              </div>

              <button className="w-full py-3.5 bg-slate-100 text-slate-600 hover:bg-slate-200 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all mt-2">
                Generate View
              </button>
            </div>
          </div>
        </div>

        {/* Right Column - Report List & Preview */}
        <div className="lg:col-span-2">
          <div className="card bg-surface border-none shadow-xl shadow-slate-100/50 h-full flex flex-col">
            <div className="p-5 lg:p-6 border-b border-slate-50 flex justify-between items-center shrink-0">
              <h3 className="text-sm font-black uppercase tracking-widest">Available Reports</h3>
            </div>
            <div className="flex-1 overflow-auto p-5 lg:p-6 space-y-4">
              {dummyReports.map(report => (
                <div key={report.id} className="group flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-slate-50 rounded-2xl hover:border-primary/10 border border-transparent transition-all gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-primary/10 text-primary rounded-xl flex items-center justify-center shrink-0">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-[12px] font-black text-text-primary uppercase">{report.name}</h4>
                      <p className="text-[9px] font-bold text-slate-400 mt-0.5">{report.type} • {report.date}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between sm:justify-end gap-3 w-full sm:w-auto">
                    <span className={cn(
                      "px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest",
                      report.status === 'Ready' ? "bg-emerald-100 text-emerald-600" : "bg-amber-100 text-amber-600"
                    )}>
                      {report.status}
                    </span>
                    <button 
                      onClick={() => { setSelectedReport(report); setExportOpen(true); }}
                      disabled={report.status !== 'Ready'}
                      className="p-2 bg-white text-slate-600 hover:text-primary rounded-lg shadow-sm border border-slate-100 transition-colors disabled:opacity-50 disabled:hover:text-slate-600"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Export Configuration Modal */}
      <AnimatePresence>
        {exportOpen && (
          <Modal isOpen={exportOpen} onClose={() => setExportOpen(false)} title="Export Report">
            <div className="space-y-6">
              {selectedReport ? (
                <div className="p-4 bg-slate-50 rounded-2xl">
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Selected Report</p>
                  <h4 className="text-sm font-black text-text-primary uppercase tracking-wide mt-1">{selectedReport.name}</h4>
                  <p className="text-[10px] font-bold text-slate-500 mt-0.5">{selectedReport.date}</p>
                </div>
              ) : (
                <div className="p-4 bg-primary/5 border border-primary/10 rounded-2xl">
                  <p className="text-xs font-black text-primary uppercase tracking-widest">Global Dashboard Export</p>
                  <p className="text-[10px] font-bold text-slate-500 mt-1">Exporting current view with all applied filters.</p>
                </div>
              )}

              <div>
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 ml-1">Select Format</h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <button 
                    onClick={() => handleExport('pdf')}
                    className="flex flex-col items-center justify-center gap-3 p-4 bg-slate-50 hover:bg-slate-100 hover:border-rose-500/30 rounded-2xl transition-all border border-transparent group"
                  >
                    <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center group-hover:scale-110 transition-transform">
                      <FileText className="w-6 h-6 text-rose-500" />
                    </div>
                    <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">PDF format</span>
                  </button>

                  <button 
                    onClick={() => handleExport('excel')}
                    className="flex flex-col items-center justify-center gap-3 p-4 bg-slate-50 hover:bg-slate-100 hover:border-emerald-500/30 rounded-2xl transition-all border border-transparent group"
                  >
                    <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center group-hover:scale-110 transition-transform">
                      <FileSpreadsheet className="w-6 h-6 text-emerald-500" />
                    </div>
                    <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Excel (.xlsx)</span>
                  </button>

                  <button 
                    onClick={() => handleExport('csv')}
                    className="flex flex-col items-center justify-center gap-3 p-4 bg-slate-50 hover:bg-slate-100 hover:border-slate-500/30 rounded-2xl transition-all border border-transparent group"
                  >
                    <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center group-hover:scale-110 transition-transform">
                      <DownloadCloud className="w-6 h-6 text-slate-500" />
                    </div>
                    <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">CSV format</span>
                  </button>
                </div>
              </div>

              <div className="pt-2">
                <button type="button" onClick={() => setExportOpen(false)} className="w-full py-3.5 bg-slate-100 text-slate-600 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-200 transition-all">Cancel</button>
              </div>
            </div>
          </Modal>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Reports;
