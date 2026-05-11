// =========================================
// TADOBAROAR – NODE.JS BACKEND SERVER
// server.js – Run with: node server.js
// =========================================
// Install dependencies first:
//   npm install express cors bcryptjs jsonwebtoken nodemailer
// =========================================

const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'tadoba_roar_secret_key_2025';

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

// =============================================
// IN-MEMORY DATABASE (Replace with MySQL/MongoDB in production)
// =============================================
const database = {
  users: [
    {
      id: 'u001',
      name: 'Admin User',
      email: 'admin@tadobaroar.in',
      password: '$2a$10$7JpZ0g4vQN9LbRqL4lQtVe9/W9eSHFkhXrFk97AzyHKYDnCHeL40a', // admin123
      mobile: '9876543210',
      role: 'admin',
      createdAt: '2025-01-01'
    },
    {
      id: 'u002',
      name: 'Harshal Pimpalshende',
      email: 'harshal@example.com',
      password: '$2a$10$b9rTvFkvhdb0LWdHfoo.BOsoBYerjm/1OUuWqIDN28e0oK0AGoI3K', // test123
      mobile: '9876543211',
      role: 'user',
      createdAt: '2025-01-15'
    }
  ],
  bookings: [],
  zones: [
    { id: 'moharli',  name: 'Moharli Gate',  capacity: 20, morningSeats: 10, eveningSeats: 10, priceJeep: 2500, priceCanter: 1200 },
    { id: 'tadoba',   name: 'Tadoba Gate',   capacity: 16, morningSeats: 8,  eveningSeats: 8,  priceJeep: 2500, priceCanter: 1200 },
    { id: 'navegaon', name: 'Navegaon Gate', capacity: 16, morningSeats: 8,  eveningSeats: 8,  priceJeep: 2000, priceCanter: 1000 },
    { id: 'kolsa',    name: 'Kolsa Gate',    capacity: 12, morningSeats: 6,  eveningSeats: 6,  priceJeep: 1800, priceCanter: 900  },
    { id: 'peth',     name: 'Peth Gate',     capacity: 14, morningSeats: 7,  eveningSeats: 7,  priceJeep: 2200, priceCanter: 1100 },
    { id: 'pangdi',   name: 'Pangdi Gate',   capacity: 14, morningSeats: 7,  eveningSeats: 7,  priceJeep: 1800, priceCanter: 900  }
  ]
};

// Seed sample bookings
database.bookings = [
  { id: 'TBR-2025-0001', userId: 'u002', visitorName: 'Rohit Sharma', email: 'rohit@example.com', mobile: '9876543210', zone: 'moharli', zoneName: 'Moharli Gate', date: '2025-10-15', slot: 'morning', slotTime: '06:00 AM – 10:00 AM', visitors: 2, vehicle: 'jeep', visitorType: 'indian', amount: 3700, idType: 'aadhar', idNumber: '1234-5678-9012', status: 'confirmed', bookingDate: '2025-10-01', paymentId: 'PAY-001' },
  { id: 'TBR-2025-0002', userId: 'u003', visitorName: 'Priya Desai',  email: 'priya@example.com',  mobile: '9876543211', zone: 'tadoba', zoneName: 'Tadoba Gate', date: '2025-10-16', slot: 'evening', slotTime: '03:00 PM – 07:00 PM', visitors: 4, vehicle: 'jeep', visitorType: 'indian', amount: 5200, idType: 'passport', idNumber: 'A1234567', status: 'confirmed', bookingDate: '2025-10-02', paymentId: 'PAY-002' }
];

// =============================================
// MIDDLEWARE – Auth Guard
// =============================================
const authGuard = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ success: false, message: 'Authentication required' });
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ success: false, message: 'Invalid or expired token' });
  }
};

const adminGuard = (req, res, next) => {
  authGuard(req, res, () => {
    if (req.user.role !== 'admin') return res.status(403).json({ success: false, message: 'Admin access required' });
    next();
  });
};

// =============================================
// HELPER: Generate Booking ID
// =============================================
function generateBookingId() {
  const year = new Date().getFullYear();
  const seq = String(database.bookings.length + 1).padStart(4, '0');
  return `TBR-${year}-${seq}`;
}

// =============================================
// HELPER: Calculate Price
// =============================================
function calculatePrice(zoneId, vehicle, visitors, visitorType) {
  const zone = database.zones.find(z => z.id === zoneId);
  if (!zone) return 0;
  const vehiclePrice = vehicle === 'jeep' ? zone.priceJeep : zone.priceCanter * visitors;
  const entryFee = (visitorType === 'indian' ? 200 : 800) * visitors;
  const guideFee = 400;
  return vehiclePrice + entryFee + guideFee;
}

// =============================================
// ROUTES
// =============================================

// --- HEALTH CHECK ---
app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'TadobaRoar API is running 🐯', version: '1.0.0' });
});

// --- SERVE FRONTEND ---
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// =============================================
// AUTH ROUTES
// =============================================

// POST /api/auth/register
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, mobile, password } = req.body;

    if (!name || !email || !mobile || !password)
      return res.status(400).json({ success: false, message: 'All fields are required' });

    if (database.users.find(u => u.email === email))
      return res.status(409).json({ success: false, message: 'Email already registered' });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = {
      id: `u${String(database.users.length + 1).padStart(3, '0')}`,
      name, email, mobile,
      password: hashedPassword,
      role: 'user',
      createdAt: new Date().toISOString().slice(0, 10)
    };
    database.users.push(newUser);

    const token = jwt.sign({ id: newUser.id, email: newUser.email, role: newUser.role }, JWT_SECRET, { expiresIn: '7d' });
    res.status(201).json({
      success: true,
      message: 'Account created successfully',
      token,
      user: { id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error', error: err.message });
  }
});

// POST /api/auth/login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = database.users.find(u => u.email === email);

    if (!user) return res.status(401).json({ success: false, message: 'Invalid credentials' });

    // For demo: plain text comparison fallback
    const isMatch = user.password === password || await bcrypt.compare(password, user.password).catch(() => false);
    if (!isMatch) return res.status(401).json({ success: false, message: 'Invalid credentials' });

    const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
    res.json({
      success: true,
      message: 'Login successful',
      token,
      user: { id: user.id, name: user.name, email: user.email, role: user.role }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error', error: err.message });
  }
});

// =============================================
// ZONES ROUTES
// =============================================

// GET /api/zones – Get all zones with availability
app.get('/api/zones', (req, res) => {
  const zonesWithAvailability = database.zones.map(zone => {
    const todayBookings = database.bookings.filter(b =>
      b.zone === zone.id && b.date === new Date().toISOString().slice(0, 10) && b.status !== 'cancelled'
    );
    const bookedMorning = todayBookings.filter(b => b.slot === 'morning').length;
    const bookedEvening = todayBookings.filter(b => b.slot === 'evening').length;
    return {
      ...zone,
      availability: {
        morning: zone.morningSeats - bookedMorning,
        evening: zone.eveningSeats - bookedEvening
      }
    };
  });
  res.json({ success: true, data: zonesWithAvailability });
});

// GET /api/zones/:id/slots?date=YYYY-MM-DD
app.get('/api/zones/:id/slots', (req, res) => {
  const { id } = req.params;
  const { date } = req.query;

  const zone = database.zones.find(z => z.id === id);
  if (!zone) return res.status(404).json({ success: false, message: 'Zone not found' });
  if (!date) return res.status(400).json({ success: false, message: 'Date is required' });

  const dateBookings = database.bookings.filter(b => b.zone === id && b.date === date && b.status !== 'cancelled');
  const morningBooked = dateBookings.filter(b => b.slot === 'morning').length;
  const eveningBooked = dateBookings.filter(b => b.slot === 'evening').length;

  const slots = [
    {
      id: 'morning',
      label: '06:00 AM – 10:00 AM',
      total: zone.morningSeats,
      available: Math.max(0, zone.morningSeats - morningBooked),
      status: morningBooked >= zone.morningSeats ? 'full' : morningBooked >= zone.morningSeats - 2 ? 'limited' : 'available'
    },
    {
      id: 'evening',
      label: '03:00 PM – 07:00 PM',
      total: zone.eveningSeats,
      available: Math.max(0, zone.eveningSeats - eveningBooked),
      status: eveningBooked >= zone.eveningSeats ? 'full' : eveningBooked >= zone.eveningSeats - 2 ? 'limited' : 'available'
    }
  ];
  res.json({ success: true, data: slots });
});

// =============================================
// BOOKING ROUTES
// =============================================

// POST /api/bookings/preview – Get price preview
app.post('/api/bookings/preview', (req, res) => {
  const { zoneId, vehicle, visitors, visitorType } = req.body;
  const zone = database.zones.find(z => z.id === zoneId);
  if (!zone) return res.status(404).json({ success: false, message: 'Zone not found' });

  const vehiclePrice = vehicle === 'jeep' ? zone.priceJeep : zone.priceCanter * visitors;
  const entryFee = (visitorType === 'indian' ? 200 : 800) * visitors;
  const guideFee = 400;
  const total = vehiclePrice + entryFee + guideFee;

  res.json({
    success: true,
    data: {
      breakdown: {
        vehicleCharge: vehiclePrice,
        entryFee,
        guideFee,
        total
      },
      zone: { id: zone.id, name: zone.name }
    }
  });
});

// POST /api/bookings – Create a new booking
app.post('/api/bookings', authGuard, (req, res) => {
  try {
    const { zoneId, date, slot, visitors, vehicle, visitorType, visitorName, email, mobile, idType, idNumber, address } = req.body;

    // Validation
    if (!zoneId || !date || !slot || !visitors || !vehicle || !visitorName || !email || !mobile)
      return res.status(400).json({ success: false, message: 'Missing required booking fields' });

    const zone = database.zones.find(z => z.id === zoneId);
    if (!zone) return res.status(404).json({ success: false, message: 'Zone not found' });

    // Check availability
    const existingBookings = database.bookings.filter(b => b.zone === zoneId && b.date === date && b.slot === slot && b.status !== 'cancelled');
    const maxSeats = slot === 'morning' ? zone.morningSeats : zone.eveningSeats;
    if (existingBookings.length >= maxSeats)
      return res.status(409).json({ success: false, message: 'No seats available for this slot' });

    // Simulate payment
    const amount = calculatePrice(zoneId, vehicle, visitors, visitorType);
    const paymentId = `PAY-${Date.now()}`;

    const newBooking = {
      id: generateBookingId(),
      userId: req.user.id,
      visitorName, email, mobile,
      zone: zoneId,
      zoneName: zone.name,
      date, slot,
      slotTime: slot === 'morning' ? '06:00 AM – 10:00 AM' : '03:00 PM – 07:00 PM',
      visitors, vehicle, visitorType,
      amount, idType, idNumber: idNumber || '',
      address: address || '',
      status: 'confirmed',
      bookingDate: new Date().toISOString().slice(0, 10),
      paymentId
    };

    database.bookings.push(newBooking);
    res.status(201).json({ success: true, message: 'Booking confirmed!', data: newBooking });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error', error: err.message });
  }
});

// GET /api/bookings/my – Get current user's bookings
app.get('/api/bookings/my', authGuard, (req, res) => {
  const myBookings = database.bookings
    .filter(b => b.userId === req.user.id)
    .sort((a, b) => b.bookingDate.localeCompare(a.bookingDate));
  res.json({ success: true, data: myBookings });
});

// GET /api/bookings/:id – Get a specific booking
app.get('/api/bookings/:id', authGuard, (req, res) => {
  const booking = database.bookings.find(b => b.id === req.params.id);
  if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });
  if (booking.userId !== req.user.id && req.user.role !== 'admin')
    return res.status(403).json({ success: false, message: 'Access denied' });
  res.json({ success: true, data: booking });
});

// PUT /api/bookings/:id/cancel – Cancel a booking
app.put('/api/bookings/:id/cancel', authGuard, (req, res) => {
  const booking = database.bookings.find(b => b.id === req.params.id);
  if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });
  if (booking.userId !== req.user.id && req.user.role !== 'admin')
    return res.status(403).json({ success: false, message: 'Access denied' });
  if (booking.status === 'cancelled')
    return res.status(400).json({ success: false, message: 'Booking already cancelled' });

  booking.status = 'cancelled';
  res.json({ success: true, message: 'Booking cancelled. Refund will be processed in 5-7 business days.', data: booking });
});

// =============================================
// ADMIN ROUTES
// =============================================

// GET /api/admin/dashboard – Dashboard stats
app.get('/api/admin/dashboard', adminGuard, (req, res) => {
  const total = database.bookings.length;
  const confirmed = database.bookings.filter(b => b.status === 'confirmed').length;
  const cancelled = database.bookings.filter(b => b.status === 'cancelled').length;
  const revenue = database.bookings.filter(b => b.status === 'confirmed').reduce((s, b) => s + b.amount, 0);
  const today = new Date().toISOString().slice(0, 10);
  const todayBookings = database.bookings.filter(b => b.bookingDate === today).length;

  // Zone-wise stats
  const zoneStats = database.zones.map(z => ({
    zone: z.name,
    bookings: database.bookings.filter(b => b.zone === z.id && b.status !== 'cancelled').length,
    revenue: database.bookings.filter(b => b.zone === z.id && b.status === 'confirmed').reduce((s, b) => s + b.amount, 0)
  }));

  res.json({
    success: true,
    data: {
      overview: { total, confirmed, cancelled, revenue, todayBookings, totalUsers: database.users.length },
      zoneStats,
      recentBookings: database.bookings.slice(-10).reverse()
    }
  });
});

// GET /api/admin/bookings – All bookings (admin)
app.get('/api/admin/bookings', adminGuard, (req, res) => {
  const { status, zone, date, page = 1, limit = 20 } = req.query;
  let results = [...database.bookings];
  if (status) results = results.filter(b => b.status === status);
  if (zone) results = results.filter(b => b.zone === zone);
  if (date) results = results.filter(b => b.date === date);
  results.sort((a, b) => b.bookingDate.localeCompare(a.bookingDate));
  const start = (page - 1) * limit;
  res.json({
    success: true,
    data: results.slice(start, start + parseInt(limit)),
    pagination: { total: results.length, page: parseInt(page), limit: parseInt(limit), pages: Math.ceil(results.length / limit) }
  });
});

// GET /api/admin/users – All users (admin)
app.get('/api/admin/users', adminGuard, (req, res) => {
  const safeUsers = database.users.map(({ password, ...rest }) => rest);
  res.json({ success: true, data: safeUsers });
});

// PUT /api/admin/bookings/:id/status – Update booking status
app.put('/api/admin/bookings/:id/status', adminGuard, (req, res) => {
  const booking = database.bookings.find(b => b.id === req.params.id);
  if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });
  booking.status = req.body.status;
  res.json({ success: true, message: 'Status updated', data: booking });
});

// =============================================
// 404 HANDLER
// =============================================
app.use('*', (req, res) => {
  if (req.originalUrl.startsWith('/api')) {
    res.status(404).json({ success: false, message: 'API endpoint not found' });
  } else {
    res.sendFile(path.join(__dirname, '../frontend/index.html'));
  }
});

// =============================================
// START SERVER
// =============================================
app.listen(PORT, () => {
  console.log(`
  ╔══════════════════════════════════════╗
  ║   🐯 TadobaRoar API Server           ║
  ║   Running on http://localhost:${PORT}   ║
  ║   Admin: admin@tadobaroar.in         ║
  ║   Pass:  admin123                    ║
  ╚══════════════════════════════════════╝
  `);
});

module.exports = app;
