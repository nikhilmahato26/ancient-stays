# Ancient Stays

Premium Kerala travel & staycation website — _Escape • Relax • Reconnect_.

A luxury, editorial, mobile-first single-page-app inspired by boutique
hospitality brands (Aman, CGH Earth, Niraamaya, Saffron Stays).

## Tech Stack

- **React 18** + **Vite 5**
- **Tailwind CSS** (custom Ancient Stays palette from the logo)
- **Framer Motion** — reveal, stagger, hover & parallax animations
- **Swiper** — staycation carousel
- **React Hook Form** — validated booking form
- **Lucide React** — icons
- **React Router** — multi-page routing

## Getting Started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
npm run preview  # preview the build
```

## Structure

```
src/
├── assets/        images / destinations / videos / icons
├── components/
│   ├── layout/    Navbar · MobileMenu · Footer · ScrollToTop
│   ├── home/      Hero · About · Stats · FeaturedDestinations · …
│   └── ui/        Logo · SectionHeading · DestinationCard · PageHeader · WhatsAppFab
├── pages/         Home · Destinations · Packages · About · Contact
├── hooks/         useScrolled
├── utils/         motion (variants) · format (INR)
├── data/          site · destinations · packages · content
├── App.jsx
└── main.jsx
```

## Brand

| Token        | Hex       |
| ------------ | --------- |
| Forest Green | `#6D9E2E` |
| Leaf Green   | `#89B73D` |
| Sage Green   | `#A8C686` |
| Soft Ivory   | `#FAF8F3` |
| Warm Beige   | `#F1EBDD` |
| Charcoal     | `#2B2B2B` |

Contact: **62825 39524** · **info@ancientstays.com** · Kerala, India

## Notes

- Destination imagery uses Unsplash CDN URLs — swap with licensed photography
  before production (drop files into `src/assets/destinations`).
- The booking form is simulated (`ContactForm.jsx`); wire `onSubmit` to your
  email / CRM / WhatsApp Business API.
