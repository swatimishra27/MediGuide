# Router Configuration

## Overview
The router is centralized in the `src/router/` folder for better organization and maintainability.

## Features

### Lazy Loading (Code Splitting)
All pages are lazy-loaded using React's `lazy()` and `Suspense`:
- **Home**: `/`
- **Medicine Details**: `/medicine/:name`
- **Medicine List**: `/medicines`
- **About**: `/about`

This improves initial load time by splitting code into smaller chunks that load only when needed.

### Loading Fallback
A custom loading fallback component displays while pages are being loaded.

## File Structure

```
src/
├── router/
│   └── index.jsx          # Main router configuration with lazy loading
├── pages/
│   ├── Home.jsx           # Home page (lazy loaded)
│   ├── MedicineDetails.jsx # Medicine details page (lazy loaded)
│   ├── MedicineList.jsx   # Medicine list/search page (lazy loaded)
│   └── About.jsx          # About page (lazy loaded)
├── components/
│   ├── Header.jsx         # Navigation header
│   ├── Footer.jsx         # Footer component
│   ├── SearchBar.jsx      # Search bar component
│   └── MedicineCard.jsx   # Medicine card component
└── App.jsx                # Main app component (uses AppRouter)
```

## Usage

### Router Imports
```javascript
import AppRouter from './router'
```

### Adding New Routes
To add a new route:

1. Create a new page component in `src/pages/`
2. Add it to `src/router/index.jsx`:
```javascript
const NewPage = lazy(() => import('../pages/NewPage'))
```

3. Add the route:
```javascript
<Route path="/new-route" element={<NewPage />} />
```

## Performance Benefits

- **Code Splitting**: Large pages are split into separate chunks
- **Faster Initial Load**: Only the home page chunk loads initially
- **Better Caching**: Updated pages don't affect unrelated chunks
- **Improved UX**: Users see a loading indicator while pages load

## Notes

- All page components must export as default (`export default PageName`)
- The `LoadingFallback` component shows while pages are loading
- Routes are centralized in one place for easy management
