# Krishna Earth Movers - Project Structure

## 📁 Clean & Organized Structure

```
src/
├── App.jsx                 # Main app with routing & theme
├── main.jsx               # Entry point
├── style.css              # Global styles
├── theme.js               # MUI theme configuration
│
├── components/            # Reusable UI components (MUI)
│   ├── Hero.jsx          # Homepage hero section
│   ├── Services.jsx      # Services cards section
│   ├── Footer.jsx        # Site footer
│   ├── ContactSection.jsx # Contact cards
│   └── ScrollToTop.jsx   # Scroll to top utility
│
└── pages/                # Page components (Bootstrap)
    ├── Home.jsx          # Homepage (uses MUI components)
    ├── About.jsx         # About page
    ├── Services.jsx      # Services page
    ├── Contact.jsx       # Contact page
    ├── Blog.jsx          # Blog page
    ├── Gallery.jsx       # Gallery page
    └── CallToAction.jsx  # CTA page
```

## 🎯 What Each File Does

### **App.jsx**
- Main application component
- Handles routing between pages
- Provides MUI theme (dark/light mode)
- Imports and renders Navbar & Footer

### **Components (MUI)**
- **Hero.jsx**: Homepage banner with JCB branding
- **Services.jsx**: Service cards with hover effects
- **Footer.jsx**: Site footer with links
- **ContactSection.jsx**: Contact information cards
- **ScrollToTop.jsx**: Scrolls to top on route change

### **Pages (Bootstrap)**
- **Home.jsx**: Homepage that uses MUI components
- **About.jsx**: About page with company info
- **Services.jsx**: Services page
- **Contact.jsx**: Contact page
- **Blog.jsx**: Blog page
- **Gallery.jsx**: Gallery page
- **CallToAction.jsx**: Call-to-action page

## 🚀 Current Tech Stack

- **React** - UI framework
- **React Router** - Navigation
- **Material-UI (MUI)** - Modern components & theming
- **Bootstrap** - Page layouts
- **Framer Motion** - Animations
- **AOS** - Scroll animations

## ✅ Cleanup Completed

**Removed unused files:**
- ❌ `components/About.jsx` (duplicate MUI version)
- ❌ `components/HeroSection.jsx` (old Bootstrap version)
- ❌ `components/SiteNavbar.jsx` (old Bootstrap version)
- ❌ `components/SiteFooter.jsx` (old Bootstrap version)
- ❌ `components/home/` folder (unused components)
- ❌ `components/Navbar.jsx` (old version)
- ❌ Various CSS files (consolidated into style.css)

**Result:** Clean, organized structure with no duplicates!
