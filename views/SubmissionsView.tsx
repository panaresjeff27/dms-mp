
import React from 'react';
import { Submission } from '../types';
import { Clock, CheckCircle2, MessageSquare, ExternalLink } from 'lucide-react';

interface Props {
  submissions: Submission[];
}

const SubmissionsView: React.FC<Props> = ({ submissions }) => {
  if (submissions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div className="bg-slate-100 p-8 rounded-full mb-6">
          <MessageSquare size={48} className="text-slate-300" />
        </div>
        <h2 className="text-2xl font-extrabold text-slate-900 mb-2">No requests yet</h2>
        <p className="text-slate-500 mb-8">Your service checkout history will appear here.</p>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">My Requests</h1>
        <p className="text-slate-500">Track your agent-assisted service orders and scoping status.</p>
      </div>

      <div className="space-y-6">
        {submissions.map((sub) => (
          <div key={sub.id} className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center space-x-4">
                <span className="text-sm font-bold text-slate-900">{sub.id}</span>
                <span className="text-xs text-slate-500">{new Date(sub.timestamp).toLocaleDateString()} at {new Date(sub.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  sub.status === 'pending' ? 'bg-amber-100 text-amber-700' : 
                  sub.status === 'reviewing' ? 'bg-blue-100 text-blue-700' : 'bg-emerald-100 text-emerald-700'
                }`}>
                  {sub.status}
                </span>
              </div>
            </div>
            
            <div className="p-6">
              <div className="space-y-4">
                {sub.items.map((item, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 rounded-lg bg-slate-100 flex-shrink-0">
                        <img src={item.service.image} alt={item.service.name} className="w-full h-full object-cover rounded-lg" />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-800 text-sm">{item.service.name}</h4>
                        <p className="text-xs text-slate-500">Quantity: {item.quantity}</p>
                      </div>
                    </div>
                    <span className="text-sm font-semibold text-slate-900">
                      {item.service.priceValue ? `$${(item.service.priceValue * item.quantity).toLocaleString()}` : 'Quote Pending'}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center text-slate-500 text-xs">
                  <Clock size={14} className="mr-1.5" />
                  Average response time: 2-4 hours
                </div>
                
                <div className="flex space-x-2 w-full sm:w-auto">
                  <button className="flex-1 sm:flex-none px-4 py-2 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors flex items-center justify-center">
                    <ExternalLink size={14} className="mr-2" /> Details
                  </button>
                  <button className="flex-1 sm:flex-none px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold hover:bg-indigo-700 transition-colors flex items-center justify-center">
                    <MessageSquare size={14} className="mr-2" /> Message Agent
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SubmissionsView;
