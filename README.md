# 📅 SlotSwapper - Smart Slot Swapping Platform

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.3-38B2AC?style=for-the-badge&logo=tailwind-css)
![Zustand](https://img.shields.io/badge/Zustand-State-orange?style=for-the-badge)


**A modern, full-stack calendar management system that allows users to swap time slots seamlessly.**

[Demo](#-demo) • [Features](#-features) • [Installation](#-installation) • [API](#-api-documentation) 

</div>

---

## 🌟 Overview

SlotSwapper is a comprehensive event management platform that revolutionizes how people manage and exchange their calendar slots. Built with modern web technologies, it provides an intuitive interface for users to create, manage, and swap their scheduled events with others.

### 🎯 Problem Statement

Coordinating schedules and swapping time slots manually is time-consuming and error-prone. SlotSwapper automates this process, making it seamless for teams, organizations, and individuals to exchange calendar commitments efficiently.

---

## ✨ Features

### 🔐 Authentication & Security
- **JWT-based Authentication** with access and refresh tokens
- **Secure Session Management** with automatic token refresh
- **Protected Routes** ensuring data privacy
- **Password Encryption** for user security

### 📆 Event Management
- **Create Events** with title, description, and time range
- **Edit & Delete** events with ease
- **Toggle Swap Status** to make events swappable or busy
- **Real-time Updates** across all views
- **Event Categorization** (Busy vs Swappable)

### 🔄 Smart Swap System
- **Marketplace View** to browse available swappable slots
- **Request Swaps** by offering your own slots
- **Accept/Reject Requests** with one click
- **Automatic Calendar Updates** after successful swaps
- **Status Tracking** for pending, accepted, and rejected requests

### 🎨 Modern UI/UX
- **Responsive Design** works on all devices
- **Dark Mode Support** (via shadcn/ui)
- **Beautiful Animations** with smooth transitions
- **Toast Notifications** using Sonner
- **Intuitive Navigation** with active states
- **Loading States** for better user feedback

---

## 🛠️ Tech Stack

### Frontend
- **Framework:** Next.js 14 (App Router)
- **Language:** JavaScript
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui
- **State Management:** Zustand
- **Data Fetching:** TanStack Query (React Query)
- **HTTP Client:** Axios
- **Notifications:** Sonner
- **Icons:** Lucide React

### Backend (Not included in this repo)
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB
- **Authentication:** JWT


---

## 🚀 Quick Start

### Prerequisites

- Node.js >= 18.17.0
- npm or yarn
- Backend API codes (see [Backend Setup](#https://github.com/shubhamthakur-2504/slotswapper-backend))

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/shubhamthakur-2504/slotswapper-frontend.git
cd slotswapper-frontend
```

2. **Install dependencies**
```bash
npm install
```

3. **Install Sonner for notifications**
```bash
npm install sonner
```

4. **Set up environment variables**
```bash
cp .env.example .env.local
```

Edit `.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

5. **Run the development server**
```bash
npm run dev
```

6. **Open your browser**
```
http://localhost:3000
```

### Building for Production

```bash
npm run build
npm start
```

---

## 📁 Project Structure

```
slotswapper-frontend/
├── app/                          # Next.js App Router
│   ├── (dashboard)/             # Dashboard layout group
│   │   ├── dashboard/           # Main dashboard page
│   │   ├── marketplace/         # Marketplace page
│   │   └── requests/            # Requests page
│   ├── login/                   # Login page
│   ├── register/                # Registration page
│   ├── layout.js                # Root layout
│   ├── page.js                  # Landing page
│   ├── providers.js             # App providers
│   └── globals.css              # Global styles
├── components/
│   ├── ui/                      # shadcn/ui components
│   ├── auth/                    # Authentication components
│   ├── dashboard/               # Dashboard components
│   ├── marketplace/             # Marketplace components
│   ├── requests/                # Request components
│   └── shared/                  # Shared components
├── lib/
│   ├── api.js                   # Axios configuration
│   ├── auth.js                  # API functions
│   └── utils.js                 # Utility functions
├── store/
│   └── authStore.js             # Zustand auth store
├── hooks/
│   ├── useAuth.js               # Authentication hook
│   └── useEvents.js             # Events & swaps hooks
└── public/                      # Static assets
```

---

## 🔌 API Documentation

### Authentication Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login user |
| POST | `/api/auth/logout` | Logout user |
| POST | `/api/auth/refresh-access-token` | Refresh access token |
| GET | `/api/auth/get-user` | Get current user |

### Event Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/event/create-event` | Create new event |
| GET | `/api/event/get-events` | Get user's events |
| PUT | `/api/event/update-event/:eventId` | Update event |
| DELETE | `/api/event/delete-event/:eventId` | Delete event |
| PUT | `/api/event/enable-swap/:eventId` | Make event swappable |
| PUT | `/api/event/disable-swap/:eventId` | Make event busy |

### Swap Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/swappable-slots` | Get all swappable slots |
| POST | `/api/swap-request` | Request a swap |
| PUT | `/api/swap-response/:swapId` | Accept/reject swap |

---

## 🎮 Usage Guide

### 1. **Registration & Login**
- Create an account with username, email, and password
- Login with your credentials
- Tokens are automatically managed

### 2. **Creating Events**
- Navigate to the Dashboard
- Click "Create Event"
- Fill in event details (title, description, start/end time)
- Choose status: Busy or Swappable

### 3. **Managing Events**
- **Edit:** Click on the event menu → Edit
- **Delete:** Click on the event menu → Delete
- **Toggle Swap:** Click "Make Swappable" or "Disable Swap"

### 4. **Swapping Slots**
- Go to **Marketplace** to browse available slots
- Click **Request Swap** on desired slot
- Select one of your swappable slots to offer
- Wait for the owner to respond

### 5. **Handling Requests**
- Check **Requests** page for incoming requests
- Review the offered slot details
- **Accept** to swap or **Reject** to decline
- Check **Outgoing** tab to track your requests

---

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file:

```env
# Backend API URL
NEXT_PUBLIC_API_URL=http://localhost:5000

# Optional: Enable debug mode
NEXT_PUBLIC_DEBUG=false
```

---

## 🧪 Testing

### Manual Testing Checklist

- [ ] User registration works
- [ ] Login with valid credentials
- [ ] Create new event
- [ ] Edit existing event
- [ ] Delete event
- [ ] Toggle swap status
- [ ] Browse marketplace
- [ ] Send swap request
- [ ] Accept/reject incoming request
- [ ] Check outgoing request status
- [ ] Logout functionality

### Run Linting

```bash
npm run lint
```

---

## 🚧 Roadmap

- [ ] **Calendar Grid View** - Visual calendar interface
- [ ] **Email Notifications** - Alert users about swap requests
- [ ] **Recurring Events** - Support for repeating events
- [ ] **Group Swaps** - Multiple users swapping simultaneously
- [ ] **Event Categories** - Tag events by type
- [ ] **Search & Filters** - Advanced filtering in marketplace
- [ ] **Mobile App** - React Native implementation
- [ ] **Export Calendar** - Download as .ics file
- [ ] **Integration** - Google Calendar, Outlook sync
- [ ] **Analytics Dashboard** - Usage statistics



---


## 👨‍💻 Author

**Shubham Thakur**

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React Framework
- [shadcn/ui](https://ui.shadcn.com/) - Beautiful UI components
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Sonner](https://sonner.emilkowal.ski/) - Toast notifications
- [Lucide](https://lucide.dev/) - Beautiful icons
- [TanStack Query](https://tanstack.com/query) - Data fetching library

---

## 📞 Support

If you like this project, please give it a ⭐️ on GitHub!


---

<div align="center">

**Made with ❤️ using Next.js and Tailwind CSS**

[⬆ Back to Top](#-SlotSwapper---smart-event-swapping-platform)

</div>