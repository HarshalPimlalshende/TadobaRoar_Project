# 🐯 TadobaRoar — Tadoba Tiger Safari Booking Platform

> **MCA Semester II Project | Savitribai Phule Pune University (SPPU)**  
> **Institute:** Zeal Institute of Business Administration, Computer Application & Research (ZIBACAR), Pune  
> **Guide:** Prof. Bhupali Bhattu | **Co-ordinator:** Prof. Vrushali Godse  
> **Students:** Harshal Bharat Pimpalshende (MC2527184) 
> **Year:** 2025–2026

---

## 📁 Project Folder Structure

```
TadobaRoar_Project/
│
├── frontend/
│   ├── index.html        ← Main website (ALL-IN-ONE, self-contained)
│   └── admin.html        ← Admin panel (ALL-IN-ONE, self-contained)
│
├── backend/
│   ├── server.js         ← Node.js + Express REST API
│   └── package.json      ← Node.js dependencies
│
├── docs/
│   └── API_DOCS.md       ← Full API documentation
│
└── README.md             ← This file
```

> ✅ **Both `index.html` and `admin.html` are fully self-contained** — all CSS and JavaScript is embedded inline. Just open them in any browser — no server needed!

---

## 🚀 How to Run

### ▶️ Option 1 — Open Directly (Instant, No Server)
```
1. Open TadobaRoar_Project/frontend/index.html  → Main Website
2. Open TadobaRoar_Project/frontend/admin.html  → Admin Panel
```
Works in Chrome, Firefox, Edge — no installation required.

### ▶️ Option 2 — Run with Node.js Backend
```bash
cd TadobaRoar_Project/backend
npm install
npm start
# → http://localhost:3000
```

---

## ✨ Features

### 🌐 Main Website (index.html)
| Feature | Description |
|---------|-------------|
| 🏠 Hero Section | Animated jungle with fireflies, parallax layers |
| 🗺️ Safari Zones | 6 zone cards with live slot availability |
| 📅 4-Step Booking | Zone → Details → Payment → E-Ticket |
| 🎫 E-Ticket | QR code generation, downloadable ticket |
| 👤 Auth | Login / Register modal system |
| 🐯 Wildlife Gallery | 10 species with conservation status |
| ⭐ Reviews | 6 visitor testimonials |
| 📞 Contact Form | Working contact form with validation |
| 📱 Responsive | Mobile, tablet, desktop optimized |

### 🔧 Admin Panel (admin.html)
| Page | Features |
|------|---------|
| 📊 Dashboard | 6 stat cards + 5 live charts (Chart.js) |
| 📈 Analytics | Revenue, status, zone performance charts |
| 🗓️ Bookings | Filter, sort, paginate, view, cancel bookings |
| 👥 Users | User list with booking count, role filter |
| 🗺️ Zones | Toggle open/close, occupancy bars, revenue |
| 💰 Revenue | Month filter, revenue table, totals |
| 📋 Reports | 8 export cards (PDF + Excel) |
| ⚙️ Settings | Password, pricing, website config |

### 📥 Export Features
| Report | PDF | Excel |
|--------|:---:|:-----:|
| All Bookings | ✅ | ✅ |
| Users Report | ✅ | ✅ |
| Zone Performance | ✅ | ✅ |
| Revenue Report | ✅ | ✅ |
| Confirmed Only | ✅ | ✅ |
| Cancelled Only | ✅ | ✅ |
| Today's Safari | ✅ | ✅ |
| Full Workbook (5 sheets) | ✅ | ✅ |
| Single Booking E-Ticket | ✅ | — |

---

## 🔑 Demo Login Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@tadobaroar.in | admin123 |
| User | harshal@example.com | test123 |

**Admin Panel Shortcut:** Click the 🐾 logo **3 times** on the main website!

---

## 🌐 Backend API Endpoints (server.js)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | /api/health | None | Server status |
| POST | /api/auth/register | None | Create account |
| POST | /api/auth/login | None | Login |
| GET | /api/zones | None | All zones + availability |
| GET | /api/zones/:id/slots?date= | None | Slot availability |
| POST | /api/bookings/preview | None | Price estimate |
| POST | /api/bookings | User | Create booking |
| GET | /api/bookings/my | User | My bookings |
| GET | /api/bookings/:id | User | Booking details |
| PUT | /api/bookings/:id/cancel | User | Cancel booking |
| GET | /api/admin/dashboard | Admin | Dashboard stats |
| GET | /api/admin/bookings | Admin | All bookings |
| GET | /api/admin/users | Admin | All users |
| PUT | /api/admin/bookings/:id/status | Admin | Update status |

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | HTML5, CSS3, Vanilla JavaScript (ES6+) |
| Backend | Node.js, Express.js |
| Auth | JWT (jsonwebtoken), bcryptjs |
| Charts | Chart.js 4.4 |
| PDF Export | jsPDF + jsPDF-AutoTable |
| Excel Export | SheetJS (XLSX) |
| Fonts | Cormorant Garamond, Outfit, Syne (Google Fonts) |
| Database | In-memory (upgrade to MySQL/MongoDB for production) |

---

## 📜 Compliance & Regulations
- Maharashtra Forest Department reservation rules
- Wildlife Protection Act, 1972 guidelines  
- Information Technology Act, 2000 (secure data, payments)
- AICTE project format followed

---

## 👨‍💻 Development Notes

For production deployment:
1. Replace in-memory DB with **MySQL** + Sequelize ORM
2. Integrate real **Razorpay** payment gateway
3. Add **Nodemailer** for email ticket delivery
4. Deploy backend on **Render / Railway / Heroku**
5. Enable HTTPS with SSL certificate

---

*© 2025-2026 TadobaRoar | Tadoba Safari Reservation System Ltd.*  
*ZIBACAR, Narhe, Pune – 411041 | Affiliated to S.P.P.U. Pune*
