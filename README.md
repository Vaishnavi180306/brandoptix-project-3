# Product Dashboard

A responsive product dashboard built with **React** and **Vite**. Browse products from a live API, search, filter by category, sort and open a details view.

**Live site:** https://vaishnavi180306.github.io/brandoptix-project-3/

## Features
- Product listing from the [DummyJSON](https://dummyjson.com/docs/products) API
- Search by name, brand or category
- Filter by category and sort by price, rating or name
- Product details dialog with image gallery, price, discount, rating and stock
- Loading state (skeleton cards) and error state with a "Try again" button
- "No products found" state with a clear-filters action
- "Show more" button to keep the page fast
- Responsive on desktop, tablet and mobile; keyboard and screen-reader friendly

## Tech stack
React 19, Vite, plain CSS, GitHub Actions + GitHub Pages

## Project structure
```
src/
  App.jsx                 page state: search, filter, sort, selected product
  hooks/useProducts.js    data fetching with loading and error state
  components/             SearchBar, SelectField, ProductGrid, ProductCard,
                          ProductDetails, Loader, ErrorMessage, EmptyState
  utils/format.js         price and category formatting
  index.css               styles
```

## Setup
Requires Node.js 18 or newer.

```bash
git clone https://github.com/Vaishnavi180306/brandoptix-project-3.git
cd brandoptix-project-3
npm install
npm run dev
```

Open the local URL shown in the terminal.

```bash
npm run build     # production build in dist/
npm run preview   # preview the production build
```

## Deployment
Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the app and publishes it to GitHub Pages.

## Author
Vaishnavi Singh — BrandOptiX Front-End Developer Internship, Project 3
