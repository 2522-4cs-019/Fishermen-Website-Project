import React, { useState, useEffect } from 'react';
import axios from 'axios'; // Kept as requested, though we use LocalStorage for now
import { ShieldCheck, CheckCircle, Users, Ban, Clock, Unlock, Search, Filter, LogOut } from 'lucide-react';

const AdminDashboard = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState('pending');
  const [requests, setRequests] = useState([]);
  const [allUsers, setAllUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔍 Search & Filter State
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');

  // ⏱️ State to trigger re-render every second
  const [now, setNow] = useState(new Date());

  // ------------------------------------------------------------------
  // 1️⃣ HELPER: Read/Write to Local Storage (Shared with Auth.jsx)
  // ------------------------------------------------------------------
  const getStoredUsers = () => {
    const saved = localStorage.getItem('mahiGeerUsers');
    return saved ? JSON.parse(saved) : [];
  };

  const updateStoredUsers = (updatedList) => {
    localStorage.setItem('mahiGeerUsers', JSON.stringify(updatedList));
    fetchData(); // Refresh UI immediately
  };

  const fetchData = async () => {
    // We remove the static mock data and read from Local Storage instead
    try {
      const storedUsers = getStoredUsers();

      // MAPPING: Convert Auth Data (name) to Dashboard Data (full_name)
      // to ensure your existing UI works without changes.
      const formattedUsers = storedUsers.map(u => ({
        ...u,
        full_name: u.name, // Map name -> full_name
        // Fallback images if File objects were lost in stringify
        selfieImage: u.selfieImage && typeof u.selfieImage === 'string' ? u.selfieImage : 'https://placehold.co/100',
        idCardImage: u.idCardImage && typeof u.idCardImage === 'string' ? u.idCardImage : 'https://placehold.co/150'
      }));

      if (activeTab === 'pending') {
        // FILTER: Sellers who are pending
        const pendingSellers = formattedUsers.filter(u => u.role === 'seller' && u.status === 'pending');
        setRequests(pendingSellers);
      } else {
        // FILTER: Everyone else (Active, Blocked, Rejected)
        const others = formattedUsers.filter(u => u.status !== 'pending');
        setAllUsers(others);
      }
    } catch (err) { console.error(err); }
    setLoading(false);
  };

  useEffect(() => { fetchData(); }, [activeTab]);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const getTimeLeft = (blockedUntil) => {
    const end = new Date(blockedUntil);
    const diff = end - now;
    if (diff <= 0) return "Expired";

    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    return `${hours > 0 ? hours + 'h ' : ''}${minutes}m ${seconds}s`;
  };

  // 🔍 SEARCH LOGIC (Unchanged)
  const filteredUsers = allUsers.filter(user => {
    const matchesSearch = (user.full_name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (user.email || '').toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === 'all' || user.role === roleFilter;

    return matchesSearch && matchesRole;
  });

  // ------------------------------------------------------------------
  // 2️⃣ UPDATED ACTIONS (Connected to Local Storage)
  // ------------------------------------------------------------------

  const handleApprove = async (userId) => {
    const users = getStoredUsers();
    // Update status to 'approved'
    const updated = users.map(u => u.id === userId ? { ...u, status: 'approved' } : u);
    updateStoredUsers(updated);
    alert('User Approved');
  };

  const handleReject = async (userId) => {
    const reason = prompt("Enter rejection reason:");
    if (reason) {
      const users = getStoredUsers();
      // Update status to 'rejected' and add reason
      const updated = users.map(u => u.id === userId ? { ...u, status: 'rejected', rejectionReason: reason } : u);
      updateStoredUsers(updated);
      alert('User Rejected');
    }
  };

  const handleBlock = async (userId) => {
    const reason = prompt("Why are you blocking this user?");
    if (!reason) return;
    const duration = prompt("Block duration in minutes? (e.g. 5)");
    if (!duration) return;

    const users = getStoredUsers();
    const blockUntilTime = new Date(Date.now() + parseInt(duration) * 60000).toISOString();

    // Update status to 'blocked'
    const updated = users.map(u => u.id === userId ? {
        ...u,
        status: 'blocked',
        blockedUntil: blockUntilTime,
        blockReason: reason
    } : u);

    updateStoredUsers(updated);
    alert(`User blocked for ${duration} minutes`);
  };

  const handleUnblock = async (userId) => {
    if (window.confirm("Unblock this user immediately?")) {
        const users = getStoredUsers();
        // Restore status to 'approved'
        const updated = users.map(u => u.id === userId ? { ...u, status: 'approved', blockedUntil: null } : u);
        updateStoredUsers(updated);
        alert('User Unblocked');
    }
  };

  // ------------------------------------------------------------------
  // UI RENDER (EXACTLY THE SAME AS OLD CODE)
  // ------------------------------------------------------------------
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-slate-900 p-6 transition-colors duration-300">

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
            <div className="bg-blue-900 dark:bg-blue-800 p-3 rounded-xl text-white shadow-lg">
                <ShieldCheck size={32} />
            </div>
            <div>
                <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Admin Panel</h1>
                <p className="text-gray-500 dark:text-gray-400 text-sm">System time: {now.toLocaleTimeString()}</p>
            </div>
        </div>

        {/* Logout Button */}
        {onLogout && (
             <button
             onClick={onLogout}
             className="bg-red-50 hover:bg-red-100 dark:bg-red-900/20 dark:hover:bg-red-900/30 text-red-600 dark:text-red-400 p-2.5 rounded-xl transition-colors border border-red-100 dark:border-red-900/30"
           >
             <LogOut size={20} />
           </button>
        )}
      </div>

      {/* Tabs */}
      <div className="flex bg-white dark:bg-slate-800 rounded-xl p-1 mb-6 shadow-sm border border-gray-100 dark:border-slate-700">
        <button
            onClick={() => setActiveTab('pending')}
            className={`flex-1 py-3 rounded-lg font-bold text-sm flex items-center justify-center gap-2 transition ${activeTab === 'pending' ? 'bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-200 shadow-sm' : 'text-gray-400 dark:text-gray-500 hover:bg-gray-50 dark:hover:bg-slate-700'}`}
        >
            <CheckCircle size={18} /> New Requests
        </button>
        <button
            onClick={() => setActiveTab('users')}
            className={`flex-1 py-3 rounded-lg font-bold text-sm flex items-center justify-center gap-2 transition ${activeTab === 'users' ? 'bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-200 shadow-sm' : 'text-gray-400 dark:text-gray-500 hover:bg-gray-50 dark:hover:bg-slate-700'}`}
        >
            <Users size={18} /> User Management
        </button>
      </div>

      {loading ? <p className="text-center text-gray-500 dark:text-gray-400 mt-10">Loading...</p> : (
        <div className="grid gap-4">

          {/* VIEW 1: PENDING REQUESTS */}
          {activeTab === 'pending' && (
            <>
               {requests.length === 0 ? (
                  <div className="text-center py-10 bg-white dark:bg-slate-800 rounded-2xl border border-dashed border-gray-300 dark:border-slate-700">
                    <CheckCircle className="mx-auto text-gray-300 dark:text-slate-600 mb-2" size={40} />
                    <p className="text-gray-400 dark:text-gray-500 font-medium">All caught up! No pending requests.</p>
                  </div>
               ) : (
                  requests.map(user => (
                    <div key={user.id} className="bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 transition-colors">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="font-bold text-lg text-gray-800 dark:text-white">{user.full_name}</h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400">{user.role.toUpperCase()} • {user.email}</p>
                            </div>
                            <span className="bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400 text-xs px-2 py-1 rounded font-bold border border-yellow-200 dark:border-yellow-900/50">PENDING</span>
                        </div>

                        <div className="flex gap-2 mb-4">
                            <div className="w-16 h-16 rounded bg-gray-100 dark:bg-slate-700 border dark:border-slate-600 overflow-hidden flex items-center justify-center text-xs text-gray-400">
                                {user.selfieImage ? <img src={user.selfieImage} className="w-full h-full object-cover" alt="Selfie" /> : "Selfie"}
                            </div>
                            <div className="w-24 h-16 rounded bg-gray-100 dark:bg-slate-700 border dark:border-slate-600 overflow-hidden flex items-center justify-center text-xs text-gray-400">
                                {user.idCardImage ? <img src={user.idCardImage} className="w-full h-full object-cover" alt="ID" /> : "ID Card"}
                            </div>
                        </div>

                        <div className="flex gap-2">
                            <button onClick={() => handleReject(user.id)} className="flex-1 bg-red-50 hover:bg-red-100 dark:bg-red-900/20 dark:hover:bg-red-900/40 text-red-600 dark:text-red-400 py-2 rounded-lg text-sm font-bold border border-red-100 dark:border-red-900/30 transition-colors">Reject</button>
                            <button onClick={() => handleApprove(user.id)} className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg text-sm font-bold shadow-md transition-colors">Approve</button>
                        </div>
                    </div>
                  ))
               )}
            </>
          )}

          {/* VIEW 2: ALL USERS (BLOCK/UNBLOCK) */}
          {activeTab === 'users' && (
            <>
                {/* 🔍 SEARCH & FILTER BAR */}
                <div className="flex gap-2 mb-2">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-3 text-gray-400 dark:text-gray-500" size={18} />
                        <input
                            type="text"
                            placeholder="Search name or email..."
                            className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:outline-blue-500 transition-colors placeholder:text-gray-400 dark:placeholder:text-gray-600"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="relative">
                        <Filter className="absolute left-3 top-3 text-gray-400 dark:text-gray-500" size={18} />
                        <select
                            className="pl-10 pr-8 py-3 rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-900 dark:text-white appearance-none focus:outline-blue-500 transition-colors cursor-pointer"
                            value={roleFilter}
                            onChange={(e) => setRoleFilter(e.target.value)}
                        >
                            <option value="all">All Roles</option>
                            <option value="seller">Fishermen</option>
                            <option value="buyer">Buyers</option>
                        </select>
                    </div>
                </div>

                {filteredUsers.length === 0 ? (
                    <p className="text-center text-gray-400 dark:text-gray-500 py-10">No users found.</p>
                ) : (
                    filteredUsers.map(user => {
                        const isBlocked = user.status === 'blocked';
                        const timeLeft = isBlocked ? getTimeLeft(user.blockedUntil) : null;
                        const isExpired = timeLeft === "Expired";

                        return (
                        <div key={user.id} className="bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 flex justify-between items-center transition-colors">
                            <div>
                                <h3 className="font-bold text-gray-800 dark:text-white">{user.full_name}</h3>
                                <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">{user.role.toUpperCase()} • {user.email}</p>

                                {isBlocked && !isExpired ? (
                                    <div className="inline-flex items-center gap-2 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 px-3 py-1 rounded text-xs font-bold animate-pulse">
                                        <Clock size={14} />
                                        <span>Blocked: {timeLeft}</span>
                                    </div>
                                ) : (
                                    <span className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-2 py-1 rounded text-xs font-bold">Active</span>
                                )}
                            </div>

                            <div>
                                {isBlocked && !isExpired ? (
                                    <button onClick={() => handleUnblock(user.id)} className="bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-gray-300 p-3 rounded-full hover:bg-gray-200 dark:hover:bg-slate-600 transition-colors" title="Unblock Early">
                                        <Unlock size={20} />
                                    </button>
                                ) : (
                                    <button onClick={() => handleBlock(user.id)} className="bg-red-50 dark:bg-red-900/20 text-red-500 dark:text-red-400 p-3 rounded-full hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors" title="Block User">
                                        <Ban size={20} />
                                    </button>
                                )}
                            </div>
                        </div>
                        );
                    })
                )}
            </>
          )}

        </div>
      )}
    </div>
  );
};

export default AdminDashboard;