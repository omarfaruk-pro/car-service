# Car Service Booking App

A Next.js application for managing car service bookings with features to create, view, edit, and delete bookings.

## 📌 Features
>View all available car services
>Create, edit, and delete bookings
>Modern UI with Next.js App Router
>API routes for CRUD operations
>Loading states (loading.jsx) for better UX

## 🚀 Setup & Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/car-service-app.git
   cd car-service-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env.local` file in the project root and add your environment variables:
   ```env
   NEXT_PUBLIC_BASE_URL=http://localhost:3000
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

   The app will be running at: [https://car-service-ochre.vercel.app/](Live Link)

## 📌 Route Summary

- `/` → Home Page
- `/bookings` → View all bookings
- `/bookings/new` → Create a new booking
- `/bookings/[id]` → View booking details
- `/bookings/[id]/edit` → Edit a booking

---

💡 Built with **Next.js**, **API Routes**, and **Tailwind CSS**.

## file Tree

├── .gitignore
├── README.md
├── eslint.config.mjs
├── jsconfig.json
├── next.config.mjs
├── package-lock.json
├── package.json
├── postcss.config.mjs
├── public
    ├── file.svg
    ├── globe.svg
    ├── next.svg
    ├── vercel.svg
    └── window.svg
└── src
    ├── app
        ├── actions
        │   └── auth
        │   │   ├── loginUser.js
        │   │   └── registerUser.js
        ├── add-service
        │   └── page.jsx
        ├── api
        │   ├── auth
        │   │   └── [...nextauth]
        │   │   │   └── route.js
        │   ├── bookings
        │   │   ├── [id]
        │   │   │   └── route.js
        │   │   └── route.js
        │   └── services
        │   │   ├── [id]
        │   │       └── route.js
        │   │   └── route.js
        ├── checkout
        │   └── [id]
        │   │   ├── CheckoutForm.jsx
        │   │   └── page.jsx
        ├── favicon.ico
        ├── globals.css
        ├── home
        │   ├── Hero.jsx
        │   └── Services.jsx
        ├── layout.js
        ├── loading.jsx
        ├── login
        │   ├── component
        │   │   └── LoginForm.jsx
        │   └── page.jsx
        ├── my-bookings
        │   ├── [id]
        │   │   └── page.jsx
        │   └── page.jsx
        ├── page.js
        ├── register
        │   ├── RegisterForm.jsx
        │   └── page.jsx
        └── services
        │   ├── [id]
        │       └── page.jsx
        │   └── page.jsx
    ├── components
        ├── Footer.jsx
        ├── Navbar.jsx
        ├── ServiceCard.jsx
        └── SocialLogin.jsx
    ├── lib
        ├── dbConnect.js
        └── uploadImg.js
    └── providers
        └── NextAuthProvider.jsx