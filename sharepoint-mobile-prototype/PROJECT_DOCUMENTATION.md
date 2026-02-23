# SharePoint Mobile Prototype - Complete Documentation

**Last Updated:** 2026-02-15

## Table of Contents
1. [Project Overview](#project-overview)
2. [Architecture](#architecture)
3. [Navigation Structure](#navigation-structure)
4. [Screens (L1 & L2)](#screens-l1--l2)
5. [Components](#components)
6. [Features Implemented](#features-implemented)
7. [Routing](#routing)
8. [Styling System](#styling-system)
9. [File Structure](#file-structure)
10. [Recent Changes](#recent-changes)

---

## Project Overview

A mobile-first SharePoint prototype built with React 18.3 and Vite 6.0, featuring multiple screen types, document library navigation, and a unified design system.

**Tech Stack:**
- React 18.3.1
- React Router DOM 7.1.1
- Vite 6.0.7
- CSS Variables for theming
- Mobile-first design (375-428px viewport)

---

## Architecture

### Screen Hierarchy

**L1 Screens (Main Navigation):**
- Discover
- Sites
- News
- People

**L2 Screens (Detail Views):**
- SitePageScreen (News articles, regular pages)
- DocumentLibraryScreen (File browser, folder navigation)

### Design Patterns

1. **Component-Based Architecture**: Reusable card components (NewsCard, SiteCard, PersonCard, etc.)
2. **Unified Action Bar**: Consistent design across all card types
3. **Fixed Card Sizing**: No dynamic heights, text truncation with line-clamp
4. **Conditional Rendering**: Components adapt based on content type (e.g., reaction bar only for news)
5. **State-Driven Navigation**: React Router for all navigation flows

---

## Navigation Structure

### L1 Navigation (Bottom Pills)
```
┌─────────────────────────────────┐
│  Header                         │
│  Search Bar                     │
│  [Discover] [Sites] [News] ...  │ ← Top Pills
│                                 │
│  Screen Content                 │
│                                 │
└─────────────────────────────────┘
```

### L2 Navigation Flows

**Page Navigation:**
```
News/Hero Card Click → SitePageScreen
├─ Back Button → Returns to L1
├─ Folder Button → DocumentLibraryScreen
└─ Hamburger Menu → Site Navigation
```

**Document Library Navigation:**
```
Folder Icon Click → DocumentLibraryScreen (Top-Level)
                    ├─ Folder Click → Folder Contents View
                    ├─ Back Button → Previous Screen
                    └─ Search Bar → File Search
```

---

## Screens (L1 & L2)

### L1 Screens

#### 1. DiscoverScreen
**Purpose:** Main landing page with mixed content

**Sections:**
- Trending (NewsCard × 3)
- Following (SiteCard with activity)
- Recommended For You (HeroCard)

**Components Used:**
- Section
- NewsCard
- SiteCard
- HeroCard

**File:** `src/screens/DiscoverScreen.jsx`

---

#### 2. SitesScreen
**Purpose:** Browse and manage SharePoint sites

**Sections:**
- **Frequent Sites** (3 most accessed sites)
- **Followed Sites** (Sites user is following)

**Components Used:**
- Section
- SiteWithContent

**Features:**
- Folder button → Document Library
- Star button → Follow/Unfollow
- Share button
- Recent documents preview

**File:** `src/screens/SitesScreen.jsx`

**Recent Changes:**
- Removed local search bar (using global search)
- Changed from "Followed sites" / "All sites" to "Frequent Sites" / "Followed Sites"

---

#### 3. NewsScreen
**Purpose:** News articles feed

**Sections:**
- Featured (NewsCard × 4)

**Components Used:**
- Section
- NewsCard

**File:** `src/screens/NewsScreen.jsx`

---

#### 4. PeopleScreen
**Purpose:** View and connect with colleagues

**Sections:**
- Recent collaborators (PersonCard with activity)

**Components Used:**
- Section
- PersonCard

**Recent Changes:**
- Removed local search bar (using global search)

**File:** `src/screens/PeopleScreen.jsx`

---

### L2 Screens

#### 1. SitePageScreen
**Purpose:** Display SharePoint page content (news articles, regular pages)

**Structure:**
```
┌───────────────────────────────┐
│ ← Back   Site Name      📁    │ ← Site Header
├───────────────────────────────┤
│ ☰  Page Title           ⋯    │ ← Nav Header
├───────────────────────────────┤
│ [Hero Image]                  │
│                               │
│ Page Title                    │
│ Author Info                   │
│                               │
│ Body Content...               │
│                               │
└───────────────────────────────┘
│ Reaction Bar (news only)      │ ← Fixed Bottom
└───────────────────────────────┘
```

**Components:**
- HamburgerMenu (site navigation)
- ReactionBar (news pages only)

**Features:**
- Dual header system (site + page navigation)
- Folder button navigates to DocumentLibraryScreen
- Hamburger menu with site navigation (75% width, slides from left)
- Reaction bar with like, comment, share, bookmark, views (news only)
- Conditional rendering based on page type

**Routing:** `/page/:pageId`

**File:** `src/screens/SitePageScreen.jsx`

---

#### 2. DocumentLibraryScreen
**Purpose:** Browse folders and files in site document libraries

**Two Views:**

**A. Top-Level View (Site Folders):**
```
┌───────────────────────────────┐
│ ← Back                   ⎋    │
├───────────────────────────────┤
│      [Site Icon]              │
│      Site Name                │
├───────────────────────────────┤
│  📁 BayArea              ›    │
│  📁 Copilot              ›    │
│  📁 Documents            ›    │
│  📁 Media                ›    │
└───────────────────────────────┘
│ 🔍 Search Your Files          │
└───────────────────────────────┘
```

**B. Folder Contents View:**
```
┌───────────────────────────────┐
│ ← Back                   ⋯    │
├───────────────────────────────┤
│      Documents                │
│      Microsoft                │
├───────────────────────────────┤
│ ↓ Name ∨     Select    ⚙     │
├───────────────────────────────┤
│ 📁 Atlanta                    │
│    Modified 5 Feb 2021 · 20GB│
│ 📁 Downloads                  │
│    Modified 9 Mar 2021 · 37MB│
└───────────────────────────────┘
│ 🔍 Search Your Files          │  [+] FAB
└───────────────────────────────┘
```

**Features:**
- Dark theme (#000000 background)
- Site-level folder browsing
- Folder contents with metadata (modified date, size)
- Sorting/filtering controls (folder view only)
- Fixed search bar at bottom
- Floating Action Button (FAB) for adding content (folder view only)

**Routing:**
- Top-level: `/library/:siteId`
- Folder: `/library/:siteId/:folderId`

**Navigation Triggers:**
- Folder icon on SiteCard
- Folder icon on SitePageScreen header
- Folder icon on SiteWithContent card

**File:** `src/screens/DocumentLibraryScreen.jsx`

---

#### 3. FilePreviewScreen
**Purpose:** Preview documents with page navigation, comments, and quick actions

**Structure:**
```
┌───────────────────────────────┐
│ ← Back   File Name       ⋯    │ ← Dark Header
│        PPTX - 7 MB            │
├───────────────────────────────┤
│  ‹   [Document Preview]   ›   │ ← Page Navigation
│       Page 1 of 12            │
│                               │  [Feedback]
├───────────────────────────────┤
│  Notes    Comments            │ ← Tabs
├───────────────────────────────┤
│  [RP] Rini Panesar            │
│  @Jai please add...           │
│  Feb 10, 2026 at 3:36 PM      │
│  1 reply                      │
└───────────────────────────────┘
│ 📊 Edit in PowerPoint    📤   │ ← Action Bar
└───────────────────────────────┘
```

**Features:**
- **Dark Header**: File name, type/size, back and menu buttons
- **Document Viewer**: Placeholder for document rendering with page indicator
- **Page Navigation**: Left/right arrows to browse pages (disabled at boundaries)
- **Tabs**: Switch between Notes and Comments
- **Comments Section**: User avatars, @mentions, timestamps, reply counts
- **Feedback Button**: Vertical button on right edge
- **Action Bar**: "Edit in [App]" button with app icon, share button
- **Scrollable Comments**: Max height with custom scrollbar styling

**Routing:** `/preview/:siteId/:folderId/:fileId`

**Navigation Triggers:**
- Click any FileCard (from Discover, News, or any screen)
- Click file in DocumentLibraryScreen folder view

**Theme:**
- Dark header (#2c2c2e background)
- Light content area (#f5f5f5 background)
- Dark action bar (#1c1c1e background)

**State Management:**
- Active tab (notes/comments)
- Current page number
- Page navigation enabled/disabled

**File:** `src/screens/FilePreviewScreen.jsx`

**Mock Data:**
- File metadata (name, type, size, pageCount, appName)
- Comments array with author, text, timestamp, replyCount
- Notes text

---

## Components

### Card Components

#### NewsCard
**Purpose:** Display news article preview

**Design Specs:**
- Title: 14px, font-weight 500, line-height 1.3, max 3 lines
- Image: Rounded corners, aspect ratio maintained
- Metadata: Site name, date, views
- Action bar: Like, Comment, Bookmark buttons
- Fixed size with text truncation

**Clickable:** Yes → Navigates to SitePageScreen

**File:** `src/components/NewsCard.jsx`

**CSS Issues Fixed:**
- Renamed `.news-title` to `.news-card-title` to avoid collision with NewsScreen

---

#### SiteCard
**Purpose:** Display site information

**Features:**
- Site icon, name, description
- Folder button → DocumentLibraryScreen
- Star button → Follow/Unfollow
- Optional recent activity section

**Clickable:** Yes → Navigates to SitePageScreen

**File:** `src/components/SiteCard.jsx`

---

#### SiteWithContent
**Purpose:** Site card with recent documents preview

**Features:**
- Site header with icon, name, actions
- Three action buttons:
  - Star (Follow/Unfollow)
  - Folder → DocumentLibraryScreen
  - Share
- Recent documents list with icons and metadata

**File:** `src/components/SiteWithContent.jsx`

---

#### HeroCard
**Purpose:** Featured content card with large image

**Features:**
- Full-width hero image
- Title overlay
- Action buttons in header (moved from bottom to save space)

**Clickable:** Yes → Navigates to SitePageScreen

**File:** `src/components/HeroCard.jsx`

---

#### PersonCard
**Purpose:** Display person information

**Features:**
- Avatar, name, title, department
- Extended view with recent activity

**File:** `src/components/PersonCard.jsx`

---

#### FileCard
**Purpose:** Display file information

**Features:**
- File icon (📄 docx, 📊 pptx, 📈 xlsx, 📕 pdf)
- File name, metadata (modified date, owner)
- Site name
- Fully clickable card

**Clickable:** Yes → Navigates to FilePreviewScreen

**Navigation:**
- Uses default siteId ('microsoft') and folderId ('documents') if not provided
- Route: `/preview/${siteId}/${folderId}/${file.id}`

**Used In:**
- DiscoverScreen (Recent files section)
- Any screen showing file lists

**File:** `src/components/FileCard.jsx`

---

### Navigation Components

#### HamburgerMenu
**Purpose:** Site navigation menu

**Behavior:**
- Opens from left edge of mobile viewport
- 75% width (321px for 428px container)
- Slides in with animation
- Overlay background (30% opacity)
- Dismissible via overlay click or Escape key

**Structure:**
- Card-based sections with rounded corners
- Expandable sections with chevron indicator
- Site icon and name in main section

**Design:**
- Position: Below page nav header (top: 44px)
- z-index: 100 (below headers at 101)
- Background: var(--color-background)
- Animation: slideIn 0.3s ease

**React State Management:**
- Conditionally rendered when `isOpen` is true
- Completely removed from DOM when closed (not just hidden)
- Resets expanded sections on close

**File:** `src/components/HamburgerMenu.jsx`

**Best Practices Implemented:**
- State-driven visibility
- Keyboard accessibility (Escape key)
- Event delegation for click handling
- Auto-close when clicking menu items

---

#### ReactionBar
**Purpose:** Engagement actions for news pages

**Features:**
- Fixed bottom position
- Like button (with count, active state)
- Comment button (with count)
- Share button
- Bookmark button (active state)
- View count (right-aligned)

**Conditional:** Only shown on news-type pages

**File:** `src/components/ReactionBar.jsx`

---

### Layout Components

#### Section
**Purpose:** Reusable section container

**Features:**
- Title header
- Optional "See more" link
- Consistent spacing

**File:** `src/components/Section.jsx`

---

#### AppHeader
**Purpose:** Top app bar

**Features:**
- SharePoint logo
- Profile picture
- App title

**File:** `src/components/AppHeader.jsx`

---

#### SearchBar
**Purpose:** Global search interface

**Context:** Maintains context based on active tab (Discover/Sites/News/People)

**File:** `src/components/SearchBar.jsx`

**Recent Changes:**
- Now serves all screens (removed local search bars from Sites and People screens)

---

#### TopPillNav
**Purpose:** Tab navigation pills

**Tabs:**
- Discover
- Sites
- News
- People

**File:** `src/components/TopPillNav.jsx`

---

## Features Implemented

### 1. News Card Design System
- ✅ Exact match to reference image
- ✅ 14px title with 1.3 line-height
- ✅ 3-line text truncation
- ✅ Fixed card sizing
- ✅ Unified action bar design

### 2. CSS Naming Conflict Resolution
- ✅ Fixed `.news-title` collision (NewsCard vs NewsScreen)
- ✅ Fixed `.person-activity` collision (PersonCard vs PeopleScreen)
- ✅ Fixed `.search-bar` collisions across multiple screens
- ✅ Renamed to component/screen-specific names

### 3. Action Bar Optimization
- ✅ Moved site card actions to header (space saving)
- ✅ Removed file card action buttons entirely
- ✅ Consistent button placement across all cards

### 4. L2 Navigation Architecture
- ✅ SitePageScreen with dual headers
- ✅ Hamburger menu (75% width, slides from left, dismissible)
- ✅ Reaction bar (news pages only)
- ✅ Complete routing integration
- ✅ Clickable cards throughout app

### 5. Document Library System
- ✅ Two-level navigation (site folders → folder contents)
- ✅ Dark theme design
- ✅ Sorting/filtering controls
- ✅ Metadata display (modified date, size)
- ✅ Fixed search bar
- ✅ FAB for adding content
- ✅ Folder navigation from multiple entry points

### 6. Global Search Integration
- ✅ Removed local search bars from Sites and People screens
- ✅ Global search serves all tabs with context

### 7. Sites Screen Reorganization
- ✅ "Frequent Sites" section (top 3 sites)
- ✅ "Followed Sites" section
- ✅ Removed "All sites" section

---

## Routing

### Route Structure

```javascript
<Routes>
  {/* L1 Screens */}
  <Route path="/" element={<MainLayout />} />

  {/* L2 Screens */}
  <Route path="/page/:pageId" element={<PageWrapper />} />

  {/* Document Library */}
  <Route path="/library/:siteId" element={<DocumentLibraryScreen />} />
  <Route path="/library/:siteId/:folderId" element={<DocumentLibraryScreen />} />

  {/* File Preview */}
  <Route path="/preview/:siteId/:folderId/:fileId" element={<FilePreviewScreen />} />
</Routes>
```

### Navigation Examples

**News Card Click:**
```javascript
navigate(`/page/news-${news.id}`)
// Example: /page/news-1
```

**Site Card Click:**
```javascript
navigate(`/page/site-${site.id}`)
// Example: /page/site-1
```

**Folder Icon Click:**
```javascript
const siteId = siteName.toLowerCase().replace(/\s+/g, '-');
navigate(`/library/${siteId}`)
// Example: /library/microsoft
```

**Folder Click in Library:**
```javascript
navigate(`/library/${siteId}/${folderId}`)
// Example: /library/microsoft/documents
```

**File Card Click:**
```javascript
const siteId = file.siteId || 'microsoft';
const folderId = file.folderId || 'documents';
navigate(`/preview/${siteId}/${folderId}/${file.id}`)
// Example: /preview/microsoft/documents/4
```

**File Click in Library:**
```javascript
navigate(`/preview/${siteId}/${folderId}/${file.id}`)
// Example: /preview/microsoft/documents/4
```

---

## Styling System

### CSS Variables

Located in: `src/index.css`

```css
:root {
  /* Colors */
  --color-background: #f3f2f1;
  --color-surface: #ffffff;
  --color-surface-elevated: #faf9f8;
  --color-border: #edebe9;
  --color-text-primary: #323130;
  --color-text-secondary: #605e5c;
  --color-accent: #0078d4;

  /* Spacing */
  --spacing-xs: 4px;
  --spacing-sm: 8px;
  --spacing-md: 12px;
  --spacing-lg: 16px;
  --spacing-xl: 24px;

  /* Border Radius */
  --border-radius-sm: 4px;
  --border-radius-md: 8px;
  --border-radius-lg: 12px;
}
```

### Design Principles

1. **Mobile-First**: 375-428px viewport, centered with max-width
2. **Fixed Card Sizes**: No dynamic heights, use min-height + line-clamp
3. **Consistent Spacing**: Use spacing variables, not arbitrary values
4. **Truncation Over Wrapping**: Prefer text truncation to maintain layout
5. **Component-Scoped Classes**: Avoid global class names that could collide

### Dark Theme (Document Library)

```css
.document-library-screen {
  background-color: #000000;
  color: #ffffff;
}

/* Dark theme elements */
--color-surface: #1c1c1e;
--color-border: #2c2c2e;
--color-text-primary: #ffffff;
--color-text-secondary: #999999;
```

---

## File Structure

```
sharepoint-mobile-prototype/
├── src/
│   ├── components/
│   │   ├── AppHeader.jsx/css
│   │   ├── FileCard.jsx/css
│   │   ├── HamburgerMenu.jsx/css      ← L2 Navigation
│   │   ├── HeroCard.jsx/css
│   │   ├── NewsCard.jsx/css           ← Fixed sizing, renamed classes
│   │   ├── PersonCard.jsx/css
│   │   ├── ReactionBar.jsx/css        ← L2 Navigation
│   │   ├── SearchBar.jsx/css          ← Global search
│   │   ├── Section.jsx/css
│   │   ├── SiteCard.jsx/css           ← Folder button added
│   │   ├── SiteWithContent.jsx/css    ← Folder button added
│   │   └── TopPillNav.jsx/css
│   │
│   ├── screens/
│   │   ├── DiscoverScreen.jsx/css
│   │   ├── DocumentLibraryScreen.jsx/css  ← L2 Document Library
│   │   ├── NewsScreen.jsx/css
│   │   ├── PeopleScreen.jsx/css       ← Search bar removed
│   │   ├── SitePageScreen.jsx/css     ← L2 Page Screen
│   │   └── SitesScreen.jsx/css        ← Search bar removed, sections updated
│   │
│   ├── data/
│   │   └── mockData.js               ← Pages object added
│   │
│   ├── App.jsx                        ← Routing integration
│   ├── App.css
│   ├── index.css                      ← CSS variables
│   └── main.jsx
│
├── PROJECT_DOCUMENTATION.md           ← This file
├── L2_NAVIGATION_DOCUMENTATION.md     ← L2 Architecture details
├── INTEGRATION_COMPLETE.md            ← Integration guide
├── package.json
└── vite.config.js
```

---

## Recent Changes

### Session Summary (2026-02-15)

#### Phase 1: News Card Design
- Fixed NewsCard sizing to match exact reference image
- Multiple iterations to get 14px title with 1.3 line-height
- Added line-clamp for text truncation
- Fixed card height consistency

#### Phase 2: CSS Naming Conflicts
- Discovered and fixed `.news-title` collision
- Renamed to `.news-card-title`
- Fixed multiple other naming conflicts across components

#### Phase 3: Action Bar Adjustments
- Moved site card actions to header
- Removed file card actions entirely
- Optimized space usage

#### Phase 4: L2 Navigation Implementation
- Built complete SitePageScreen with dual headers
- Created HamburgerMenu with slide-out behavior
- Implemented ReactionBar for news pages
- Added comprehensive routing
- Made cards clickable throughout app

#### Phase 5: Document Library System
- Built DocumentLibraryScreen with two views
- Implemented dark theme
- Added folder navigation
- Created sorting/filtering controls
- Added FAB and search bar

#### Phase 6: Integration & Polish
- Installed react-router-dom
- Resolved Node.js PATH issues
- Fixed PowerShell execution policy
- Wired up all navigation entry points
- Added folder buttons to all site card types

#### Phase 7: Search & Structure Updates
- Removed local search bars from Sites and People screens
- Updated Sites sections to "Frequent Sites" and "Followed Sites"
- Unified search experience through global search bar

---

## Testing Checklist

### L1 Navigation
- [ ] All four tabs work (Discover, Sites, News, People)
- [ ] Cards display correctly in each screen
- [ ] Action buttons work on all cards
- [ ] Global search bar visible on all screens

### L2 Navigation - Pages
- [ ] News cards navigate to SitePageScreen
- [ ] Hero cards navigate to SitePageScreen
- [ ] Site cards navigate to SitePageScreen
- [ ] Back button returns to previous screen
- [ ] Folder button opens DocumentLibraryScreen
- [ ] Hamburger menu slides out correctly (75% width, from left)
- [ ] Hamburger menu closes on overlay click
- [ ] Hamburger menu closes on Escape key
- [ ] Reaction bar shows only on news pages
- [ ] All reaction buttons are clickable

### L2 Navigation - Document Library
- [ ] Folder icon on SiteCard opens library
- [ ] Folder icon on SiteWithContent opens library
- [ ] Folder icon on SitePageScreen opens library
- [ ] Top-level view shows site folders
- [ ] Clicking folder shows folder contents
- [ ] Back button works from both views
- [ ] Search bar fixed at bottom
- [ ] FAB shows only in folder view
- [ ] Sorting controls show only in folder view
- [ ] Dark theme applied correctly

### Hamburger Menu Specific
- [ ] Menu width is exactly 75% (321px for 428px container)
- [ ] Menu slides in from left edge of mobile viewport
- [ ] Menu does NOT slide from outside browser window
- [ ] Overlay covers only the mobile viewport area
- [ ] Clicking outside overlay dismisses menu
- [ ] Menu completely removed from DOM when closed
- [ ] Expandable sections work with chevron rotation
- [ ] Clicking menu items navigates and closes menu

### Mobile Viewport
- [ ] App centered with 428px max-width
- [ ] All components respect mobile boundaries
- [ ] No horizontal scrolling
- [ ] Fixed elements position correctly

### Data Flow
- [ ] Mock data populates all components
- [ ] Page data loads correctly
- [ ] Folder/file data displays with metadata
- [ ] Navigation maintains proper state

---

## Known Limitations

1. **Mock Data**: All data is hardcoded in mockData.js (no API integration)
2. **Folder Navigation**: Only supports 2 levels (site → folder, not deeper nesting)
3. **Search**: Search bar is non-functional (UI only)
4. **Actions**: Most action buttons (like, comment, share) log to console only
5. **Hamburger Animation**: No slide-out animation (only slide-in on mount)

---

## Future Enhancements

1. **API Integration**: Connect to real SharePoint API
2. **Search Functionality**: Implement actual search with context
3. **Deep Folder Navigation**: Support unlimited folder nesting
4. **Action Implementations**: Make like, comment, share functional
5. **Offline Support**: Add service worker for offline access
6. **Performance**: Implement virtual scrolling for long lists
7. **Accessibility**: Full keyboard navigation and screen reader support
8. **Animations**: Add smooth transitions between screens
9. **Responsive Design**: Support tablet and desktop viewports

---

## Development Commands

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## Support & Troubleshooting

### Common Issues

**1. Node.js not found**
- Ensure Node.js is in Windows PATH
- Restart terminal after PATH changes
- Use full path: `"C:/Program Files/nodejs/npm.cmd" install`

**2. PowerShell Execution Policy**
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

**3. Dev server not hot-reloading**
- Check for syntax errors
- Restart dev server
- Clear browser cache

**4. Hamburger menu not sliding correctly**
- Check viewport width calculation
- Verify z-index values
- Ensure conditional rendering works

---

**End of Documentation**
