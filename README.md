# CreativeX — Digital Marketing Agency Website

CreativeX is a responsive, dark-themed website concept for a digital marketing agency. It presents video production, social content planning, digital marketing services, a work portfolio, and service packages through a branded landing page.

## Features

- Dark visual identity with a charcoal, cream and terracotta-inspired palette.
- Animated hero section and navigation.
- Service cards for video shoots, content planning, digital marketing and YouTube marketing.
- Portfolio section with looping video previews and a video modal.
- Agency introduction and service-benefit section.
- Filterable pricing/package cards for individual shoots and ongoing business content.
- Contact and footer sections.

## Technology Stack

- React 19
- Vite
- JavaScript (ES modules)
- Tailwind CSS 4 with the Vite plugin
- Motion for React animations
- React Router DOM
- Lucide React icons
- Axios

## Run Locally

### Prerequisites

- Node.js (current LTS recommended)
- npm

### 1. Clone the repository

```bash
git clone https://github.com/chanakya9182/CreativeX.git
cd CreativeX
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Open the local URL printed by Vite in your terminal.

### 4. Create a production build

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## Project Structure

```text
src/
├── Components/
│   ├── Hero.jsx
│   ├── Portfolio.jsx
│   ├── Packages.jsx
│   ├── WhyCreativeX.jsx
│   ├── FloatingActions.jsx
│   └── Footer.jsx
├── App.jsx
├── App.css
└── main.jsx
public/
└── videos/          # Portfolio video assets
```

## Notes

- The portfolio component expects its video assets under `public/videos/`.
- Contact information, social links, and package details are example content for this agency website and should be reviewed before using the site for a real business.
- No live deployment URL is listed here; add one after confirming the published site is available.

## Author

**Chanakya Srinivas**

- GitHub: [@chanakya9182](https://github.com/chanakya9182)
- LinkedIn: [chanakya9182](https://www.linkedin.com/in/chanakya9182)

