const User = require('../models/User'); // Assuming you have a User model
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.login = async (req, res) => {
  const { email, password } = req.body;

  try {
    // 1. Find user by Email
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    // 2. Check Password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    // 3. SECURITY CHECK: Prevent Admin login via generic forms if you want strict separation
    // (Optional: Only allow admins if they hit a specific admin endpoint,
    // but usually just returning the role is enough)

    // 4. Generate Token
    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });

    // 5. CRITICAL: Return the user's REAL role from the DB
    res.status(200).json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role, // <--- TRUST THIS, NOT THE FRONTEND
        boatName: user.boatName
      }
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};