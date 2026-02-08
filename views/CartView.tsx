
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartItem } from '../types';
import { MOCK_SERVICES } from '../constants';
import { 
  Trash2, 
  Minus, 
  Plus, 
  ShoppingBag, 
  ChevronRight, 
  CheckCircle2,
  XCircle,
  Clock
} from 'lucide-react';

interface Props {
  cart: CartItem[];
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, delta: number) => void;
  submitCart: () => void;
}

const CartView: React.FC<Props> = ({ cart, removeFromCart, updateQuantity, submitCart }) => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const cartDetails = cart.map(item => ({
    ...item,
    service: MOCK_SERVICES.find(s => s.id === item.serviceId)!
  }));

  const subtotal = cartDetails.reduce((sum, item) => {
    return sum + (item.service.priceValue ? item.service.priceValue * item.quantity : 0);
  }, 0);

  const handleCheckout = () => {
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      submitCart();
      setIsSubmitting(false);
      setShowSuccess(true);
    }, 1500);
  };

  if (showSuccess) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center animate-in zoom-in-90 duration-500">
        <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-6">
          <CheckCircle2 size={48} />
        </div>
        <h2 className="text-3xl font-extrabold text-slate-900 mb-2">Request Submitted!</h2>
        <p className="text-slate-500 max-w-md mx-auto mb-8">
          Your service selection has been sent to our Agent Inbox. A specialist will review your request and reach out via DMSuite messaging.
        </p>
        <div className="flex space-x-4">
          <Link to="/submissions" className="px-6 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-colors">
            View Requests
          </Link>
          <Link to="/marketplace" className="px-6 py-3 bg-white border border-slate-200 text-slate-700 rounded-xl font-bold hover:bg-slate-50 transition-colors">
            Return to Marketplace
          </Link>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div className="bg-slate-100 p-8 rounded-full mb-6">
          <ShoppingBag size={48} className="text-slate-300" />
        </div>
        <h2 className="text-2xl font-extrabold text-slate-900 mb-2">Your selection is empty</h2>
        <p className="text-slate-500 mb-8">Explore our marketplace to add digital marketing services.</p>
        <Link 
          to="/marketplace" 
          className="px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-100"
        >
          Browse Services
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in duration-500">
      <div className="lg:col-span-2 space-y-4">
        <h1 className="text-2xl font-extrabold text-slate-900 flex items-center mb-6">
          Selected Services <span className="ml-3 text-sm font-bold bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full">{cart.length}</span>
        </h1>

        {cartDetails.map((item) => (
          <div key={item.serviceId} className="bg-white border border-slate-200 p-5 rounded-2xl flex flex-col sm:flex-row items-center gap-6 group hover:border-indigo-200 transition-colors">
            <div className="w-full sm:w-24 h-24 rounded-xl overflow-hidden bg-slate-100 flex-shrink-0">
              <img src={item.service.image} alt={item.service.name} className="w-full h-full object-cover" />
            </div>
            
            <div className="flex-1">
              <h3 className="font-bold text-slate-800 text-lg leading-tight">{item.service.name}</h3>
              <p className="text-slate-500 text-xs mb-3 font-medium uppercase tracking-wider">{item.service.category}</p>
              <div className="flex items-center space-x-4">
                <button 
                  onClick={() => removeFromCart(item.serviceId)}
                  className="text-slate-400 hover:text-rose-500 flex items-center text-xs font-semibold"
                >
                  <Trash2 size={14} className="mr-1" /> Remove
                </button>
              </div>
            </div>

            <div className="flex flex-col items-end gap-3 w-full sm:w-auto">
              <div className="flex items-center bg-slate-50 border border-slate-200 rounded-lg p-1">
                <button 
                  onClick={() => updateQuantity(item.serviceId, -1)}
                  className="p-1 text-slate-500 hover:bg-white hover:shadow-sm rounded transition-all"
                >
                  <Minus size={16} />
                </button>
                <span className="w-10 text-center font-bold text-sm">{item.quantity}</span>
                <button 
                  onClick={() => updateQuantity(item.serviceId, 1)}
                  className="p-1 text-slate-500 hover:bg-white hover:shadow-sm rounded transition-all"
                >
                  <Plus size={16} />
                </button>
              </div>
              <div className="font-bold text-slate-900">
                {item.service.priceValue 
                  ? `$${(item.service.priceValue * item.quantity).toLocaleString()}` 
                  : 'Custom Quote'}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-6">
        <div className="bg-white border border-slate-200 rounded-3xl p-8 sticky top-8 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900 mb-6">Summary</h2>
          
          <div className="space-y-4 mb-8">
            <div className="flex justify-between text-slate-500 text-sm">
              <span>Estimated Subtotal</span>
              <span className="font-semibold text-slate-900">${subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-slate-500 text-sm">
              <span>Agent Review Fee</span>
              <span className="font-semibold text-emerald-600">FREE</span>
            </div>
            <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
              <span className="font-bold text-slate-900">Total Estimate</span>
              <span className="text-2xl font-extrabold text-indigo-600">${subtotal.toLocaleString()}</span>
            </div>
          </div>

          <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-2xl mb-6">
            <div className="flex items-start space-x-3 text-indigo-700">
              <Clock size={18} className="mt-0.5 shrink-0" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider mb-1">Process Note</p>
                <p className="text-xs leading-relaxed">No payment is required now. You are submitting a scoping request to an agent who will finalize the details with you.</p>
              </div>
            </div>
          </div>

          <button 
            onClick={handleCheckout}
            disabled={isSubmitting}
            className={`w-full py-4 rounded-2xl font-bold text-lg transition-all flex items-center justify-center shadow-lg ${
              isSubmitting 
                ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
                : 'bg-slate-900 text-white hover:bg-slate-800 shadow-slate-200'
            }`}
          >
            {isSubmitting ? (
              <div className="flex items-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-slate-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Submitting...
              </div>
            ) : (
              <>Submit to Agent <ChevronRight className="ml-2" size={20} /></>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartView;
