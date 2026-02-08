
import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { MOCK_SERVICES } from '../constants';
import { ChevronLeft, CheckCircle2, ShoppingCart, UserCheck, ShieldCheck, Zap } from 'lucide-react';

interface Props {
  addToCart: (id: string) => void;
}

const DetailView: React.FC<Props> = ({ addToCart }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const service = MOCK_SERVICES.find(s => s.id === id);

  if (!service) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold mb-4">Service not found</h2>
        <Link to="/marketplace" className="text-indigo-600 hover:underline">Back to Marketplace</Link>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in zoom-in-95 duration-500">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center text-slate-500 hover:text-slate-800 mb-6 font-medium group"
      >
        <ChevronLeft className="mr-1 group-hover:-translate-x-1 transition-transform" size={20} />
        Back to Results
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
            <div className="h-80 bg-slate-100 relative">
              <img src={service.image} alt={service.name} className="w-full h-full object-cover" />
              <div className="absolute bottom-6 left-6">
                <span className="px-3 py-1 bg-white/90 backdrop-blur rounded-full text-xs font-bold text-slate-900 uppercase tracking-widest shadow-sm">
                  {service.category}
                </span>
              </div>
            </div>
            <div className="p-8">
              <h1 className="text-3xl font-extrabold text-slate-900 mb-4">{service.name}</h1>
              <p className="text-slate-600 text-lg leading-relaxed mb-8">
                {service.fullDescription}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-bold text-slate-800 mb-4 flex items-center">
                    <CheckCircle2 className="text-emerald-500 mr-2" size={20} />
                    What's Included
                  </h3>
                  <ul className="space-y-3">
                    {service.includes.map((item, i) => (
                      <li key={i} className="flex items-start text-slate-600 text-sm">
                        <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full mt-1.5 mr-2 shrink-0"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 mb-4 flex items-center">
                    <Zap className="text-amber-500 mr-2" size={20} />
                    Ideal For
                  </h3>
                  <ul className="space-y-3">
                    {service.useCases.map((item, i) => (
                      <li key={i} className="flex items-start text-slate-600 text-sm">
                        <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full mt-1.5 mr-2 shrink-0"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 p-8 sticky top-8 shadow-xl shadow-slate-200/50">
            <div className="mb-6">
              <span className="text-sm text-slate-400 font-semibold uppercase tracking-wider">Estimated Pricing</span>
              <div className="text-4xl font-extrabold text-slate-900 mt-1">{service.price}</div>
              <p className="text-xs text-slate-400 mt-2 italic">* Final quote provided by your assigned agent after scoping.</p>
            </div>

            <button 
              onClick={() => {
                addToCart(service.id);
                navigate('/cart');
              }}
              className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold text-lg hover:bg-indigo-700 transition-all flex items-center justify-center mb-4 shadow-lg shadow-indigo-200"
            >
              <ShoppingCart className="mr-2" size={22} /> Add to Selection
            </button>

            <div className="space-y-4 pt-6 border-t border-slate-100">
              <div className="flex items-start space-x-3">
                <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                  <UserCheck size={18} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-800">Agent-Guided Process</h4>
                  <p className="text-xs text-slate-500">Your agent will contact you within 24 hours to finalize details.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
                  <ShieldCheck size={18} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-800">DMSuite Certified</h4>
                  <p className="text-xs text-slate-500">All services are delivered by our internal verified teams.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailView;
