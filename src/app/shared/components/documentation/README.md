# Documentation Components

## Overview

This folder contains **reusable, generic components** designed to document any Angular library. These components follow professional patterns and can be used for future library documentation without modification.

## Available Components

### 1. **CodeExampleComponent**
Displays code examples with optional title, description, and language support.

```typescript
import { CodeExampleComponent, type CodeExample } from '@shared/components/documentation';

// In your component
example: CodeExample = {
  title: 'Basic Usage',
  fileName: 'app.component.ts',
  description: 'How to use the basic functionality',
  code: `import { MyLibraryPipe } from '@fuego/my-library';
  
@Component({
  selector: 'app-example',
  imports: [MyLibraryPipe]
})
export class ExampleComponent {}`
};

// In your template
<app-code-example [example]="example"></app-code-example>
```

---

### 2. **FeaturesListComponent**
Displays library features in a responsive grid with icons and descriptions.

```typescript
import { FeaturesListComponent, type Feature } from '@shared/components/documentation';

// In your component
features: Feature[] = [
  {
    icon: '🚀',
    title: 'Fast',
    description: 'Lightning-fast performance optimized for production'
  },
  {
    icon: '🎨',
    title: 'Beautiful',
    description: 'Stunning UI with modern design patterns'
  }
];

// In your template
<app-features-list
  [title]="'Key Features'"
  [subtitle]="'What makes our library great'"
  [features]="features"
></app-features-list>
```

---

### 3. **InstallationGuideComponent**
Shows step-by-step installation instructions with visual badges and code examples.

```typescript
import { InstallationGuideComponent, type InstallationStep } from '@shared/components/documentation';

// In your component
installationSteps: InstallationStep[] = [
  {
    title: 'Install via npm',
    description: 'Use npm to install the package',
    command: 'npm install @fuego/my-library'
  },
  {
    title: 'Import in your component',
    description: 'Import the module into your Angular component',
    codeExample: {
      title: 'Component Setup',
      fileName: 'app.component.ts',
      code: `import { MyLibraryModule } from '@fuego/my-library';
      
@Component({
  imports: [MyLibraryModule]
})
export class AppComponent {}`
    }
  }
];

// In your template
<app-installation-guide
  [title]="'Installation'"
  [subtitle]="'Get started in 2 steps'"
  [steps]="installationSteps"
></app-installation-guide>
```

---

### 4. **ApiReferenceComponent**
Displays complete API documentation for methods, properties, and functions.

```typescript
import { ApiReferenceComponent, type ApiMethod } from '@shared/components/documentation';

// In your component
apiMethods: ApiMethod[] = [
  {
    name: 'transform()',
    description: 'Main transformation function',
    params: [
      {
        name: 'input',
        type: 'string',
        description: 'The input to transform',
        optional: false
      },
      {
        name: 'options',
        type: 'TransformOptions',
        description: 'Optional configuration',
        optional: true,
        default: '{}'
      }
    ],
    returns: {
      type: 'string',
      description: 'The transformed output'
    },
    example: `const result = transform('hello', { uppercase: true });
console.log(result); // 'HELLO'`
  }
];

// In your template
<app-api-reference
  [title]="'API Reference'"
  [subtitle]="'Complete method documentation'"
  [methods]="apiMethods"
></app-api-reference>
```

---

## Usage Pattern for New Libraries

When documenting a new library, follow this pattern:

```typescript
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SectionHeaderComponent, ButtonComponent } from '@shared/components';
import {
  CodeExampleComponent,
  FeaturesListComponent,
  InstallationGuideComponent,
  ApiReferenceComponent,
  type Feature,
  type InstallationStep,
  type CodeExample,
  type ApiMethod,
} from '@shared/components/documentation';

@Component({
  selector: 'app-new-library-overview',
  standalone: true,
  imports: [
    CommonModule,
    SectionHeaderComponent,
    ButtonComponent,
    CodeExampleComponent,
    FeaturesListComponent,
    InstallationGuideComponent,
    ApiReferenceComponent,
  ],
  template: `
    <article class="library-overview">
      <!-- Header -->
      <app-section-header
        [title]="'Your Library Name'"
        [subtitle]="'Brief description'"
      ></app-section-header>

      <section class="overview-content">
        <h2>Overview</h2>
        <p>Detailed description of your library...</p>

        <!-- Features Grid -->
        <app-features-list
          [title]="'Key Features'"
          [features]="features"
        ></app-features-list>

        <!-- Installation Steps -->
        <app-installation-guide
          [title]="'Installation'"
          [steps]="installationSteps"
        ></app-installation-guide>

        <!-- Code Examples -->
        <h3>Basic Usage</h3>
        <app-code-example
          [example]="basicUsageExample"
        ></app-code-example>

        <!-- API Documentation -->
        <app-api-reference
          [title]="'API Reference'"
          [methods]="apiMethods"
        ></app-api-reference>

        <!-- Call-to-action Buttons -->
        <div class="documentation-actions">
          <app-button
            [label]="'Getting Started'"
            variant="primary"
          ></app-button>
          <app-button
            [label]="'View on GitHub'"
            variant="secondary"
          ></app-button>
        </div>
      </section>
    </article>
  `,
})
export class NewLibraryOverviewComponent implements OnInit {
  features: Feature[] = [
    // Define your features here
  ];

  installationSteps: InstallationStep[] = [
    // Define installation steps here
  ];

  basicUsageExample: CodeExample = {
    // Your code example
  };

  apiMethods: ApiMethod[] = [
    // Your API methods
  ];

  ngOnInit(): void {
    // Load library-specific data
  }
}
```

---

## Key Features of These Components

✅ **Responsive Design** - All components use `clamp()` and viewport-relative units  
✅ **Dark Theme** - Integrated with app's CSS variables  
✅ **Accessible** - Proper semantic HTML and ARIA labels  
✅ **Professional** - Polished styling and animations  
✅ **Reusable** - No library-specific code, fully generic  
✅ **Type Safe** - Full TypeScript support with interfaces  

---

## Component File Locations

```
src/app/shared/components/documentation/
├── code-example/
│   └── code-example.component.ts
├── features-list/
│   └── features-list.component.ts
├── installation-guide/
│   └── installation-guide.component.ts
├── api-reference/
│   └── api-reference.component.ts
└── index.ts (barrel export)
```

---

## Import Pattern

All components are exported from the main barrel export for easy importing:

```typescript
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
```

---

## Creating Documentation for a New Library

1. Create a new component in `features/documentation/pages/{library-name}/`
2. Import the documentation components
3. Define your feature list, installation steps, code examples, and API methods
4. Use the components in your template
5. Enjoy professional documentation without rebuilding the wheel!

---

**Build once, use forever. Documentation at scale! 🚀**
