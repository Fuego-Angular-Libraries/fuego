# Fuego Project Structure

## Overview

Fuego is a modular collection of specialized Angular libraries, organized with a clean and scalable architecture based on features (feature-based architecture).

## Folder Structure

```
src/app/
├── core/                          # Application services and configuration
│   └── services/
│       └── library.service.ts     # Central library service
│
├── features/                      # Main feature modules
│   ├── home/                      # Project home page
│   │   ├── home.component.ts
│   │   ├── home.component.html
│   │   └── home.component.css
│   │
│   └── documentation/             # Library documentation module
│       ├── pages/
│       │   └── library-documentation/
│       │       ├── library-documentation.component.ts
│       │       ├── library-documentation.component.html
│       │       └── library-documentation.component.css
│       │
│       └── components/
│           └── data-mask-documentation/
│               ├── data-mask-documentation.component.ts
│               ├── data-mask-documentation.component.html
│               └── data-mask-documentation.component.css
│
├── shared/                        # Shared components and services
│   └── components/
│       ├── search-dialog/         # Global search dialog
│       │   ├── search-dialog.component.ts
│       │   ├── search-dialog.component.html
│       │   └── search-dialog.component.css
│       │
│       └── library-nav-aside/     # Library side navigation
│           ├── library-nav-aside.component.ts
│           ├── library-nav-aside.component.html
│           └── library-nav-aside.component.css
│
├── app.component.ts               # Root component
├── app.component.html
├── app.component.css
├── app.routes.ts                  # Route configuration
└── README.md                       # This file
```

## Organization Principles

### Core
- Contains application services and logic
- **LibraryService**: Provides library data, sections, and dynamic component management

### Features
- Page components and main features
- **home**: Home page with project presentation
- **documentation**: Documentation module with library-specific routes

### Shared
- Reusable components throughout the application
- **search-dialog**: Global search with "/" keyboard shortcut
- **library-nav-aside**: Side navigation shared between documentation pages

## Main Routes

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | `HomeComponent` | Home page |
| `/docs/library/:id` | `LibraryDocumentationComponent` | Library documentation |
| `/docs/library/:id/section/:sectionId` | `LibraryDocumentationComponent` | Specific documentation section |

## Main Features

### Data Mask (First Library)
- **Component**: `DataMaskDocumentationComponent`
- **Location**: `features/documentation/components/data-mask-documentation/`
- **Sections**: 
  - Introduction
  - Installation
  - Quick Start
  - API Reference
  - Examples
  - Advanced Usage

### Navigation
- **Global Search**: "/" key to open search dialog
- **Side Navigation**: Quick access to libraries and sections
- **Anchor Navigation**: Smooth scrolling between sections
- **Intersection Observer**: Automatic tracking of visible section

## How to Add a New Library

1. **Create documentation component**:
   ```bash
   src/app/features/documentation/components/new-library-documentation/
   ```

2. **Create component files**:
   - `new-library-documentation.component.ts`
   - `new-library-documentation.component.html`
   - `new-library-documentation.component.css`

3. **Update LibraryService**:
   ```typescript
   // In src/app/core/services/library.service.ts
   import { NewLibraryDocumentationComponent } from '../../features/documentation/components/new-library-documentation/new-library-documentation.component';

   private libraries: LibraryInfo[] = [
     // ... Data Mask
     {
       id: 'new-library',
       name: 'New Library',
       version: '1.0.0',
       description: 'Description of the library',
       component: NewLibraryDocumentationComponent,
       sections: [
         { id: 'introduction', title: 'Introduction' },
         // ... more sections
       ]
     }
   ];
   ```

4. **Navigation updates automatically** thanks to the data-driven structure of the service.

## Code Conventions

### Component Names
- Use PascalCase for classes
- Use kebab-case for selectors
- Use `-component` suffix for component files

### Folder Structure
- One folder per component
- Keep .ts, .html, .css files together
- Use `standalone: true` in all components

### Routing
- Features contain pages (route components)
- Shared components are used as reusable widgets
- LibraryDocumentationComponent acts as dynamic container

## Styles and Design

- **CSS Custom Properties**: Global variables in `app.component.css`
- **Mobile-first**: Responsive design with breakpoints at 768px and 1024px
- **Animations**: Smooth transitions and subtle hover effects
- **Accessibility**: ARIA attributes and keyboard navigation

## Best Practice: Maintenance

1. **Keep services in `core/`**: Centralized logic
2. **Reuse in `shared/`**: Components that appear on multiple pages
3. **Isolate in `features/`**: Logic specific to each module
4. **Document**: Keep README updated with major changes

---

Last update: February 2026
