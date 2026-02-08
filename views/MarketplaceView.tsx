
import React, { useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { MOCK_SERVICES, CATEGORIES } from '../constants';
import { Plus, Search as SearchIcon, Filter } from 'lucide-react';

interface Props {
  addToCart: (id: string) => void;
}

const MarketplaceView: React.FC<Props> = ({ addToCart }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('category');
  const searchQuery = searchParams.get('q') || '';

  const filteredServices = useMemo(() => {
    return MOCK_SERVICES.filter(service => {
      const matchCat = !activeCategory || service.category === activeCategory;
      const matchSearch = !searchQuery || service.name.toLowerCase().includes(searchQuery.toLowerCase()) || service.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Marketplace</h1>
          <p className="text-slate-500">Choose the best services for your digital strategy.</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative group">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500" size={18} />
            <input 
              type="text"
              placeholder="Search services..."
              className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full sm:w-64 transition-all"
              value={searchQuery}
              onChange={(e) => {
                const q = e.target.value;
                if (q) searchParams.set('q', q); else searchParams.delete('q');
                setSearchParams(searchParams);
              }}
            />
          </div>
          <div className="flex items-center space-x-1 overflow-x-auto pb-2 sm:pb-0 scrollbar-hide">
            <button
              onClick={() => {
                searchParams.delete('category');
                setSearchParams(searchParams);
              }}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap ${!activeCategory ? 'bg-indigo-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'}`}
            >
              All
            </button>
            {CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => {
                  searchParams.set('category', cat.id);
                  setSearchParams(searchParams);
                }}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap ${activeCategory === cat.id ? 'bg-indigo-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'}`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {filteredServices.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => (
            <div key={service.id} className="bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col group">
              <div className="h-44 relative overflow-hidden bg-slate-100">
                <img src={service.image} alt={service.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute top-4 left-4">
                   <span className="text-[10px] font-bold uppercase tracking-widest text-white px-2 py-1 bg-slate-900/60 backdrop-blur-md rounded-md">
                    {service.category}
                  </span>
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-slate-800 mb-2">{service.name}</h3>
                  <p className="text-slate-500 text-sm line-clamp-3 mb-4">{service.description}</p>
                </div>
                
                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <div className="flex flex-col">
                    <span className="text-xs text-slate-400 font-medium">Starts at</span>
                    <span className="font-bold text-indigo-600">{service.price}</span>
                  </div>
                  <div className="flex gap-2">
                    <Link 
                      to={`/marketplace/${service.id}`}
                      className="p-2.5 text-slate-500 hover:bg-slate-50 rounded-xl transition-colors border border-slate-200"
                    >
                      View
                    </Link>
                    <button 
                      onClick={() => addToCart(service.id)}
                      className="flex items-center px-4 py-2.5 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors font-semibold text-sm shadow-md shadow-indigo-100"
                    >
                      <Plus size={18} className="mr-1.5" /> Cart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white border border-dashed border-slate-300 rounded-3xl">
          <div className="max-w-xs mx-auto">
            <div className="bg-slate-100 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <Filter className="text-slate-400" size={32} />
            </div>
            <h3 className="text-lg font-bold text-slate-800">No services found</h3>
            <p className="text-slate-500 text-sm mt-1">Try adjusting your filters or search term.</p>
            <button 
              onClick={() => {
                setSearchParams({});
              }}
              className="mt-4 text-indigo-600 font-semibold"
            >
              Clear all filters
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MarketplaceView;
