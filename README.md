# Skyline Properties - Premium Real Estate Application

Skyline Properties is a high-end, production-ready luxury real estate platform designed for qualified lead generation. Built with a focus on cinematic visuals, architectural storytelling, and an upscale user experience.

## Features
- **Modern Architecture**: Built with React 18, Tailwind CSS, and Framer Motion for premium animations.
- **Cinematic Hero**: Full-screen parallax-ready hero section with immediate "Schedule a Viewing" CTA.
- **Curated Selection**: Responsive grid system for property listings with sleek hover stats and pricing.
- **Dynamic Property Pages**: Detailed information pages for each property featuring high-res galleries, amenity lists, and contextual lead forms.
- **Qualified Lead Acquisition**: Specialized lead form with Zod validation, capturing budget and engagement intent.
- **Masonry Gallery**: Smoothly animated visual portfolio of high-end architectural concepts.
- **Responsive Mastery**: Fully optimized for mobile, tablet, and ultra-wide displays.

## Tech Stack
-   **React.js** (Functional Components, Context API)
-   **Tailwind CSS** (Custom theme: Deep Navy, Metallic Gold, Slate)
-   **Framer Motion** (Entrance animations, scale hover effects)
-   **Lucide React** (Minimalist iconography)
-   **React Hook Form & Zod** (Input validation)
-   **React Router** (Client-side navigation)

## Prerequisites
-   Node.js (v18 or higher)
-   npm or yarn

## Installation

1.  Clone or download the project files.
2.  Open your terminal in the project root directory.
3.  Install dependencies:
    `npm install`

## How to Run

1.  Start the development server:
    `npm run dev`
2.  Open your browser to the URL displayed in the terminal (usually `http://localhost:5173`).

## Project Structure
- `src/context/`: Contains `PropertyContext` for global application state and mock data data.
- `src/components/`: Modular UI elements (Navbar, Hero, PropertyCard, LeadForm, etc.).
- `src/pages/`: Main route views (Home, Listings, PropertyDetail).
- `src/index.css`: Custom global styles and Tailwind configuration.

## Customization
- **Color Palette**: Modify `tailwind.config.js` to change the corporate identity colors.
- **Data Source**: Update `src/context/PropertyContext.jsx` with your own property JSON or connect to a headless CMS API.

## Troubleshooting
- **Images not loading**: Verify your internet connection as media is fetched from Unsplash CDN.
- **Form errors**: The contact form requires a valid email and 10+ characters for the message as per the Zod schema.
