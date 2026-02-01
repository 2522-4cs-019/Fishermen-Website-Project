import React, { useState, useEffect } from 'react';
import {
  Anchor, Fish, User, Lock, Mail, ArrowRight,
  AlertCircle, Phone, CreditCard, Camera, Clock, XCircle, Ban
} from 'lucide-react';

// 🔒 DEFAULT USERS
const DEFAULT_USERS = [
    { email: 'admin@gmail.com', password: '123', role: 'admin', name: 'Super Admin', status: 'approved' },
    { email: 'seller@gmail.com', password: '123', role: 'seller', name: 'Ali Fisherman', status: 'approved', boatName: 'Al-Madina' },
    { email: 'buyer@gmail.com', password: '123', role: 'buyer', name: 'Fresh Foods Ltd', status: 'approved' }
];

const Auth = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [selectedRole, setSelectedRole] = useState('seller');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // 🔄 LOAD USERS
  const [users, setUsers] = useState(() => {
      const saved = localStorage.getItem('mahiGeerUsers');
      return saved ? JSON.parse(saved) : DEFAULT_USERS;
  });

  const [formData, setFormData] = useState({
    name: '', email: '', password: '', phone: '', cnic: '',
    idCardImage: null, selfieImage: null
  });

  useEffect(() => {
      localStorage.setItem('mahiGeerUsers', JSON.stringify(users));
  }, [users]);

  // Handle Image Conversion to Base64
  const handleFileChange = (e, field) => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
            setFormData(prev => ({ ...prev, [field]: reader.result }));
        };
        reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    setTimeout(() => {
        const inputEmail = formData.email.toLowerCase().trim();
        const inputPass = formData.password;

        if (isLogin) {
            // RELOAD USERS from Storage (to get latest block status)
            const currentUsers = JSON.parse(localStorage.getItem('mahiGeerUsers')) || users;
            const user = currentUsers.find(u => u.email === inputEmail);

            if (!user) {
                setError({ type: 'error', msg: 'Account not found. Please Sign Up first.' });
                setLoading(false);
                return;
            }

            if (user.password !== inputPass) {
                setError({ type: 'error', msg: 'Incorrect password.' });
                setLoading(false);
                return;
            }

            // ✅ CORRECT TIMER LOGIC
            if (user.status === 'blocked') {
                const blockedUntil = new Date(user.blockedUntil);
                const now = new Date();

                if (now < blockedUntil) {
                    const diff = blockedUntil - now;

                    // Math for Hours and Minutes
                    const hours = Math.floor(diff / (1000 * 60 * 60));
                    const minutes = Math.ceil((diff % (1000 * 60 * 60)) / (1000 * 60));

                    // Format the string
                    let timeString = '';
                    if (hours > 0) timeString += `${hours} hr `;
                    timeString += `${minutes} min`;

                    setError({
                        type: 'blocked',
                        msg: `Account Temporarily Blocked`,
                        reason: `Try again in ${timeString}. Reason: ${user.blockReason || 'Violation'}`
                    });
                    setLoading(false);
                    return;
                }
            }

            if (user.role === 'seller') {
                if (user.status === 'pending') {
                    setError({ type: 'pending', msg: 'Account under review. Please wait for Admin approval.' });
                    setLoading(false);
                    return;
                }
                if (user.status === 'rejected') {
                    setError({
                        type: 'rejected',
                        msg: 'Application Rejected',
                        reason: user.rejectionReason || 'Documents invalid.'
                    });
                    setLoading(false);
                    return;
                }
            }

            onLogin(user);
        } else {
            // SIGN UP LOGIC
            if (users.find(u => u.email === inputEmail)) {
                setError({ type: 'error', msg: 'User already exists. Please Log In.' });
                setLoading(false);
                return;
            }

            if (selectedRole === 'seller' && (!formData.cnic || !formData.idCardImage || !formData.selfieImage)) {
                setError({ type: 'error', msg: 'Sellers must upload documents.' });
                setLoading(false);
                return;
            }

            const newUserStatus = selectedRole === 'seller' ? 'pending' : 'approved';

            const newUser = {
                id: Date.now(),
                email: inputEmail,
                password: formData.password,
                name: formData.name,
                role: selectedRole,
                status: newUserStatus,
                phone: formData.phone,
                cnic: formData.cnic,
                idCardImage: formData.idCardImage,
                selfieImage: formData.selfieImage,
                boatName: selectedRole === 'seller' ? 'New Boat' : null
            };

            setUsers(prev => [...prev, newUser]);

            if (newUserStatus === 'pending') {
                setError({ type: 'pending', msg: 'Application Submitted! Admin will review shortly.' });
                setIsLogin(true);
            } else {
                onLogin(newUser);
            }
        }

        setLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-slate-50 dark:bg-slate-900 transition-colors">
      <div className="bg-white dark:bg-slate-800 w-full max-w-lg p-8 rounded-3xl shadow-xl border border-gray-100 dark:border-slate-700">

        <div className="flex justify-center mb-6">
            <div className="bg-gray-100 dark:bg-slate-700 p-1 rounded-xl flex w-full">
                <button onClick={() => {setIsLogin(true); setError(null)}} className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${isLogin ? 'bg-white dark:bg-slate-600 shadow-sm text-blue-600 dark:text-blue-400' : 'text-gray-500'}`}>Log In</button>
                <button onClick={() => {setIsLogin(false); setError(null)}} className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${!isLogin ? 'bg-white dark:bg-slate-600 shadow-sm text-blue-600 dark:text-blue-400' : 'text-gray-500'}`}>Sign Up</button>
            </div>
        </div>

        <h2 className="text-2xl font-bold dark:text-white mb-6 text-center">
            {isLogin ? 'Welcome Back' : `Create ${selectedRole === 'seller' ? 'Seller' : 'Buyer'} Account`}
        </h2>

        {error && (
            <div className={`mb-4 p-4 rounded-xl border flex items-start gap-3 text-sm font-bold animate-pulse
                ${error.type === 'error' ? 'bg-red-50 border-red-200 text-red-600' : ''}
                ${error.type === 'blocked' ? 'bg-red-50 border-red-200 text-red-600' : ''}
                ${error.type === 'pending' ? 'bg-yellow-50 border-yellow-200 text-yellow-700' : ''}
                ${error.type === 'rejected' ? 'bg-red-50 border-red-200 text-red-600' : ''}
            `}>
                {error.type === 'error' && <AlertCircle size={20} />}
                {error.type === 'blocked' && <Ban size={20} />}
                {error.type === 'pending' && <Clock size={20} />}
                {error.type === 'rejected' && <XCircle size={20} />}
                <div>
                    <p>{error.msg}</p>
                    {error.reason && <p className="mt-1 font-normal text-xs">{error.reason}</p>}
                </div>
            </div>
        )}

        {!isLogin && (
            <div className="grid grid-cols-2 gap-3 mb-6">
                <button onClick={() => setSelectedRole('seller')} className={`p-3 rounded-xl border-2 flex flex-col items-center gap-1 ${selectedRole === 'seller' ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-gray-200'}`}><Anchor size={20} /><span className="text-xs font-bold">Seller</span></button>
                <button onClick={() => setSelectedRole('buyer')} className={`p-3 rounded-xl border-2 flex flex-col items-center gap-1 ${selectedRole === 'buyer' ? 'border-green-500 bg-green-50 text-green-700' : 'border-gray-200'}`}><Fish size={20} /><span className="text-xs font-bold">Buyer</span></button>
            </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && <input type="text" placeholder="Full Name" className="w-full p-3 bg-gray-50 dark:bg-slate-900 border rounded-xl dark:text-white" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />}
            <input type="email" placeholder="Email" className="w-full p-3 bg-gray-50 dark:bg-slate-900 border rounded-xl dark:text-white" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} required />
            <input type="password" placeholder="Password" className="w-full p-3 bg-gray-50 dark:bg-slate-900 border rounded-xl dark:text-white" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} required />

            {!isLogin && (
                <>
                    <input type="tel" placeholder="Phone" className="w-full p-3 bg-gray-50 dark:bg-slate-900 border rounded-xl dark:text-white" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} required />

                    {selectedRole === 'seller' && (
                        <div className="space-y-3 animate-in fade-in slide-in-from-top-2">
                            <input type="text" placeholder="CNIC Number" className="w-full p-3 bg-gray-50 dark:bg-slate-900 border rounded-xl dark:text-white" value={formData.cnic} onChange={e => setFormData({...formData, cnic: e.target.value})} required />

                            <div className="grid grid-cols-2 gap-2">
                                <label className="p-4 border-2 border-dashed rounded-xl flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50 dark:hover:bg-slate-700">
                                    <CreditCard className={formData.idCardImage ? "text-green-500" : "text-gray-400"} />
                                    <span className="text-[10px] font-bold mt-1 text-gray-500">{formData.idCardImage ? "ID Added" : "Upload ID"}</span>
                                    <input type="file" className="hidden" accept="image/*" onChange={e => handleFileChange(e, 'idCardImage')} />
                                </label>
                                <label className="p-4 border-2 border-dashed rounded-xl flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50 dark:hover:bg-slate-700">
                                    <Camera className={formData.selfieImage ? "text-green-500" : "text-gray-400"} />
                                    <span className="text-[10px] font-bold mt-1 text-gray-500">{formData.selfieImage ? "Selfie Added" : "Take Selfie"}</span>
                                    <input type="file" className="hidden" accept="image/*" capture="user" onChange={e => handleFileChange(e, 'selfieImage')} />
                                </label>
                            </div>
                        </div>
                    )}
                </>
            )}

            <button disabled={loading} className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl shadow-lg mt-6 hover:bg-blue-700 transition-colors">
                {loading ? 'Processing...' : (isLogin ? 'Log In' : 'Create Account')}
            </button>
        </form>
      </div>
    </div>
  );
};

export default Auth;