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

| Ruta | Componente | Descripción |
|------|-----------|-------------|
| `/` | `HomeComponent` | Página principal |
| `/docs/library/:id` | `LibraryDocumentationComponent` | Documentación de una librería |
| `/docs/library/:id/section/:sectionId` | `LibraryDocumentationComponent` | Sección específica de documentación |

## Características Principales

### Data Mask (Primera Librería)
- **Componente**: `DataMaskDocumentationComponent`
- **Ubicación**: `features/documentation/components/data-mask-documentation/`
- **Secciones**: 
  - Introducción
  - Instalación
  - Inicio Rápido
  - Referencia de API
  - Ejemplos
  - Uso Avanzado

### Navegación
- **Búsqueda Global**: Tecla "/" para abrir diálogo de búsqueda
- **Navegación Lateral**: Acceso rápido a librerías y secciones
- **Navegación por Anclas**: Desplazamiento suave entre secciones
- **Intersection Observer**: Tracking automático de sección visible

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

## Convenciones de Código

### Nombres de Componentes
- Usar PascalCase para clases
- Usar kebab-case para selectores
- Sufijo `-component` para archivos de componentes

### Estructura de Carpetas
- Una carpeta por componente
- Mantener archivos .ts, .html, .css juntos
- Usar `standalone: true` en todos los componentes

### Ruteo
- Features contienen pages (componentes de ruta)
- Componentes share se usan como widgets reutilizables
- LibraryDocumentationComponent actúa como contenedor dinámico

## Estilos y Diseño

- **CSS Custom Properties**: Variables globales en `app.component.css`
- **Mobile-first**: Responsive design con breakpoints en 768px y 1024px
- **Animaciones**: Transiciones suaves y efectos hover sutiles
- **Accesibilidad**: Atributos ARIA y navegación por teclado

## Mejor Práctica: Mantención

1. **Mantener servicios en `core/`**: Lógica centralizada
2. **Reutilizar en `shared/`**: Componentes que aparecen en múltiples páginas
3. **Aislar en `features/`**: Lógica específica de cada módulo
4. **Documentar**: Mantener README actualizado con cambios mayores

---

Última actualización: Febrero 2026
