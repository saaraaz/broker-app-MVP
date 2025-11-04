# Broker App MVP – White-Label Real Estate Platform

A production-ready, multi-tenant real estate platform built with React Native (Expo), FastAPI, and Supabase. Designed for agencies to launch branded mobile apps with robust property, lead, and user management.

---

## 🚀 Features

- **Multi-Tenancy:** Isolated data and theming per agency
- **Dynamic Theming:** Database-driven, industry-standard token system
- **Property Management:** CRUD, images, documents, floor plans
- **Lead Management:** AI-powered scoring, assignment, chat
- **Authentication:** Supabase Auth (email, social, JWT)
- **Integrations:** WhatsApp Business API, CRM sync (Bitrix24, Zoho, HubSpot)
- **Real-Time Chat:** Instant messaging with agents
- **Analytics:** Dashboard, KPIs, agent performance
- **Mobile-First:** Expo React Native app for iOS/Android

---

## 🏗️ Tech Stack

- **Frontend:** React Native (Expo), TypeScript, NativeWind (Tailwind)
- **State Management:** Zustand
- **Backend:** FastAPI (Python)
- **Database:** Supabase (PostgreSQL, Auth, Storage)

---

## 📦 Quick Start

### Prerequisites

- Node.js 18+
- Python 3.11+
- macOS (for iOS dev) or Windows/Linux (for backend)
- Supabase account

### 1. Clone & Install

```bash
git clone https://github.com/saaraaz/broker-app-MVP.git
cd broker-app-MVP
npm install
```

### 2. Start Mobile App

```bash
npx expo start
# Use Expo Go app (iOS/Android) or iOS Simulator (press 'i')
```

### 3. Backend Setup (optional)

See backend guide for FastAPI setup and Supabase integration.

---

## 🧩 Architecture

```
Mobile App (Expo)  <––>  FastAPI Backend  <––>  Supabase (DB, Auth, Storage)
```

- **Dynamic theming:** All UI tokens loaded from DB
- **RLS:** Row Level Security for tenant isolation
- **No native code:** Pure Expo Go workflow

---

## 📞 Support

- https://www.brokerapp.sbs/

---

**Build your own branded real estate app in hours, not months!**
