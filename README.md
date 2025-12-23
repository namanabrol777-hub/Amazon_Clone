# Amazon Clone

An e-commerce frontend built with React. This was made as a college project to learn react and practice building user interfaces.

## What's in here

- Home page with product listing and filters
- Individual product pages with details
- Shopping cart with quantity controls
- Checkout flow with form validation
- Login/signup (uses localStorage, no backend)
- Dark mode toggle

## Tech used

- React 19
- Vite for building
- React Router for pages
- Context API for state (cart, auth, theme)
- Plain CSS

## Running it

```bash
# install deps
npm install

# start dev server
npm run dev
```

Then go to `http://localhost:5173`

## Building for production

```bash
npm run build
npm run preview
```

## Project layout

```
src/
├── components/     # reusable stuff (header, footer, cards, etc)
├── pages/          # the actual pages (home, cart, checkout, etc)
├── context/        # cart, auth, and theme state
├── data/           # mock product data
├── hooks/          # custom hooks (just debounce for now)
├── App.jsx         # main app with routing
├── main.jsx        # entry point
└── index.css       # all the styles
```

## Pages

| URL | What it shows |
|-----|---------------|
| `/` | Product listing |
| `/product/:id` | Single product |
| `/cart` | Shopping cart |
| `/checkout` | Checkout form |
| `/login` | Login |
| `/signup` | Create account |

## Test account

The auth is localStorage-based. You need to sign up first, then you can log in.

Test credentials after signing up:
- **Email:** test@example.com
- **Password:** test123

## Notes

- This is just for learning, theres no real backend
- Auth is fake (just localStorage)
- Images are from Unsplash

MIT License
# Assignment Submission
# Amazon-Clone
