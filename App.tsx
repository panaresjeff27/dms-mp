
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  LayoutGrid, 
  ShoppingCart, 
  History, 
  Info,
  ChevronRight,
  Menu,
  X,
  Plus,
  Trash2,
  CheckCircle2
} from 'lucide-react';

import { Service, CartItem, Submission } from './types';
import { MOCK_SERVICES, CATEGORIES } from './constants';
import HomeView from './views/HomeView';
import MarketplaceView from './views/MarketplaceView';
import DetailView from './views/DetailView';
import CartView from './views/CartView';
import SubmissionsView from './views/SubmissionsView';

const Sidebar = ({ isOpen, toggle }: { isOpen: boolean; toggle: () => void }) => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Overview', icon: <LayoutGrid size={20} /> },
    { path: '/marketplace', label: 'Marketplace', icon: <ShoppingCart size={20} /> },
    { path: '/submissions', label: 'My Requests', icon: <History size={20} /> },
  ];

  return (
    <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 text-white transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0`}>
      <div className="flex flex-col h-full">
        <div className="p-6 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center font-bold text-white">DM</div>
            <span className="text-xl font-bold tracking-tight">Marketplace</span>
          </div>
          <button onClick={toggle} className="md:hidden text-slate-400 hover:text-white">
            <X size={24} />
          </button>
        </div>

        <nav className="flex-1 px-4 py-4 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path))
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              {item.icon}
              <span className="font-medium">{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="p-4 bg-slate-800/50 m-4 rounded-xl">
          <div className="flex items-center space-x-2 text-indigo-400 mb-1">
            <Info size={16} />
            <span className="text-xs font-semibold uppercase tracking-wider">MVP Status</span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Local Persistence enabled. Checkouts are sent to mock Agent inbox.
          </p>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('dmsuite_cart');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [submissions, setSubmissions] = useState<Submission[]>(() => {
    const saved = localStorage.getItem('dmsuite_submissions');
    return saved ? JSON.parse(saved) : [];
  });

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('dmsuite_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('dmsuite_submissions', JSON.stringify(submissions));
  }, [submissions]);

  const addToCart = (serviceId: string) => {
    setCart(prev => {
      const existing = prev.find(item => item.serviceId === serviceId);
      if (existing) {
        return prev.map(item => item.serviceId === serviceId ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { serviceId, quantity: 1 }];
    });
  };

  const removeFromCart = (serviceId: string) => {
    setCart(prev => prev.filter(item => item.serviceId !== serviceId));
  };

  const updateQuantity = (serviceId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.serviceId === serviceId) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const clearCart = () => setCart([]);

  const submitCart = () => {
    const newSubmission: Submission = {
      id: `SUB-${Date.now()}`,
      timestamp: new Date().toISOString(),
      items: cart.map(item => ({
        ...item,
        service: MOCK_SERVICES.find(s => s.id === item.serviceId)!
      })),
      status: 'pending'
    };
    setSubmissions([newSubmission, ...submissions]);
    clearCart();
  };

  return (
    <Router>
      <div className="flex h-screen overflow-hidden">
        <Sidebar isOpen={isSidebarOpen} toggle={() => setIsSidebarOpen(!isSidebarOpen)} />
        
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 md:px-8 flex-shrink-0">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="md:hidden p-2 text-slate-500 hover:text-slate-900"
            >
              <Menu size={24} />
            </button>
            
            <div className="hidden md:flex items-center text-sm text-slate-500 font-medium">
              <span>Platform</span>
              <ChevronRight size={16} className="mx-2" />
              <span className="text-slate-900">Marketplace</span>
            </div>

            <div className="flex items-center space-x-4">
              <Link to="/cart" className="relative p-2 text-slate-500 hover:text-indigo-600 transition-colors">
                <ShoppingCart size={22} />
                {cart.length > 0 && (
                  <span className="absolute top-0 right-0 bg-indigo-600 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                    {cart.reduce((sum, item) => sum + item.quantity, 0)}
                  </span>
                )}
              </Link>
              <div className="h-8 w-8 rounded-full bg-slate-200 border border-slate-300"></div>
            </div>
          </header>

          <main className="flex-1 overflow-y-auto bg-slate-50/50 p-4 md:p-8">
            <div className="max-w-6xl mx-auto">
              <Routes>
                <Route path="/" element={<HomeView />} />
                <Route path="/marketplace" element={<MarketplaceView addToCart={addToCart} />} />
                <Route path="/marketplace/:id" element={<DetailView addToCart={addToCart} />} />
                <Route path="/cart" element={
                  <CartView 
                    cart={cart} 
                    removeFromCart={removeFromCart} 
                    updateQuantity={updateQuantity}
                    submitCart={submitCart}
                  />
                } />
                <Route path="/submissions" element={<SubmissionsView submissions={submissions} />} />
              </Routes>
            </div>
          </main>
        </div>
      </div>
    </Router>
  );
}
