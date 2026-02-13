/**
 * Library Overview Documentation Page
 * Muestra detalles y documentación de una librería específica
 * Reutiliza componentes genéricos para documentación
 */

import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SectionHeaderComponent, ButtonComponent } from '../../../../shared/components';
import {
  CodeExampleComponent,
  FeaturesListComponent,
  InstallationGuideComponent,
  ApiReferenceComponent,
  type CodeExample,
  type Feature,
  type InstallationStep,
  type ApiMethod,
} from '../../../../shared/components/documentation';

@Component({
  selector: 'app-library-overview',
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
      <app-section-header
        [title]="'Data Mask Library'"
        [subtitle]="'Secure masking for sensitive data'"
      ></app-section-header>

      <section class="overview-content">
        <h2>Overview</h2>
        <p>
          Data Mask is a powerful Angular library for masking and securing sensitive information
          such as phone numbers, emails, bank accounts, credit cards, and more.
        </p>

        <!-- Features Section using reusable component -->
        <app-features-list
          [title]="'Key Features'"
          [features]="features"
        ></app-features-list>

        <!-- Installation Section using reusable component -->
        <app-installation-guide
          [title]="'Installation'"
          [subtitle]="'Get started in 2 simple steps'"
          [steps]="installationSteps"
        ></app-installation-guide>

        <!-- Code Example using reusable component -->
        <h3>Basic Usage</h3>
        <app-code-example
          [example]="basicUsageExample"
        ></app-code-example>

        <!-- API Reference using reusable component -->
        <app-api-reference
          [title]="'Pipes & Methods'"
          [methods]="apiMethods"
        ></app-api-reference>

        <div class="documentation-actions">
          <app-button
            [label]="'Getting Started'"
            variant="primary"
            type="button"
            [ariaLabel]="'Go to getting started guide'"
          ></app-button>
          <app-button
            [label]="'API Reference'"
            variant="secondary"
            type="button"
            [ariaLabel]="'View API reference'"
          ></app-button>
        </div>
      </section>
    </article>
  `,
  styles: [
    `
      .library-overview {
        padding: var(--spacing-2xl) 0;
      }

      .overview-content {
        margin-top: var(--spacing-xl);
      }

      .overview-content h2 {
        font-size: clamp(1.5rem, 5vw, 2.25rem);
        margin-bottom: var(--spacing-lg);
      }

      .overview-content h3 {
        font-size: clamp(1.25rem, 3vw, 1.75rem);
        margin-top: var(--spacing-xl);
        margin-bottom: var(--spacing-md);
        color: var(--color-primary);
      }

      .overview-content p {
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
export class LibraryOverviewComponent implements OnInit {
  libraryId: string | null = null;

  features: Feature[] = [
    {
      icon: '🔐',
      title: 'Secure Masking',
      description: 'Advanced algorithms to mask sensitive data while keeping it readable',
    },
    {
      icon: '⚙️',
      title: 'Customizable Patterns',
      description: 'Create custom mask patterns for any data type',
    },
    {
      icon: '🌍',
      title: 'Locale Support',
      description: 'Works with different locales and data formats',
    },
    {
      icon: '⚡',
      title: 'High Performance',
      description: 'Lightweight and optimized for production use',
    },
    {
      icon: '📱',
      title: 'Mobile Friendly',
      description: 'Perfect for responsive applications',
    },
    {
      icon: '🧪',
      title: 'Well Tested',
      description: 'Comprehensive test coverage and documentation',
    },
  ];

  installationSteps: InstallationStep[] = [
    {
      title: 'Install via npm',
      description: 'Use npm package manager to install the library',
      command: 'npm install @fuego/data-mask',
    },
    {
      title: 'Import in your component',
      description: 'Import the DataMaskPipe into your Angular component',
      codeExample: {
        title: 'Component Setup',
        fileName: 'app.component.ts',
        code: `import { DataMaskPipe } from '@fuego/data-mask';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [DataMaskPipe],
  template: '<p>{{ phone | dataMask }}</p>'
})
export class ExampleComponent {
  phone = '5551234567';
}`,
      },
    },
  ];

  basicUsageExample: CodeExample = {
    title: 'Basic Usage Example',
    fileName: 'example.ts',
    code: `// Simple phone number masking
const phone = '5551234567';
const masked = dataMask(phone, { pattern: '(###) ###-####' });
// Result: (555) 123-4567

// Email masking
const email = 'user@example.com';
const maskedEmail = dataMask(email, { maskEmail: true });
// Result: u***@example.com

// Credit card masking
const card = '4532123456789012';
const maskedCard = dataMask(card, { maskCards: true });
// Result: •••• •••• •••• 9012`,
  };

  apiMethods: ApiMethod[] = [
    {
      name: 'dataMask()',
      description: 'Main function to mask any string data according to specified options',
      params: [
        {
          name: 'data',
          type: 'string',
          description: 'The data to be masked',
        },
        {
          name: 'options',
          type: 'MaskOptions',
          description: 'Configuration options for masking',
          optional: true,
        },
      ],
      returns: {
        type: 'string',
        description: 'The masked string',
      },
    },
    {
      name: 'DataMaskPipe',
      description: 'Angular pipe for masking data in templates',
      params: [
        {
          name: 'value',
          type: 'string',
          description: 'The value to mask',
        },
        {
          name: 'options',
          type: 'MaskOptions',
          description: 'Masking options',
          optional: true,
        },
      ],
      example: `<!-- In template -->
<p>{{ phoneNumber | dataMask }}</p>
<p>{{ email | dataMask:{ maskEmail: true } }}</p>`,
    },
  ];

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      this.libraryId = params.get('id');
    });
  }
}
