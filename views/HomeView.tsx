
import React from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES, MOCK_SERVICES } from '../constants';
import { ArrowRight, Star, TrendingUp } from 'lucide-react';

const HomeView: React.FC = () => {
  const featured = MOCK_SERVICES.slice(0, 3);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="relative overflow-hidden bg-indigo-700 rounded-3xl p-8 md:p-12 text-white shadow-xl shadow-indigo-100">
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-3xl md:text-4xl font-extrabold mb-4 tracking-tight">Scale your Marketing with Expert Services.</h1>
          <p className="text-indigo-100 text-lg mb-8 leading-relaxed">
            Browse branding, SEO, and web services designed to fuel your DMSuite growth. 
            Selected items are handled via agent-assisted checkout for perfect results.
          </p>
          <Link 
            to="/marketplace" 
            className="inline-flex items-center px-6 py-3 bg-white text-indigo-700 font-bold rounded-xl hover:bg-indigo-50 transition-colors shadow-lg shadow-indigo-900/20"
          >
            Explore Marketplace <ArrowRight className="ml-2" size={20} />
          </Link>
        </div>
        <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none">
          <div className="grid grid-cols-2 gap-4 translate-x-1/4 -translate-y-1/4">
             {[...Array(8)].map((_, i) => (
               <div key={i} className="w-32 h-32 bg-white rounded-2xl rotate-12"></div>
             ))}
          </div>
        </div>
      </div>

      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold flex items-center">
            <Star className="text-amber-400 mr-2" fill="currentColor" size={20} />
            Service Categories
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {CATEGORIES.map((cat) => (
            <Link 
              key={cat.id} 
              to={`/marketplace?category=${cat.id}`}
              className="flex flex-col items-center justify-center p-6 bg-white border border-slate-200 rounded-2xl hover:border-indigo-400 hover:shadow-md transition-all group"
            >
              <div className={`p-4 rounded-xl ${cat.color} mb-3 group-hover:scale-110 transition-transform`}>
                {cat.icon}
              </div>
              <span className="font-semibold text-slate-700 text-sm">{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold flex items-center">
            <TrendingUp className="text-indigo-500 mr-2" size={20} />
            Featured Services
          </h2>
          <Link to="/marketplace" className="text-indigo-600 text-sm font-semibold hover:underline">View All</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featured.map((service) => (
            <Link 
              key={service.id} 
              to={`/marketplace/${service.id}`}
              className="bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow group"
            >
              <div className="h-48 overflow-hidden bg-slate-100">
                <img 
                  src={service.image} 
                  alt={service.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-500 px-2 py-0.5 bg-indigo-50 rounded">
                    {service.category}
                  </span>
                  <span className="font-bold text-slate-900">{service.price}</span>
                </div>
                <h3 className="font-bold text-lg text-slate-800 mb-1 leading-tight">{service.name}</h3>
                <p className="text-sm text-slate-500 line-clamp-2">{service.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomeView;
