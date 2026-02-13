/**
 * Code Example Component
 * Componente reutilizable para mostrar ejemplos de código
 * Se puede usar en cualquier página de documentación
 */

import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface CodeExample {
  title?: string;
  description?: string;
  language?: string;
  code: string;
  fileName?: string;
}

@Component({
  selector: 'app-code-example',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="code-example-wrapper">
      <div *ngIf="example.title" class="code-example-header">
        <h4 class="code-example-title">{{ example.title }}</h4>
        <span *ngIf="example.fileName" class="code-example-filename">{{ example.fileName }}</span>
      </div>

      <div *ngIf="example.description" class="code-example-description">
        {{ example.description }}
      </div>

      <pre class="code-example-pre"><code [innerText]="example.code"></code></pre>
    </div>
  `,
  styles: [
    `
      .code-example-wrapper {
        background: var(--color-dark-card);
        border: 0.0625rem solid var(--color-dark-border);
        border-radius: var(--radius-lg);
        overflow: hidden;
        margin: var(--spacing-lg) 0;
      }

      .code-example-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: var(--spacing-md) var(--spacing-lg);
        background: rgba(var(--color-primary-rgb), 0.05);
        border-bottom: 0.0625rem solid var(--color-dark-border);
      }

      .code-example-title {
        margin: 0;
        font-size: clamp(0.95rem, 2vw, 1.1rem);
        font-weight: 600;
        color: var(--color-primary);
      }

      .code-example-filename {
        font-size: clamp(0.8rem, 1.5vw, 0.9rem);
        color: var(--color-text-muted);
        font-family: 'Monaco', 'Courier New', monospace;
        padding: var(--spacing-xs) var(--spacing-sm);
        background: var(--color-dark-bg);
        border-radius: var(--radius-sm);
      }

      .code-example-description {
        padding: var(--spacing-md) var(--spacing-lg);
        color: var(--color-text-secondary);
        font-size: clamp(0.85rem, 1.8vw, 0.95rem);
        line-height: 1.6;
        border-bottom: 0.0625rem solid var(--color-dark-border);
      }

      .code-example-pre {
        margin: 0;
        padding: var(--spacing-lg);
        overflow-x: auto;
        background: var(--color-dark-bg);
      }

      .code-example-pre code {
        font-family: 'Monaco', 'Courier New', monospace;
        font-size: clamp(0.8rem, 1.5vw, 0.9rem);
        line-height: 1.6;
        color: var(--color-text-secondary);
        white-space: pre;
      }

      @media (max-width: 768px) {
        .code-example-header {
          flex-direction: column;
          align-items: flex-start;
          gap: var(--spacing-sm);
        }
      }
    `,
  ],
})
export class CodeExampleComponent {
  @Input() example!: CodeExample;
}
