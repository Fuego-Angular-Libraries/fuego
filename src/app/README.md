# Estructura del Proyecto Fuego

## Descripción General

Fuego es una colección modular de librerías Angular especializadas, organizadas con una arquitectura limpia y escalable basada en características (feature-based architecture).

## Estructura de Carpetas

```
src/app/
├── core/                          # Servicios y configuración de aplicación
│   └── services/
│       └── library.service.ts     # Servicio central de librerías
│
├── features/                      # Módulos de características principales
│   ├── home/                      # Página principal del proyecto
│   │   ├── home.component.ts
│   │   ├── home.component.html
│   │   └── home.component.css
│   │
│   └── documentation/             # Módulo de documentación de librerías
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
├── shared/                        # Componentes y servicios compartidos
│   └── components/
│       ├── search-dialog/         # Diálogo de búsqueda global
│       │   ├── search-dialog.component.ts
│       │   ├── search-dialog.component.html
│       │   └── search-dialog.component.css
│       │
│       └── library-nav-aside/     # Navegación lateral de librerías
│           ├── library-nav-aside.component.ts
│           ├── library-nav-aside.component.html
│           └── library-nav-aside.component.css
│
├── app.component.ts               # Componente raíz
├── app.component.html
├── app.component.css
├── app.routes.ts                  # Configuración de rutas
└── README.md                       # Este archivo
```

## Principios de Organización

### Core
- Contiene servicios y lógica de la aplicación
- **LibraryService**: Proporciona datos de librerías, secciones y gestión de componentes dinámicos

### Features
- Componentes de página y características principales
- **home**: Página de inicio con presentación del proyecto
- **documentation**: Módulo de documentación con rutas específicas por librería

### Shared
- Componentes reutilizables en toda la aplicación
- **search-dialog**: Búsqueda global con acceso mediante tecla "/"
- **library-nav-aside**: Navegación lateral compartida entre páginas de documentación

## Rutas Principales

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

## Cómo Agregar una Nueva Librería

1. **Crear componente de documentación**:
   ```bash
   src/app/features/documentation/components/nueva-libreria-documentation/
   ```

2. **Crear archivos componente**:
   - `nueva-libreria-documentation.component.ts`
   - `nueva-libreria-documentation.component.html`
   - `nueva-libreria-documentation.component.css`

3. **Actualizar LibraryService**:
   ```typescript
   // En src/app/core/services/library.service.ts
   import { NuevaLibreriaDocumentationComponent } from '../../features/documentation/components/nueva-libreria-documentation/nueva-libreria-documentation.component';

   private libraries: LibraryInfo[] = [
     // ... Data Mask
     {
       id: 'nueva-libreria',
       name: 'Nueva Librería',
       version: '1.0.0',
       description: 'Descripción de la librería',
       component: NuevaLibreriaDocumentationComponent,
       sections: [
         { id: 'introduction', title: 'Introducción' },
         // ... más secciones
       ]
     }
   ];
   ```

4. **La navegación se actualiza automáticamente** gracias a la estructura data-driven del servicio.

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
