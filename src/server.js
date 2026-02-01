const fastify = require('fastify')({ logger: true });
const socketio = require('fastify-socket.io');
const cors = require('@fastify/cors');
const { v4: uuidv4 } = require('uuid');

// 1. Config
fastify.register(cors, { origin: '*' });
fastify.register(socketio, { cors: { origin: "*" } });

// --- 💾 MOCK DATABASE ---
const users = [
  // 🔑 ADMIN
  { id: 1, full_name: 'System Admin', email: 'admin@pakdarya.com', password: 'admin', role: 'admin', status: 'active' },
  // 🎣 SELLER
  { id: 2, full_name: 'Ali Fisherman', email: 'ali@sea.com', password: '123', role: 'seller', status: 'active', cnic: '42101-123', boatName: 'Al-Madina' },
  // 🛒 BUYER
  { id: 3, full_name: 'Saad Buyer', email: 'saad@market.com', password: '123', role: 'buyer', status: 'active', phone: '0300-1234567' }
];

const catches = [];
const marketHistory = [
  { date: 'Mon', price: 1200 }, { date: 'Tue', price: 1250 },
  { date: 'Wed', price: 1180 }, { date: 'Thu', price: 1300 },
  { date: 'Fri', price: 1320 }, { date: 'Sat', price: 1290 },
];

// --- 🔐 AUTH ROUTES ---

fastify.post('/login', async (req, reply) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);

  if (!user) return reply.code(401).send({ error: 'Invalid email or password' });

  // 1. Check if Blocked
  if (user.status === 'blocked') {
    const now = new Date();
    const blockEnd = new Date(user.blockedUntil);

    // If timer is NOT over yet
    if (now < blockEnd) {
      return reply.code(403).send({
        error: 'Account Blocked',
        reason: user.blockReason,
        blockedUntil: user.blockedUntil // Sending the end time to the frontend
      });
    } else {
      // Timer is over, auto-unblock
      user.status = 'active';
      user.blockedUntil = null;
      user.blockReason = null;
    }
  }

  // 2. Check Pending/Rejected
  if (user.status === 'pending') return reply.code(403).send({ error: 'Account pending Admin approval.' });
  if (user.status === 'rejected') return reply.code(403).send({ error: 'Account Rejected: ' + user.rejectReason });

  const token = 'mock-token-' + uuidv4();
  return { token, user: { id: user.id, name: user.full_name, role: user.role } };
});

fastify.post('/register', async (req, reply) => {
  const { full_name, email, password, role, cnic, boatName, phone, idCardImage, selfieImage } = req.body;

  if (users.find(u => u.email === email)) return reply.code(400).send({ error: 'Email already exists' });

  const initialStatus = (role === 'buyer') ? 'active' : 'pending';

  const newUser = {
    id: users.length + 1,
    full_name, email, password, role,
    status: initialStatus,
    cnic: role === 'seller' ? cnic : null,
    boatName: role === 'seller' ? boatName : null,
    phone: role === 'buyer' ? phone : null,
    idCardImage: role === 'seller' ? (idCardImage || 'https://via.placeholder.com/300') : null,
    selfieImage: role === 'seller' ? (selfieImage || 'https://via.placeholder.com/150') : null
  };

  users.push(newUser);
  return newUser;
});

// --- 👮 ADMIN ROUTES ---

// Get Pending Requests
fastify.get('/admin/pending', async () => users.filter(u => u.status === 'pending'));

// Get All Active/Blocked Users (Excluding Admin)
fastify.get('/admin/users', async () => users.filter(u => u.role !== 'admin' && u.status !== 'pending' && u.status !== 'rejected'));

// Approve
fastify.post('/admin/approve', async (req, reply) => {
  const user = users.find(u => u.id === req.body.userId);
  if (user) { user.status = 'active'; return { success: true }; }
  reply.code(404).send({ error: 'User not found' });
});

// Reject
fastify.post('/admin/reject', async (req, reply) => {
  const user = users.find(u => u.id === req.body.userId);
  if (user) { user.status = 'rejected'; user.rejectReason = req.body.reason; return { success: true }; }
  reply.code(404).send({ error: 'User not found' });
});

// 🚫 NEW: Block User
fastify.post('/admin/block', async (req, reply) => {
  const { userId, reason, durationMinutes } = req.body;
  const user = users.find(u => u.id === userId);

  if (user) {
    user.status = 'blocked';
    user.blockReason = reason;
    // Calculate unblock time
    const blockTime = new Date();
    blockTime.setMinutes(blockTime.getMinutes() + parseInt(durationMinutes));
    user.blockedUntil = blockTime;

    return { success: true };
  }
  reply.code(404).send({ error: 'User not found' });
});

// Unblock Manually
fastify.post('/admin/unblock', async (req, reply) => {
  const user = users.find(u => u.id === req.body.userId);
  if (user) { user.status = 'active'; user.blockedUntil = null; return { success: true }; }
  reply.code(404).send({ error: 'User not found' });
});

// --- APP ROUTES ---
fastify.get('/catches', async () => catches);
fastify.post('/catches', async (req) => {
  const newCatch = { id: uuidv4(), ...req.body, timestamp: new Date() };
  catches.unshift(newCatch);
  return newCatch;
});
fastify.get('/rates', async () => [...marketHistory, { date: 'Today', price: 1350 }]);

// ... existing code ...

// 🌊 NEW: Real-time Tide Simulation (Karachi Cycle)
fastify.get('/tide', async (req, reply) => {
  const now = new Date();
  const hour = now.getHours();

  // Logic: High tides roughly at 2:00 AM/PM, Low tides at 8:00 AM/PM
  let status = "Stable";
  let height = 0;
  let nextEvent = "";
  let advisory = "Safe to sail";

  if (hour >= 2 && hour < 8) {
     status = "Falling (Ebb) 📉";
     nextEvent = "Low Tide @ 08:00";
     height = 2.8 - ((hour - 2) * 0.35); // Simulating level dropping
     advisory = "Currents moving OUT. Caution near channels.";
  } else if (hour >= 8 && hour < 14) {
     status = "Rising (Flood) 📈";
     nextEvent = "High Tide @ 14:00";
     height = 0.7 + ((hour - 8) * 0.35); // Simulating level rising
     advisory = "Water level rising. Good for docking.";
  } else if (hour >= 14 && hour < 20) {
     status = "Falling (Ebb) 📉";
     nextEvent = "Low Tide @ 20:00";
     height = 2.8 - ((hour - 14) * 0.35);
     advisory = "Strong outgoing currents.";
  } else {
     // 8 PM to 2 AM
     status = "Rising (Flood) 📈";
     nextEvent = "High Tide @ 02:00";
     let offset = hour >= 20 ? hour - 20 : hour + 4;
     height = 0.7 + (offset * 0.35);
     advisory = "Night tide rising.";
  }

  return {
      status,
      height: height.toFixed(1) + "m",
      nextEvent,
      waterTemp: "28°C",
      advisory
  };
});

// Start
const start = async () => {
  try { await fastify.listen({ port: 5000, host: '0.0.0.0' }); console.log('Server running on port 5000'); }
  catch (err) { process.exit(1); }
};
start();