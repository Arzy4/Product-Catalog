# Catalog. — Product Explorer

## Project Overview

Catalog. is a responsive product catalog web application
designed to simplify product discovery through a hierarchical
filtering system. Users can browse and filter products based
on categories, sub-categories, and brands through an intuitive
and user-friendly interface.

Developed using React, TypeScript, and Tailwind CSS, the
application leverages React Router's Data API to manage data
loading and URL-based filtering. The selected filters are
synchronized with URL search parameters, ensuring that the
application maintains its filtering state after page refreshes
and supports shareable filtered URLs.

The project emphasizes responsive design, accessibility,
reusable components, maintainable code, and efficient state
management without relying on external state management
libraries.

## Key Features

- Cascading category, sub-category, and brand filters.
- Dynamic product filtering based on selected criteria.
- URL search parameter synchronization.
- Persistent filter selections after page refresh.
- Dynamic breadcrumb navigation.
- Reset Filter functionality.
- Reusable product card components.
- Responsive layout across different screen sizes.
- Accessible and semantic HTML elements.
- Local JSON-based product dataset.

## Technology Stack

| Technology       | Purpose                                        |
| ---------------- | ---------------------------------------------- |
| React            | Frontend development                           |
| TypeScript       | Static typing and type safety                  |
| Vite             | Development environment and build tool         |
| Tailwind CSS     | Styling and responsive design                  |
| React Router DOM | Routing, data loading, and URL synchronization |
| Lucide React     | Icons and visual elements                      |
| JSON             | Local product data source                      |
| Git & GitHub     | Version control and repository management      |


## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

1. Clone the repository.

   ```bash
   git clone <https://github.com/Arzy4/Product-Catalog.git>
   ```

2. Navigate to the project directory.

   ```bash
   cd product-catalog-challenge
   ```

3. Install the dependencies.

   ```bash
   npm install
   ```

4. Start the development server.

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in the terminal.

## Production Build

To generate a production-ready build, run:

```bash
npm run build
```

To preview the production build locally, run:

```bash
npm run preview
```

## Project Screenshots

### Default Product Catalog

![Default Product Catalog](./src/assets/product-catalog.png)

### Filtered Product Catalog

![Filtered Product Catalog](./src/assets/filtered-products.png)

### Mobile View

![Mobile View](./src/assets/mobile-view.png)