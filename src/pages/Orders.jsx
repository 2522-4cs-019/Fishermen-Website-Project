import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft, ArrowRight, MapPin, Store, CreditCard, Banknote,
  Trash2, ShoppingBag, CheckCircle, Truck, X, Calculator, Calendar, Lock
} from 'lucide-react';

const Orders = () => {
  const navigate = useNavigate();

  // 🛒 STATE: Cart Items
  const [cart, setCart] = useState([
    { id: 1, name: 'Surmai (King Fish)', grade: 'A+', weight: '2 kg', price: 2500, image: '🐟' },
    { id: 2, name: 'Jumbo Prawns', grade: 'Standard', weight: '1 kg', price: 2100, image: '🦐' },
  ]);

  // 🚚 STATE: Delivery Logic
  const [deliveryMethod, setDeliveryMethod] = useState('delivery');
  const [distance, setDistance] = useState(4.5); // Default distance in km
  const [deliveryRate] = useState(50); // Rs 50 per km

  // 💳 STATE: Payment Logic
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [cardDetails, setCardDetails] = useState({ number: '', expiry: '', cvc: '', name: '' });

  // 📍 STATE: Address & Modal
  const [address, setAddress] = useState({
    fullAddress: 'Flat 402, Block 4, Clifton, near Ocean Mall',
    city: 'Karachi'
  });
  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
  const [tempAddress, setTempAddress] = useState({ ...address });
  const [isOrderPlaced, setIsOrderPlaced] = useState(false);
  const [isCalculating, setIsCalculating] = useState(false);

  // 🧮 CALCULATIONS
  const subtotal = cart.reduce((acc, item) => acc + item.price, 0);

  // Dynamic Fee Calculation
  const deliveryFee = deliveryMethod === 'delivery'
    ? Math.round(distance * deliveryRate)
    : 0;

  const total = subtotal + deliveryFee;

  // 🛠 HANDLERS
  const removeItem = (id) => setCart(cart.filter(item => item.id !== id));

  const handleCheckout = () => {
    setIsOrderPlaced(true);
    setTimeout(() => {
        setCart([]);
        setIsOrderPlaced(false);
    }, 3000);
  };

  const openAddressModal = () => {
    setTempAddress({ ...address });
    setIsAddressModalOpen(true);
  };

  // 👇 LOGIC: Simulate Map Distance Calculation
  const saveAddress = (e) => {
    e.preventDefault();
    setIsAddressModalOpen(false);
    setAddress({ ...tempAddress });

    // Simulate calculating new distance based on address change
    if (deliveryMethod === 'delivery') {
      setIsCalculating(true);
      setTimeout(() => {
        // Random distance between 2km and 15km for demo purposes
        // In a real app, this would come from Google Maps Distance Matrix API
        const newDistance = (Math.random() * (15 - 2) + 2).toFixed(1);
        setDistance(newDistance);
        setIsCalculating(false);
      }, 800);
    }
  };

  // 🟢 EMPTY STATE
  if (cart.length === 0 && !isOrderPlaced) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-slate-900 flex flex-col items-center justify-center p-6 text-center animate-in fade-in duration-500">
        <div className="bg-white dark:bg-slate-800 p-8 rounded-full shadow-lg mb-6">
          <ShoppingBag size={64} className="text-gray-300 dark:text-gray-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">Your cart is empty</h2>
        <Link to="/market" className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold mt-4 shadow-lg">Go to Market</Link>
      </div>
    );
  }

  // 🎉 SUCCESS STATE
  if (isOrderPlaced) {
    return (
      <div className="min-h-screen bg-green-50 dark:bg-green-900/20 flex flex-col items-center justify-center p-6 text-center">
        <div className="bg-green-100 dark:bg-green-900 p-6 rounded-full text-green-600 dark:text-green-400 mb-4 animate-bounce">
            <CheckCircle size={64} />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Order Placed!</h2>
        <p className="text-gray-600 dark:text-gray-300">Fresh catch on the way to:</p>
        <p className="font-bold text-gray-800 dark:text-white mt-1 max-w-xs mx-auto">{address.fullAddress}</p>
        <button onClick={() => setIsOrderPlaced(false)} className="mt-8 text-blue-600 font-bold hover:underline">Back to Orders</button>
      </div>
    );
  }

  // 🛒 CART VIEW
  return (
    // 👇 FIX 1: Increased 'pb-40' to 'pb-60' so content doesn't get hidden behind the raised footer
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 pb-60 animate-in fade-in duration-300 relative">

      {/* Header */}
      <div className="bg-white dark:bg-slate-800 p-4 sticky top-0 z-10 shadow-sm flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-full">
            <ArrowLeft size={24} className="text-gray-700 dark:text-white" />
        </button>
        <h1 className="text-xl font-bold text-gray-900 dark:text-white">Checkout</h1>
      </div>

      <div className="p-6 space-y-6">

        {/* 1. ORDER ITEMS */}
        <div className="space-y-4">
            <div className="flex justify-between items-end">
                <h3 className="font-bold text-gray-700 dark:text-gray-300">Order Summary</h3>
                <button onClick={() => setCart([])} className="text-xs text-red-500 font-medium">Clear Cart</button>
            </div>
            {cart.map((item) => (
                <div key={item.id} className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 flex justify-between items-center">
                    <div className="flex items-center gap-4">
                        <div className="text-2xl bg-gray-100 dark:bg-slate-700 w-12 h-12 flex items-center justify-center rounded-xl">{item.image}</div>
                        <div>
                            <h4 className="font-bold text-gray-800 dark:text-white">{item.name}</h4>
                            <p className="text-xs text-gray-500 dark:text-gray-400">{item.weight} • Grade {item.grade}</p>
                        </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                        <span className="font-bold text-gray-900 dark:text-white">Rs {item.price.toLocaleString()}</span>
                        <button onClick={() => removeItem(item.id)} className="text-gray-400 hover:text-red-500"><Trash2 size={18} /></button>
                    </div>
                </div>
            ))}
        </div>

        {/* 2. DELIVERY OPTIONS & MAP LOGIC */}
        <div>
            <h3 className="font-bold text-gray-700 dark:text-gray-300 mb-3">Delivery Method</h3>
            <div className="grid grid-cols-2 gap-3 mb-3">
                <button onClick={() => setDeliveryMethod('delivery')} className={`p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${deliveryMethod === 'delivery' ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300' : 'border-transparent bg-white dark:bg-slate-800 text-gray-500'}`}>
                    <Truck size={24} />
                    <span className="text-sm font-bold">Home Delivery</span>
                </button>
                <button onClick={() => setDeliveryMethod('pickup')} className={`p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${deliveryMethod === 'pickup' ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300' : 'border-transparent bg-white dark:bg-slate-800 text-gray-500'}`}>
                    <Store size={24} />
                    <span className="text-sm font-bold">Self Pickup</span>
                </button>
            </div>

            {/* Address & Distance Preview */}
            {deliveryMethod === 'delivery' && (
                <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-gray-100 dark:border-slate-700 space-y-3">
                    <div className="flex items-start gap-3">
                        <MapPin className="text-blue-500 flex-shrink-0 mt-1" size={20} />
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-bold text-gray-800 dark:text-white">Delivery Location</p>
                            <p className="text-xs text-gray-500 line-clamp-2">{address.fullAddress}</p>
                        </div>
                        <button onClick={openAddressModal} className="text-xs font-bold text-blue-600 px-2 py-1 bg-blue-50 dark:bg-blue-900/30 rounded">Change</button>
                    </div>

                    {/* 👇 DISTANCE INDICATOR */}
                    <div className="flex items-center gap-2 text-xs bg-gray-50 dark:bg-slate-900 p-2 rounded-lg text-gray-500">
                        {isCalculating ? (
                             <span className="animate-pulse flex items-center gap-2">Calculating distance from Fish Market...</span>
                        ) : (
                            <>
                                <MapPin size={14} />
                                <span>Distance from Market: <span className="font-bold text-gray-800 dark:text-white">{distance} km</span></span>
                            </>
                        )}
                    </div>
                </div>
            )}
        </div>

        {/* 3. PAYMENT METHOD & CARD INPUT */}
        <div>
            <h3 className="font-bold text-gray-700 dark:text-gray-300 mb-3">Payment</h3>
            <div className="space-y-3">
                {/* Pay Online Option */}
                <div className={`rounded-xl border transition-all overflow-hidden ${paymentMethod === 'online' ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'border-gray-100 dark:border-slate-700 bg-white dark:bg-slate-800'}`}>
                    <label className="flex items-center gap-4 p-4 cursor-pointer">
                        <input type="radio" name="payment" className="w-5 h-5 text-blue-600" checked={paymentMethod === 'online'} onChange={() => setPaymentMethod('online')} />
                        <CreditCard className="text-gray-600 dark:text-gray-300" size={24} />
                        <div className="flex-1">
                            <span className="block font-bold text-gray-800 dark:text-white">Pay Online</span>
                            <span className="text-xs text-gray-500">Credit/Debit Card</span>
                        </div>
                    </label>

                    {/* 👇 CREDIT CARD INPUT FORM (Shows only if Online is selected) */}
                    {paymentMethod === 'online' && (
                        <div className="px-4 pb-4 animate-in slide-in-from-top-2 duration-200">
                            <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-blue-200 dark:border-blue-800 space-y-3">
                                <div>
                                    <label className="text-[10px] font-bold text-gray-500 uppercase">Card Number</label>
                                    <div className="flex items-center gap-2 border-b border-gray-200 dark:border-gray-700 py-1">
                                        <CreditCard size={16} className="text-gray-400"/>
                                        <input type="text" placeholder="0000 0000 0000 0000" className="w-full bg-transparent outline-none text-sm font-mono text-gray-800 dark:text-white" />
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="flex-1">
                                        <label className="text-[10px] font-bold text-gray-500 uppercase">Expiry</label>
                                        <div className="flex items-center gap-2 border-b border-gray-200 dark:border-gray-700 py-1">
                                            <Calendar size={16} className="text-gray-400"/>
                                            <input type="text" placeholder="MM/YY" className="w-full bg-transparent outline-none text-sm font-mono text-gray-800 dark:text-white" />
                                        </div>
                                    </div>
                                    <div className="w-20">
                                        <label className="text-[10px] font-bold text-gray-500 uppercase">CVC</label>
                                        <div className="flex items-center gap-2 border-b border-gray-200 dark:border-gray-700 py-1">
                                            <Lock size={16} className="text-gray-400"/>
                                            <input type="password" placeholder="123" className="w-full bg-transparent outline-none text-sm font-mono text-gray-800 dark:text-white" />
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <label className="text-[10px] font-bold text-gray-500 uppercase">Cardholder Name</label>
                                    <input type="text" placeholder="e.g. ALI KHAN" className="w-full bg-transparent border-b border-gray-200 dark:border-gray-700 py-1 outline-none text-sm text-gray-800 dark:text-white" />
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* COD Option */}
                <label className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all ${paymentMethod === 'cod' ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'border-gray-100 dark:border-slate-700 bg-white dark:bg-slate-800'}`}>
                    <input type="radio" name="payment" className="w-5 h-5 text-blue-600" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} />
                    <Banknote className="text-gray-600 dark:text-gray-300" size={24} />
                    <div className="flex-1">
                        <span className="block font-bold text-gray-800 dark:text-white">Cash on Delivery</span>
                        <span className="text-xs text-gray-500">Pay when you receive</span>
                    </div>
                </label>
            </div>
        </div>
      </div>

      {/* 4. FOOTER (Totals) - Fixed Viewport Issue */}
      {/* 👇 FIX 2: Changed 'bottom-0' to 'bottom-[90px]' to raise the panel above the visible bottom navigation bar */}
      <div className="fixed bottom-[90px] left-0 right-0 bg-white dark:bg-slate-800 border-t border-gray-200 dark:border-slate-700 p-6 rounded-t-3xl shadow-[0_-5px_20px_rgba(0,0,0,0.1)] z-40">
        <div className="flex justify-between items-center mb-2 text-sm">
            <span className="text-gray-500">Subtotal</span>
            <span className="font-bold text-gray-900 dark:text-white">Rs {subtotal.toLocaleString()}</span>
        </div>
        <div className="flex justify-between items-center mb-6 text-sm">
            <span className="text-gray-500 flex items-center gap-1">
                Delivery Fee
                {deliveryMethod === 'delivery' && <span className="text-[10px] bg-gray-100 px-1 rounded text-gray-500">({distance} km)</span>}
            </span>
            <span className="font-bold text-gray-900 dark:text-white">
                {deliveryMethod === 'pickup' ? 'Free' : `Rs ${deliveryFee}`}
            </span>
        </div>
        <div className="flex items-center gap-4">
            <div className="flex-1">
                <p className="text-xs text-gray-500 uppercase font-bold">Total to Pay</p>
                <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">Rs {total.toLocaleString()}</p>
            </div>
            <button onClick={handleCheckout} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-4 rounded-2xl font-bold shadow-lg flex items-center gap-2 active:scale-95 transition-all w-full justify-center sm:w-auto">
                Place Order <ArrowRight size={20} />
            </button>
        </div>
      </div>

      {/* ADDRESS MODAL */}
      {isAddressModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white dark:bg-slate-800 w-full max-w-sm rounded-3xl p-6 shadow-2xl scale-100 animate-in zoom-in-95 duration-200">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">Change Address</h3>
                    <button onClick={() => setIsAddressModalOpen(false)} className="text-gray-400 hover:text-gray-600 dark:hover:text-white"><X size={24} /></button>
                </div>
                <form onSubmit={saveAddress} className="space-y-4">
                    <div>
                        <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase mb-1">Full Delivery Address</label>
                        <textarea required rows="3" value={tempAddress.fullAddress} onChange={(e) => setTempAddress({...tempAddress, fullAddress: e.target.value})} className="w-full bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl p-3 text-gray-800 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none resize-none" placeholder="House No, Floor, Building Name, Street..." />
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase mb-1">City</label>
                        <input type="text" required value={tempAddress.city} onChange={(e) => setTempAddress({...tempAddress, city: e.target.value})} className="w-full bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl p-3 text-gray-800 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none" placeholder="e.g. Karachi" />
                    </div>
                    <button type="submit" className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl mt-4 active:scale-95 transition-transform">
                        Save & Calculate Delivery
                    </button>
                </form>
            </div>
        </div>
      )}
    </div>
  );
};

export default Orders;