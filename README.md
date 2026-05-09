# 🔥 Ember & Oak — Restaurant Website

**Teyzix Core Internship | Task FS-1 | Full-Stack Web Development**

A fully responsive, modern restaurant website showcasing a menu, location, and reservation system — built with pure HTML5, CSS3, and Vanilla JavaScript.

---

## 📸 Screenshots

> Add screenshots of mobile and desktop views here after deployment.

---

## 🚀 Live Demo

> Add your deployment link here (GitHub Pages / Netlify / Vercel)

---

## 📁 Project Structure

```
restaurant/
├── index.html      # Main HTML file
├── style.css       # All styles (mobile-first, dark mode)
├── script.js       # JavaScript (tabs, form, animations)
└── README.md       # This file
```

---

## ✨ Features

- ✅ **Fully responsive** — mobile-first design (320px → 1440px+)
- ✅ **Dark mode toggle** — persists via localStorage
- ✅ **Animated loading screen** with flame effect
- ✅ **Menu with 3 categories** — Starters, Mains, Desserts (tabbed)
- ✅ **Reservation form** with real-time client-side validation
- ✅ **Google Maps embed** showing restaurant location
- ✅ **Scroll-reveal animations** via IntersectionObserver
- ✅ **Animated hover effects** on menu cards
- ✅ **Accessible** — ARIA labels, keyboard navigation, `prefers-reduced-motion` support
- ✅ **Well-commented code** throughout

---

## 🛠️ Setup Instructions

No build tools or dependencies required. This is a pure static website.

1. **Clone the repository:**
   ```bash
   git clone https://github.com/YOUR_USERNAME/Task-1_YOUR-REF-ID.git
   cd Task-1_YOUR-REF-ID
   ```

2. **Open locally:**
   - Simply open `index.html` in any modern browser, OR
   - Use a local server (recommended):
     ```bash
     # With Python
     python3 -m http.server 3000

     # With Node.js (npx)
     npx serve .
     ```
   - Then visit `http://localhost:3000`

---

## 🌐 Deployment Steps

### GitHub Pages
1. Push code to a public GitHub repository
2. Go to **Settings → Pages**
3. Under **Source**, select `main` branch and `/ (root)`
4. Save — your site will be live at `https://USERNAME.github.io/REPO-NAME`

### Netlify
1. Go to [netlify.com](https://netlify.com) and sign in
2. Click **Add new site → Deploy manually**
3. Drag and drop the `restaurant/` folder
4. Your site is instantly live!

### Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in the project directory
3. Follow the prompts — your site deploys automatically

---

## 🎨 Design Decisions

| Element | Choice | Reason |
|---|---|---|
| **Fonts** | Playfair Display + DM Sans | Elegant serif + clean sans for a premium feel |
| **Colors** | Ember orange (#c8490a) + warm neutrals | Matches the fire/wood theme |
| **Layout** | CSS Grid + Flexbox | Modern, responsive without frameworks |
| **Animations** | CSS keyframes + IntersectionObserver | Smooth, performant, no libraries |

---

## 📋 Task Requirements Checklist

- [x] Responsive layout (mobile / tablet / desktop)
- [x] Menu — Starters, Mains, Desserts
- [x] Contact/Reservation form with validation
- [x] Google Maps embed
- [x] Consistent UI design
- [x] HTML5 / CSS3 / Vanilla JS only
- [x] Mobile-first approach
- [x] Clean folder structure
- [x] Well-commented code
- [x] **Bonus:** Dark mode toggle
- [x] **Bonus:** Animated hover effects on menu cards
- [x] **Bonus:** Better form validation UX feedback
- [x] **Bonus:** Loading animation on page load

---

## 👤 Author

**Asima** 
Ref ID: `[TC-INT-20260425-050]`  
Assigned: 4th May 2026 | Deadline: 11th May 2026

---

*Built for Teyzix Core Internship — Task FS-1*
