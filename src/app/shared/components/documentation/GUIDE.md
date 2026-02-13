/**
 * DOCUMENTACIÓN COMPONENTS - ÍNDICE Y GUÍA COMPLETA
 * 
 * Este archivo proporciona un índice organizado de todos los
 * componentes reutilizables disponibles para documentar librerías.
 */

/*
================================================================================
                    DOCUMENTACIÓN COMPONENTES REUTILIZABLES
================================================================================

UBICACIÓN: src/app/shared/components/documentation/

┌─────────────────────────────────────────────────────────────────────────────┐
│ 1. CODE EXAMPLE COMPONENT                           [code-example]         │
├─────────────────────────────────────────────────────────────────────────────┤
│ Propósito: Mostrar ejemplos de código con estilo profesional               │
│ Archivo:   code-example.component.ts                                        │
│                                                                              │
│ Props:                                                                       │
│   - @Input() example: CodeExample                                           │
│                                                                              │
│ Interface CodeExample:                                                       │
│   {                                                                          │
│     title?: string;          // Título del ejemplo                         │
│     description?: string;    // Descripción detallada                      │
│     language?: string;       // Lenguaje de programación                   │
│     code: string;            // Código a mostrar                           │
│     fileName?: string;       // Nombre del archivo                         │
│   }                                                                          │
│                                                                              │
│ Uso:                                                                         │
│   <app-code-example [example]="myCodeExample"></app-code-example>          │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│ 2. FEATURES LIST COMPONENT                         [features-list]         │
├─────────────────────────────────────────────────────────────────────────────┤
│ Propósito: Mostrar características/beneficios en grid responsive           │
│ Archivo:   features-list.component.ts                                       │
│                                                                              │
│ Props:                                                                       │
│   - @Input() title?: string              // Título de la sección            │
│   - @Input() subtitle?: string           // Subtítulo opcional              │
│   - @Input() features: Feature[]         // Array de características        │
│                                                                              │
│ Interface Feature:                                                           │
│   {                                                                          │
│     icon?: string;          // Emoji o icono                               │
│     title: string;          // Nombre de la característica                 │
│     description: string;    // Descripción                                 │
│     badge?: string;         // Badge opcional                              │
│   }                                                                          │
│                                                                              │
│ Uso:                                                                         │
│   <app-features-list                                                        │
│     [title]="'Key Features'"                                                │
│     [features]="featuresArray"                                             │
│   ></app-features-list>                                                     │
│                                                                              │
│ Características:                                                             │
│   ✓ Grid responsivo (auto-fit)                                             │
│   ✓ Hover effects                                                           │
│   ✓ Gradiente en borde superior                                            │
│   ✓ Badges opcionales                                                       │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│ 3. INSTALLATION GUIDE COMPONENT                [installation-guide]        │
├─────────────────────────────────────────────────────────────────────────────┤
│ Propósito: Guía paso a paso de instalación con visual appeal               │
│ Archivo:   installation-guide.component.ts                                  │
│                                                                              │
│ Props:                                                                       │
│   - @Input() title = 'Installation'                                        │
│   - @Input() subtitle?: string                                             │
│   - @Input() steps: InstallationStep[]                                     │
│                                                                              │
│ Interface InstallationStep:                                                 │
│   {                                                                          │
│     title: string;              // Título del paso                         │
│     description?: string;       // Descripción                             │
│     command?: string;           // Comando a ejecutar                      │
│     codeExample?: CodeExample;  // Ejemplo de código                       │
│   }                                                                          │
│                                                                              │
│ Uso:                                                                         │
│   <app-installation-guide                                                   │
│     [title]="'Installation'"                                                │
│     [steps]="installationSteps"                                            │
│   ></app-installation-guide>                                               │
│                                                                              │
│ Características:                                                             │
│   ✓ Badges numeradas para pasos                                            │
│   ✓ Línea visual conectando pasos                                          │
│   ✓ Integración con CodeExampleComponent                                   │
│   ✓ Diseño mobile-friendly                                                  │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│ 4. API REFERENCE COMPONENT                       [api-reference]           │
├─────────────────────────────────────────────────────────────────────────────┤
│ Propósito: Documentación completa de métodos, funciones y propiedades      │
│ Archivo:   api-reference.component.ts                                       │
│                                                                              │
│ Props:                                                                       │
│   - @Input() title = 'API Reference'                                       │
│   - @Input() subtitle?: string                                             │
│   - @Input() methods: ApiMethod[]                                          │
│                                                                              │
│ Interface ApiMethod:                                                        │
│   {                                                                          │
│     name: string;                    // Nombre del método                  │
│     description: string;             // Descripción                        │
│     params?: ApiParam[];             // Parámetros                         │
│     returns?: {                       // Tipo de retorno                   │
│       type: string;                                                         │
│       description: string;                                                  │
│     };                                                                       │
│     example?: string;                // Ejemplo de uso                     │
│     deprecated?: boolean;            // Marcado como deprecated            │
│   }                                                                          │
│                                                                              │
│ Interface ApiParam:                                                         │
│   {                                                                          │
│     name: string;                    // Nombre del parámetro               │
│     type: string;                    // Tipo TypeScript                    │
│     description: string;             // Descripción                        │
│     optional?: boolean;              // Es opcional?                       │
│     default?: string;                // Valor por defecto                  │
│   }                                                                          │
│                                                                              │
│ Uso:                                                                         │
│   <app-api-reference                                                        │
│     [title]="'API Reference'"                                               │
│     [methods]="apiMethods"                                                 │
│   ></app-api-reference>                                                     │
│                                                                              │
│ Características:                                                             │
│   ✓ Tabla HTML con parámetros                                              │
│   ✓ Badge "deprecated" para métodos obsoletos                              │
│   ✓ Ejemplos de código formateados                                         │
│   ✓ Tabla responsiva                                                        │
│   ✓ Valores por defecto destacados                                         │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘

================================================================================
                        CÓMO USAR ESTOS COMPONENTES
================================================================================

PASO 1: Importar todos los componentes
─────────────────────────────────────────────────────────────────────────────
import {
  CodeExampleComponent,
  FeaturesListComponent,
  InstallationGuideComponent,
  ApiReferenceComponent,
  // Type imports
  type CodeExample,
  type Feature,
  type InstallationStep,
  type ApiMethod,
  type ApiParam,
} from '@app/shared/components/documentation';


PASO 2: Agregar al array de imports
─────────────────────────────────────────────────────────────────────────────
@Component({
  imports: [
    CommonModule,
    CodeExampleComponent,
    FeaturesListComponent,
    InstallationGuideComponent,
    ApiReferenceComponent,
    SectionHeaderComponent,
    ButtonComponent,
  ]
})


PASO 3: Definir datos en el component
─────────────────────────────────────────────────────────────────────────────
export class MyLibraryComponent {
  features: Feature[] = [...];
  installationSteps: InstallationStep[] = [...];
  basicUsageExample: CodeExample = {...};
  apiMethods: ApiMethod[] = [...];
}


PASO 4: Usar en el template
─────────────────────────────────────────────────────────────────────────────
<app-features-list 
  [title]="'Key Features'"
  [features]="features"
></app-features-list>

<app-installation-guide 
  [steps]="installationSteps"
></app-installation-guide>

<app-code-example 
  [example]="basicUsageExample"
></app-code-example>

<app-api-reference 
  [methods]="apiMethods"
></app-api-reference>


PASO 5: ¡Listo!
─────────────────────────────────────────────────────────────────────────────
Tendrás documentación profesional sin escribir CSS, sin preocuparte por
responsive design, sin pensar en accesibilidad. ¡Todo está hecho! 🚀


================================================================================
                         EJEMPLOS COMPLETOS
================================================================================

VER: TEMPLATE_EXAMPLE.ts
    └─ Componente de ejemplo completamente funcional
    └─ Copia, personaliza y usa

VER: library-overview.component.ts
    └─ Ejemplo real usando todos los componentes
    └─ Documentación de la librería "Data Mask"


================================================================================
                      CARACTERÍSTICAS COMPARTIDAS
================================================================================

Todos los componentes incluyen:

✓ RESPONSIVE DESIGN
  • Usan clamp() para fluid typography
  • Grid auto-fit para adaptarse a pantalla
  • Mobile breakpoints optimizados

✓ DARK THEME
  • Integrados con CSS variables del app
  • Colores consistentes
  • Gradientes profesionales

✓ ACCESIBILIDAD
  • Semantic HTML
  • ARIA labels donde corresponde
  • Contraste suficiente

✓ ANIMACIONES
  • Hover effects suaves
  • Transiciones fluidas
  • Efecto gradient en interactivos

✓ TYPE SAFETY
  • Interfaces TypeScript completas
  • Validación en tiempo de compilación
  • Auto-complete en IDE


================================================================================
                      DIRECTORIO COMPLETO
================================================================================

src/app/shared/components/documentation/
├── code-example/
│   └── code-example.component.ts          [CodeExampleComponent]
├── features-list/
│   └── features-list.component.ts         [FeaturesListComponent]
├── installation-guide/
│   └── installation-guide.component.ts    [InstallationGuideComponent]
├── api-reference/
│   └── api-reference.component.ts         [ApiReferenceComponent]
├── index.ts                                [Barrel Export]
├── README.md                               [Documentación]
├── TEMPLATE_EXAMPLE.ts                     [Ejemplo completo]
└── GUIDE.md                                [Esta guía]


================================================================================
                      NEXT STEPS
================================================================================

Para documentar una nueva librería:

1. Ubicación:
   src/app/features/documentation/pages/{tu-libreria}/

2. Crea un componente nuevo

3. Copia el código base de TEMPLATE_EXAMPLE.ts

4. Personaliza:
   - libraryName
   - libraryTagline
   - libraryDescription
   - features: Feature[]
   - installationSteps: InstallationStep[]
   - basicUsageExample: CodeExample
   - advancedUsageExample: CodeExample
   - apiMethods: ApiMethod[]

5. Actualiza rutas en documentation.routes.ts

6. ¡Listo! Documentación profesional sin esfuerzo extra.


================================================================================
                   CREADO PARA FUTURO - BUILD ONCE USE MANY
================================================================================

Estos componentes fueron diseñados pensando en REUTILIZACIÓN a largo plazo.
No hay código específico de ninguna librería aquí. Todo es genérico y
completamente reutilizable para documentar:

✓ Próximas librerías (@fuego/...)
✓ Componentes internos
✓ APIs públicas
✓ Tutoriales
✓ Guides

Ahorra tiempo. Mantén consistencia. Escala fácilmente. 🚀

*/

export const DOCUMENTATION_GUIDE = {
  version: '1.0.0',
  created: '2026-02-13',
  components: {
    codeExample: {
      path: 'code-example/code-example.component.ts',
      description: 'Muestra ejemplos de código con estilo profesional',
      usage: '<app-code-example [example]="example"></app-code-example>',
    },
    featuresList: {
      path: 'features-list/features-list.component.ts',
      description: 'Grid de características con iconos y descripciones',
      usage: '<app-features-list [title]="title" [features]="features"></app-features-list>',
    },
    installationGuide: {
      path: 'installation-guide/installation-guide.component.ts',
      description: 'Guía paso a paso de instalación',
      usage: '<app-installation-guide [steps]="steps"></app-installation-guide>',
    },
    apiReference: {
      path: 'api-reference/api-reference.component.ts',
      description: 'Documentación completa de métodos y funciones',
      usage: '<app-api-reference [methods]="methods"></app-api-reference>',
    },
  },
  importPattern: `
import {
  CodeExampleComponent,
  FeaturesListComponent,
  InstallationGuideComponent,
  ApiReferenceComponent,
  // Types
  type CodeExample,
  type Feature,
  type InstallationStep,
  type ApiMethod,
} from '@app/shared/components/documentation';
  `,
};
