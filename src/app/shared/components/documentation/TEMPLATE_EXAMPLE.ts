/**
 * Documentation Template Example
 * 
 * Este archivo es un EJEMPLO de cómo documentar una nueva librería
 * usando los componentes reutilizables de documentación.
 * 
 * Simplemente copia este contenido, cambia los datos y
 * tendrás documentación profesional lista en minutos.
 */

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SectionHeaderComponent, ButtonComponent } from '../';
import {
  CodeExampleComponent,
  FeaturesListComponent,
  InstallationGuideComponent,
  ApiReferenceComponent,
  type CodeExample,
  type Feature,
  type InstallationStep,
  type ApiMethod,
} from './';

@Component({
  selector: 'app-new-library-template',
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
    <article class="library-documentation">
      <!-- Step 1: Header -->
      <app-section-header
        [title]="libraryName"
        [subtitle]="libraryTagline"
      ></app-section-header>

      <section class="documentation-content">
        <!-- Step 2: Overview -->
        <h2>Overview</h2>
        <p>{{ libraryDescription }}</p>

        <!-- Step 3: Features -->
        <app-features-list
          [title]="'Key Features'"
          [features]="features"
        ></app-features-list>

        <!-- Step 4: Installation -->
        <app-installation-guide
          [title]="'Installation'"
          [subtitle]="'Get started in simple steps'"
          [steps]="installationSteps"
        ></app-installation-guide>

        <!-- Step 5: Code Examples -->
        <h3>Basic Usage</h3>
        <app-code-example
          [example]="basicUsageExample"
        ></app-code-example>

        <!-- Step 6: Advanced Example -->
        <h3>Advanced Usage</h3>
        <app-code-example
          [example]="advancedUsageExample"
        ></app-code-example>

        <!-- Step 7: API Reference -->
        <app-api-reference
          [title]="'API Reference'"
          [methods]="apiMethods"
        ></app-api-reference>

        <!-- Step 8: Call-to-Actions -->
        <div class="documentation-actions">
          <app-button
            [label]="'Getting Started'"
            variant="primary"
            type="button"
          ></app-button>
          <app-button
            [label]="'View on GitHub'"
            variant="secondary"
            type="button"
          ></app-button>
        </div>
      </section>
    </article>
  `,
  styles: [
    `
      .library-documentation {
        padding: var(--spacing-2xl) 0;
      }

      .documentation-content {
        margin-top: var(--spacing-xl);
      }

      .documentation-content h2 {
        font-size: clamp(1.5rem, 5vw, 2.25rem);
        margin-bottom: var(--spacing-lg);
      }

      .documentation-content h3 {
        font-size: clamp(1.25rem, 3vw, 1.75rem);
        margin-top: var(--spacing-xl);
        margin-bottom: var(--spacing-md);
        color: var(--color-primary);
      }

      .documentation-content p {
        line-height: 1.8;
        margin-bottom: var(--spacing-lg);
        font-size: clamp(0.95rem, 2vw, 1rem);
      }

      .documentation-actions {
        display: flex;
        gap: var(--spacing-lg);
        margin-top: var(--spacing-2xl);
        flex-wrap: wrap;
      }

      @media (max-width: 768px) {
        .documentation-actions {
          flex-direction: column;
        }
      }
    `,
  ],
})
export class NewLibraryTemplateComponent implements OnInit {
  // ============================================
  // CUSTOMIZA ESTOS VALORES PARA TU LIBRERÍA
  // ============================================

  // Información básica de la librería
  libraryName = 'New Library Name';
  libraryTagline = 'Short description of what your library does';
  libraryDescription = `
    This is a detailed description of your library. Explain what problems
    it solves and why developers should use it. Make it compelling!
  `;

  // Características principales
  features: Feature[] = [
    {
      icon: '✨',
      title: 'Feature 1',
      description: 'Description of your first feature',
    },
    {
      icon: '🚀',
      title: 'Feature 2',
      description: 'Description of your second feature',
    },
    {
      icon: '🎯',
      title: 'Feature 3',
      description: 'Description of your third feature',
    },
    {
      icon: '⚡',
      title: 'Feature 4',
      description: 'Description of your fourth feature',
    },
  ];

  // Pasos de instalación
  installationSteps: InstallationStep[] = [
    {
      title: 'Install via npm',
      description: 'Use npm package manager to install the library',
      command: 'npm install @fuego/new-library',
    },
    {
      title: 'Import in your component',
      description: 'Import the module into your Angular component',
      codeExample: {
        title: 'Component Setup',
        fileName: 'app.component.ts',
        code: `import { NewLibraryModule } from '@fuego/new-library';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [NewLibraryModule],
  template: '<app-new-component></app-new-component>'
})
export class ExampleComponent {}`,
      },
    },
  ];

  // Ejemplo básico de uso
  basicUsageExample: CodeExample = {
    title: 'Basic Usage',
    fileName: 'app.component.ts',
    description: 'The simplest way to use your library',
    code: `import { MyComponent } from '@fuego/new-library';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MyComponent],
  template: '<app-my-component></app-my-component>'
})
export class ExampleComponent {}`,
  };

  // Ejemplo avanzado de uso
  advancedUsageExample: CodeExample = {
    title: 'Advanced Usage with Options',
    fileName: 'app.component.ts',
    description: 'More advanced usage with configuration options',
    code: `import { MyComponent, MyService } from '@fuego/new-library';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MyComponent],
  providers: [MyService]
})
export class ExampleComponent {
  constructor(private myService: MyService) {
    this.myService.configure({
      option1: true,
      option2: 'custom-value'
    });
  }
}`,
  };

  // Documentación de API
  apiMethods: ApiMethod[] = [
    {
      name: 'myFunction()',
      description: 'Main function of the library',
      params: [
        {
          name: 'param1',
          type: 'string',
          description: 'First parameter description',
        },
        {
          name: 'param2',
          type: 'MyOptions',
          description: 'Configuration options',
          optional: true,
        },
      ],
      returns: {
        type: 'Promise<string>',
        description: 'Returns a promise with the result',
      },
      example: `const result = await myFunction('input', { 
  option: true 
});
console.log(result);`,
    },
    {
      name: 'anotherFunction()',
      description: 'Another useful function',
      params: [
        {
          name: 'data',
          type: 'any[]',
          description: 'Array of data to process',
        },
      ],
      returns: {
        type: 'any[]',
        description: 'Processed array',
      },
    },
  ];

  ngOnInit(): void {
    // Aquí puedes cargar datos iniciales
    // Por ejemplo: fetchLibraryDetails()
  }

  // Métodos adicionales si es necesario
  // onGitHubClick(): void { ... }
  // onGettingStartedClick(): void { ... }
}

/**
 * ============================================
 * INSTRUCCIONES PARA USAR ESTE TEMPLATE
 * ============================================
 *
 * 1. Copia este archivo a una nueva carpeta:
 *    src/app/features/documentation/pages/{tu-libreria}/
 *
 * 2. Renombra el componente a algo más específico:
 *    Ejemplo: LibraryXDocumentationComponent
 *
 * 3. Actualiza estos valores con datos reales:
 *    - libraryName
 *    - libraryTagline
 *    - libraryDescription
 *    - features
 *    - installationSteps
 *    - basicUsageExample
 *    - advancedUsageExample
 *    - apiMethods
 *
 * 4. Agrega rutas en documentation.routes.ts:
 *    {
 *      path: 'library/new-lib',
 *      component: LibraryXDocumentationComponent
 *    }
 *
 * 5. ¡Listo! Tendrás documentación profesional sin escribir CSS.
 *
 * Los componentes manejan:
 * ✅ Responsive design
 * ✅ Dark theme
 * ✅ Accessibility
 * ✅ Professional styling
 * ✅ Code formatting
 * ✅ API documentation
 *
 * ============================================
 */
