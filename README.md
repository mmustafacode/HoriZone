# HoriZone

<div align="center">
  <br />
    <a href="https://nextjs.org">
      <img src="https://assets.vercel.com/image/upload/v1662130559/nextjs/Icon_dark_background.png" alt="Next.js" width="100" height="100">
    </a>
  <br />

  <h3 align="center">HoriZone - Premium Rental & Experience Platform</h3>

  <p align="center">
    A modern, full-stack booking application built with Next.js 16, React 19, and Tailwind CSS 4.
    <br />
    <br />
    <a href="https://nextjs.org/docs"><strong>Explore the docs »</strong></a>
    ·
    <a href="https://github.com/vercel/next.js/issues">Report Bug</a>
    ·
    <a href="https://github.com/vercel/next.js/issues">Request Feature</a>
  </p>
</div>

## ✨ Introduction

**HoriZone** is a cutting-edge web application designed to bridge the gap between travelers and unique stays/experiences. Built with the latest web technologies, it offers a seamless, premium user experience for both guests and hosts.

This project showcases a production-ready architecture using the App Router, Server Actions, and a highly responsive UI system.

## 🚀 Key Features

- **🎭 Dual Interface System**: Distinct, optimized experiences for both **Guests** (exploration, booking) and **Hosts** (dashboard, property management).
- **🗺️ Interactive Map Exploration**: dynamic map-based search powered by Leaflet, allowing users to discover properties visually.
- **❤️ Smart Wishlist**: Integrated context-based wishlist system for saving favorite properties.
- **🔐 Secure Authentication**: Robust login and signup flows with safeguarded routes.
- **🎨 Premium UI/UX**:
  - **Glassmorphism Design**: Modern, translucent aesthetic.
  - **Micro-interactions**: Smooth animations using Framer Motion.
  - **Dark Mode Support**: Fully responsive color themes.
- **📆 Custom Calendar**: Bespoke `SimpleCalendar` component for intuitive date selection.
- **⚡ High Performance**: Leveraging Next.js 16 Server Components for lightning-fast loads.

## 🛠️ Tech Stack

<div align="center">

| Core                                                                                                       | Styling                                                                                                                  | Backend                                                                                                     | State & Utils                                                                       |
| :--------------------------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------- |
| ![Next.js](https://img.shields.io/badge/Next.js_16-black?style=for-the-badge&logo=next.js&logoColor=white) | ![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS_4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white) | ![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)    | ![Redux](https://img.shields.io/badge/Zustand%2FContext-orange?style=for-the-badge) |
| ![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)     | ![Framer Motion](https://img.shields.io/badge/Framer_Motion-black?style=for-the-badge&logo=framer&logoColor=white)       | ![Mongoose](https://img.shields.io/badge/Mongoose-880000?style=for-the-badge&logo=mongoose&logoColor=white) | ![Lucide](https://img.shields.io/badge/Lucide_Icons-blue?style=for-the-badge)       |

</div>

## 📂 Project Structure

A glimpse into the `src` directory:

```bash
src/
├── app/
│   ├── (guest)/      # Routes for public/guest view (Search, Listings)
│   ├── (host)/       # Routes for host dashboard and management
│   ├── api/          # Backend API routes
│   └── layout.tsx    # Root layout configuration
├── components/
│   ├── features/     # Complex business components (Map, SearchForm)
│   ├── shared/       # Shared layout components (Navbar, Footer)
│   └── ui/           # Reusable design tokens (Buttons, Inputs, Calendar)
├── lib/
│   ├── db.ts         # Database connection logic
│   └── utils.ts      # Helper functions
└── models/           # Mongoose schemas (Property, User, Booking)
```

## 🏁 Getting Started

Follow these steps to set up the project locally.

### Prerequisites

- **Node.js** (v18 or higher)
- **MongoDB** (Local or Atlas URI)

### Installation

1.  **Clone the repository**

    ```bash
    git clone https://github.com/mmustafacode/HoriZone.git
    cd horizone
    ```

2.  **Install dependencies**

    ```bash
    npm install
    ```

3.  **Set up environment variables**
    Create a `.env.local` file in the root directory:

    ```env
    MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/horizone
    NEXT_PUBLIC_API_URL=http://localhost:3000
    ```

4.  **Run the development server**

    ```bash
    npm run dev
    ```

5.  **Open your browser**
    Navigate to [http://localhost:3000](http://localhost:3000) to execute the application.

## 🤝 Contributing

Contributions are what make the open-source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1.  Fork the Project
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the Branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---

<div align="center">
  <p>Built with ❤️ by Mustafa Code</p>
</div>
