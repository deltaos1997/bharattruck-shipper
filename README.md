# 🚛 BharatTruck Shipper App

The shipper-facing mobile app for BharatTruck — a two-sided freight booking marketplace that connects shippers with truck drivers across India.

---

## What This App Does

This is the app used by **shippers** — businesses and individuals who need to transport goods. With this app, a shipper can:

- Register and log in to their account
- Post new truck booking requests with pickup and drop locations
- Select cargo type, weight, and truck type needed
- View all their bookings and track status in real time
- See which driver has accepted their booking
- Get notified when their cargo is picked up and delivered

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React Native with Expo |
| Navigation | Expo Router (file-based routing) |
| HTTP Client | Axios |
| Local Storage | AsyncStorage |
| Build System | EAS Build (Expo Application Services) |
| Backend | BharatTruck Backend API on Railway |

---

## Related Repositories

| Repo | Description |
|---|---|
| [bharattruck-backend](https://github.com/deltaos1997/bharattruck-backend) | Node.js + Fastify backend API |
| [bharattruck-shipper](https://github.com/deltaos1997/bharattruck-shipper) | This repo — shipper mobile app |
| bharattruck-driver | Driver mobile app (coming soon) |

---

## Project Structure

```
bharattruck-shipper/
├── app/
│   ├── _layout.tsx          # Root layout — handles auth routing
│   ├── login.tsx            # Login screen
│   ├── register.tsx         # Registration screen
│   ├── new-booking.tsx      # Create new truck request screen
│   └── (tabs)/
│       ├── _layout.tsx      # Tab layout
│       └── index.tsx        # Home screen — shows all bookings
├── src/
│   ├── context/
│   │   └── AuthContext.tsx  # Login state management
│   └── services/
│       └── api.ts           # All API calls to the backend
├── assets/
│   └── images/              # App icons and splash screen
├── app.json                 # Expo app configuration
└── eas.json                 # EAS Build configuration
```

---

## Screens

| Screen | Description |
|---|---|
| Login | Enter email to log in |
| Register | Create a new shipper account |
| Home | View all your bookings with status |
| New Booking | Post a new truck request |

---

## Getting Started Locally

### Prerequisites
- Node.js v18 or higher
- Expo CLI
- EAS CLI (for building APK)

### 1. Clone the repo
```bash
git clone https://github.com/deltaos1997/bharattruck-shipper.git
cd bharattruck-shipper
```

### 2. Install dependencies
```bash
npm install
```

### 3. Update the API URL

Open `src/services/api.ts` and make sure the `BASE_URL` points to your backend:

```typescript
const BASE_URL = 'https://bharattruck-backend-production.up.railway.app/api'
```

### 4. Run in development
```bash
npx expo start
```

Scan the QR code with Expo Go on your phone.

---

## Building the APK

We use EAS Build to create a real Android APK that works on any device without Expo Go.

### 1. Log in to Expo
```bash
eas login
```

### 2. Build the APK
```bash
eas build --platform android --profile preview
```

This takes about 10-15 minutes. When done, you get a download link for the APK.

### 3. Install on Android
Open the download link on your Android phone and tap Install.

---

## Booking Status Flow

```
pending → accepted → in_progress → completed
                                 ↘ cancelled
```

| Status | Meaning |
|---|---|
| pending | Waiting for a driver to accept |
| accepted | A driver has been assigned |
| in_progress | Driver has picked up the cargo |
| completed | Cargo delivered successfully |
| cancelled | Booking was cancelled |

---

## Development Roadmap

- [x] User registration and login
- [x] JWT authentication with persistent sessions
- [x] Post new truck booking requests
- [x] View all bookings with status
- [x] EAS Build — real Android APK
- [x] Connected to Railway backend
- [ ] Real-time GPS tracking of driver
- [ ] Push notifications
- [ ] Razorpay payment integration
- [ ] Rating the driver after delivery
- [ ] Invoice download

---

## License

Private — all rights reserved.
