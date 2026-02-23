# SharePoint Mobile Prototype - Project Context

## Project Overview

A fully functional mobile-first SharePoint prototype built with React 18.3.1 and React Router 7.1.1. Features multi-level navigation (L1 main screens and L2 detail screens), document library, hamburger menu navigation, and modern card-based UI.

**Target Viewport**: 375-428px (mobile-first design)
**Tech Stack**: React + Vite + CSS Variables

---

## Architecture Patterns

### Component Structure
- **Functional components** with React hooks (useState, useEffect)
- **Component-scoped CSS** with matching `.jsx` and `.css` files
- **Conditional rendering** over CSS display toggling for better performance
- **Event delegation** with `stopPropagation()` for nested clickable elements

### Navigation System
- React Router DOM 7.1.1 with BrowserRouter
- **L1 Screens**: Main bottom nav tabs (Discover, Sites, News, People)
- **L2 Screens**: Detail views (SitePageScreen, DocumentLibraryScreen, FilePreviewScreen)
- Navigation flows:
  - Card clicks → SitePageScreen
  - Folder icon → DocumentLibraryScreen
  - File clicks → FilePreviewScreen
  - Back button → `navigate(-1)`

### Styling System
- **CSS Variables** in [index.css](src/index.css) for theming
- Mobile-first with centered layout: `max-width: 428px; margin: 0 auto`
- Component-scoped class names (e.g., `.site-card`, `.news-card`)
- Dark theme for Document Library (#000000 background)
- Light theme for all other screens

---

## File Organization

```
src/
├── components/
│   ├── Cards/              # NewsCard, SiteCard, PersonCard, HeroCard, FileCard
│   ├── Navigation/         # HamburgerMenu, ReactionBar, TopPillNav
│   └── Layout/             # AppHeader, SearchBar, Section, SiteWithContent
├── screens/
│   ├── DiscoverScreen.jsx  # L1: Home with trending content
│   ├── SitesScreen.jsx     # L1: Frequent Sites + Followed Sites
│   ├── NewsScreen.jsx      # L1: Article feed
│   ├── PeopleScreen.jsx    # L1: Recent collaborators
│   ├── SitePageScreen.jsx  # L2: News articles and site pages
│   ├── DocumentLibraryScreen.jsx  # L2: Dark-themed file browser
│   └── FilePreviewScreen.jsx  # L2: Document preview with comments
├── data/
│   └── mockData.js         # All mock data (sites, news, people, folders)
├── App.jsx                 # Routing and main layout
└── index.css               # CSS variables and global styles
```

---

## Key Components

### HamburgerMenu ([src/components/HamburgerMenu.jsx](src/components/HamburgerMenu.jsx))
- **Pattern**: Conditional rendering with overlay
- **Positioning**: `left: calc(50% - 214px); width: 321px;` (75% of 428px)
- **Behavior**: Opens on button click, closes on overlay click or Escape key
- **Important**: Uses `{isOpen && <>...</>}` not CSS transforms

```jsx
const [isOpen, setIsOpen] = useState(false);
const openMenu = () => setIsOpen(true);
const closeMenu = () => setIsOpen(false);

return (
  <>
    <button className="hamburger-btn" onClick={openMenu}>☰</button>
    {isOpen && (
      <>
        <div className="menu-overlay" onClick={closeMenu} />
        <div className="hamburger-menu">...</div>
      </>
    )}
  </>
);
```

### DocumentLibraryScreen ([src/screens/DocumentLibraryScreen.jsx](src/screens/DocumentLibraryScreen.jsx))
- **Two Views**: Top-level folders and folder contents
- **Routing**: `/library/:siteId` and `/library/:siteId/:folderId`
- **Detection**: `const isTopLevel = !folderId;`
- **Dark Theme**: Background #000000, white text
- **Fixed Elements**: Search bar at bottom, FAB above search bar

### SiteWithContent ([src/components/SiteWithContent.jsx](src/components/SiteWithContent.jsx))
- **Combined Component**: Site header + content cards below
- **Used In**: Sites screen sections (Frequent Sites, Followed Sites)
- **Actions**: Folder button navigates to document library

### FilePreviewScreen ([src/screens/FilePreviewScreen.jsx](src/screens/FilePreviewScreen.jsx))
- **Purpose**: Preview documents with page navigation and comments
- **Routing**: `/preview/:siteId/:folderId/:fileId`
- **Features**:
  - Dark header with file name, type/size
  - Document viewer with page navigation (‹ ›)
  - Notes and Comments tabs
  - Comments with avatars, @mentions, timestamps
  - Vertical Feedback button on right edge
  - Bottom action bar: "Edit in [App]" + Share button
- **State**: activeTab (notes/comments), currentPage
- **Theme**: Dark header/footer (#2c2c2e), light content (#f5f5f5)

### FileCard ([src/components/FileCard.jsx](src/components/FileCard.jsx))
- **Clickable Component**: Navigates to FilePreviewScreen
- **Navigation**: Uses default siteId/folderId if not provided
- **Icons**: 📄 docx, 📊 pptx, 📈 xlsx, 📕 pdf
- **Used In**: DiscoverScreen, any file list

---

## Routing Configuration

**Main Routes** ([App.jsx](src/App.jsx)):
```jsx
<Routes>
  <Route path="/" element={<MainLayout />} />
  <Route path="/page/:pageId" element={<PageWrapper />} />
  <Route path="/library/:siteId" element={<DocumentLibraryScreen />} />
  <Route path="/library/:siteId/:folderId" element={<DocumentLibraryScreen />} />
  <Route path="/preview/:siteId/:folderId/:fileId" element={<FilePreviewScreen />} />
</Routes>
```

**Navigation Helpers**:
```jsx
import { useNavigate } from 'react-router-dom';
const navigate = useNavigate();

// To site page
navigate(`/page/${pageId}`);

// To document library
const siteId = siteName.toLowerCase().replace(/\s+/g, '-');
navigate(`/library/${siteId}`);

// To folder contents
navigate(`/library/${siteId}/${folderId}`);

// To file preview
const siteId = file.siteId || 'microsoft';
const folderId = file.folderId || 'documents';
navigate(`/preview/${siteId}/${folderId}/${file.id}`);

// Back button
navigate(-1);
```

---

## CSS Variables ([index.css](src/index.css))

```css
:root {
  /* Colors */
  --color-primary: #0078d4;
  --color-background: #ffffff;
  --color-surface: #f5f5f5;
  --color-text: #323130;
  --color-text-secondary: #605e5c;
  --color-border: #edebe9;

  /* Spacing */
  --spacing-xs: 4px;
  --spacing-sm: 8px;
  --spacing-md: 16px;
  --spacing-lg: 24px;

  /* Typography */
  --font-size-sm: 12px;
  --font-size-md: 14px;
  --font-size-lg: 16px;

  /* Layout */
  --border-radius-sm: 4px;
  --border-radius-md: 8px;
}
```

---

## Common Patterns

### Folder Navigation
All site card types should navigate to document library:

```jsx
const handleFolderClick = (e) => {
  e.stopPropagation(); // Prevent parent card click
  const siteId = site.name.toLowerCase().replace(/\s+/g, '-');
  navigate(`/library/${siteId}`);
};

<button onClick={handleFolderClick} title="Document Library">
  📁
</button>
```

### Card Click Navigation
```jsx
const handleCardClick = () => {
  navigate(`/page/${pageId}`);
};

<div className="card" onClick={handleCardClick}>
  {/* Card content */}
</div>
```

### File Click Navigation
FileCard component navigates to preview screen:

```jsx
const handleCardClick = () => {
  const siteId = file.siteId || 'microsoft';
  const folderId = file.folderId || 'documents';
  navigate(`/preview/${siteId}/${folderId}/${file.id}`);
};

<div className="file-card" onClick={handleCardClick}>
  {/* File info */}
</div>
```

### Fixed Positioning Within Mobile Viewport
```css
.fixed-element {
  position: fixed;
  bottom: 16px;
  left: 16px;
  right: 16px;
  max-width: calc(428px - 32px);
  margin: 0 auto;
}
```

---

## Development Guidelines

### Adding New Components
1. Create matching `.jsx` and `.css` files
2. Use component-scoped class names (e.g., `.my-component`)
3. Import CSS in JSX: `import './MyComponent.css';`
4. Use CSS variables for colors, spacing, typography

### Modifying Navigation
1. Update routes in [App.jsx](src/App.jsx)
2. Use `useNavigate()` for programmatic navigation
3. Use `useParams()` to read route parameters
4. Always use `stopPropagation()` on nested clickable elements

### Styling Best Practices
- Mobile-first: Design for 375-428px viewport
- Use CSS variables from [index.css](src/index.css)
- Component-scoped class names to avoid collisions
- Fixed elements: Use `max-width: 428px; margin: 0 auto;`
- Avoid dynamic heights: Use fixed dimensions with text truncation

### State Management
- Use `useState` for component-local state
- Use `useEffect` for side effects (event listeners, cleanup)
- Conditional rendering over CSS display toggling
- Clean up event listeners in useEffect return

---

## Important Technical Decisions

### Why Conditional Rendering for HamburgerMenu?
- **Previous Approach**: CSS `transform: translateX(-100%)` with animation
- **Problem**: Menu positioned outside mobile viewport, not dismissible
- **Solution**: `{isOpen && <><overlay/><menu/></>}` pattern
- **Benefits**: Simpler positioning, better performance, proper cleanup

### Why Two-View DocumentLibraryScreen?
- **Approach**: Single component handles both views
- **Detection**: `const isTopLevel = !folderId;`
- **Benefits**: Shared state, easier navigation, consistent styling

### Why Dark Theme for Document Library?
- **Design Decision**: Distinguish from main app experience
- **Implementation**: Component-level background override
- **Contrast**: White text on #000000 background

### Why Global Search Bar Only?
- **Decision**: Removed local search bars from Sites/People screens
- **Rationale**: Global search maintains context across tabs
- **Exception**: Document Library has separate search (different domain)

---

## Common Tasks

### Run Development Server
```bash
cd "c:\Users\jaikarkhanis\SPM Mock\sharepoint-mobile-prototype"
npm run dev
```

### Add New L1 Screen
1. Create `src/screens/NewScreen.jsx` and `.css`
2. Add route in [App.jsx](src/App.jsx)
3. Add tab to [TopPillNav](src/components/TopPillNav.jsx)
4. Update [mockData.js](src/data/mockData.js) if needed

### Add New Card Type
1. Create `src/components/NewCard.jsx` and `.css`
2. Follow existing card patterns (onClick, metadata layout)
3. Add click handler with navigation
4. Import and use in relevant screen

### Debug Positioning Issues
1. Check if element uses `position: fixed`
2. Verify `max-width: 428px; margin: 0 auto;`
3. For left-aligned: `left: calc(50% - 214px);`
4. Test in mobile viewport (DevTools Device Toolbar)

---

## Mock Data Structure

All mock data is in [src/data/mockData.js](src/data/mockData.js):

```javascript
export const sites = [
  {
    id: 1,
    name: 'Microsoft',
    icon: '🏠',
    isFollowed: true,
    content: [
      { id: 'a', type: 'news', title: '...', date: '...' },
      { id: 'b', type: 'site-page', title: '...', date: '...' }
    ]
  }
];

export const news = [
  {
    id: 1,
    title: 'Article Title',
    description: 'Short description',
    site: 'Microsoft',
    date: '2 days ago',
    image: '🖼️',
    type: 'article'
  }
];

export const people = [
  {
    id: 1,
    name: 'John Doe',
    role: 'Software Engineer',
    avatar: '👤',
    recentActivity: 'Collaborated on Project X'
  }
];
```

---

## Testing Checklist

### Navigation
- ✅ Bottom nav tabs switch L1 screens
- ✅ Card clicks navigate to SitePageScreen
- ✅ Folder icons navigate to DocumentLibraryScreen
- ✅ Back buttons return to previous screen
- ✅ Hamburger menu opens and closes correctly

### Mobile Viewport
- ✅ Layout centered with max-width: 428px
- ✅ Fixed elements stay within viewport
- ✅ Hamburger menu 75% width (321px)
- ✅ Search bars and FABs positioned correctly

### Interactions
- ✅ Nested click handlers use stopPropagation
- ✅ Overlay dismisses hamburger menu
- ✅ Escape key closes hamburger menu
- ✅ Folder navigation works from all card types

---

## Known Limitations

- **No Backend**: All data is static mock data
- **No Authentication**: No login/logout functionality
- **No Search**: Search bars are UI-only (no filtering)
- **Fixed Card Heights**: No dynamic sizing, uses text truncation
- **Windows Path Format**: Development paths use backslashes

---

## Additional Resources

- **Detailed Documentation**: [PROJECT_DOCUMENTATION.md](./PROJECT_DOCUMENTATION.md)
- **Quick Start**: [README.md](./README.md)
- **React Router Docs**: https://reactrouter.com/
- **Vite Docs**: https://vitejs.dev/
