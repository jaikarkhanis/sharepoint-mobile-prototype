# SharePoint Mobile Prototype

A fully functional mobile-first SharePoint prototype with multi-level navigation, document library, and modern UI components.

## ✨ Features

### L1 Screens (Main Navigation)
- **Discover** - Personalized home with trending content
- **Sites** - Frequent and followed SharePoint sites
- **News** - Article feed
- **People** - Recent collaborators

### L2 Screens (Detail Views)
- **Page Screen** - News articles and site pages with hamburger navigation & reaction bar
- **Document Library** - Dark-themed file browser with folder navigation
- **File Preview** - Document preview with page navigation, comments, and "Edit in App" action

### Key Capabilities
✅ Card-based design system with unified styling
✅ Click-through navigation to detail pages
✅ Document library with folder browsing
✅ File preview with page navigation and comments
✅ Hamburger menu with site navigation
✅ Global search bar (context-aware)
✅ Reaction bar for news engagement
✅ Mobile-first responsive design (375-428px)

---

## 🚀 Quick Start

### Prerequisites
- Node.js (v18+)
- npm

### Installation & Run

```bash
# Navigate to project
cd "c:\Users\jaikarkhanis\SPM Mock\sharepoint-mobile-prototype"

# Install dependencies
npm install

# Start dev server
npm run dev
```

Open the URL shown in terminal (usually http://localhost:5173)

**Tip:** Use browser DevTools (F12) → Device Toolbar for mobile view (iPhone 14 Pro or similar)

---

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Cards/          # NewsCard, SiteCard, PersonCard, HeroCard, FileCard
│   ├── Navigation/     # HamburgerMenu, ReactionBar, TopPillNav
│   └── Layout/         # AppHeader, SearchBar, Section
├── screens/            # Main screen components
│   ├── L1/            # DiscoverScreen, SitesScreen, NewsScreen, PeopleScreen
│   └── L2/            # SitePageScreen, DocumentLibraryScreen, FilePreviewScreen
├── data/              # mockData.js
├── App.jsx            # Routing & layout
└── index.css          # CSS variables & global styles
```

---

## 📖 Documentation

**For detailed technical documentation, see:**
➡️ **[PROJECT_DOCUMENTATION.md](./PROJECT_DOCUMENTATION.md)**

Includes:
- Complete architecture overview
- Component API documentation
- Navigation flows & routing
- Styling system & CSS variables
- Testing checklist
- Troubleshooting guide

---

## 🎯 Navigation Flows

### Card Clicks
- **News Card** → SitePageScreen (with reaction bar)
- **Hero Card** → SitePageScreen
- **Site Card** → SitePageScreen (with hamburger menu)
- **File Card** → FilePreviewScreen (from anywhere in app)

### Icon Buttons
- **📁 Folder Icon** → DocumentLibraryScreen
- **☰ Hamburger** → Site navigation menu (slides from left)
- **⭐ Star** → Follow/unfollow site

### Document Library
1. Click folder icon on any site → Top-level folders
2. Click folder → Folder contents with files
3. Click file → File preview screen
4. Search bar (fixed at bottom)
5. FAB (+) for adding content

### File Preview
1. Click any file card → File preview with document viewer
2. Navigate pages with left/right arrows (‹ ›)
3. Switch between Notes and Comments tabs
4. "Edit in [App]" button opens native app
5. Share button for collaboration
6. Back button returns to previous screen

---

## 🛠️ Tech Stack

- **React** 18.3.1
- **React Router** 7.1.1
- **Vite** 6.0.7
- **CSS Variables** (theming)
- Mobile-first design

---

## 🔧 Build & Deploy

```bash
# Production build
npm run build

# Preview production build
npm run preview
```

Built files output to `dist/` folder.

---

## 💡 Development Notes

- **Viewport**: 375-428px (mobile-first)
- **Mock Data**: All content is static (no API)
- **Fixed Card Sizes**: No dynamic heights, uses text truncation
- **Dark Theme**: Document Library uses dark mode (#000 background)
- **CSS Naming**: Component-scoped to avoid collisions

---

## 🐛 Troubleshooting

### Node.js not found
```powershell
# Add Node.js to PATH, then restart terminal
# Verify with:
node --version
npm --version
```

### PowerShell execution policy
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### Dev server not updating
- Check for syntax errors in console
- Hard refresh: `Ctrl + Shift + R`
- Restart dev server: `Ctrl + C` then `npm run dev`

---

## 📝 Recent Updates (2026-02-15)

- ✅ Added File Preview screen with document viewer and comments
- ✅ File cards now clickable from anywhere in the app
- ✅ Removed local search bars (unified global search)
- ✅ Updated Sites sections to "Frequent Sites" / "Followed Sites"
- ✅ Added folder navigation from all site card types
- ✅ Fixed hamburger menu positioning (75% width, slides from left)
- ✅ Consolidated documentation to single file

---

## 📄 License

Internal Microsoft prototype - Not for external distribution.

---

**Need more details?** See [PROJECT_DOCUMENTATION.md](./PROJECT_DOCUMENTATION.md)
