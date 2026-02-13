/**
 * API Reference Component
 * Componente reutilizable para documentar méodos, propiedades y APIs
 * Se puede usar en cualquier página de documentación de librerías
 */

import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface ApiParam {
  name: string;
  type: string;
  description: string;
  optional?: boolean;
  default?: string;
}

export interface ApiMethod {
  name: string;
  description: string;
  params?: ApiParam[];
  returns?: {
    type: string;
    description: string;
  };
  example?: string;
  deprecated?: boolean;
}

@Component({
  selector: 'app-api-reference',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="api-reference-container">
      <div class="api-header">
        <h3 class="api-title">{{ title || 'API Reference' }}</h3>
        <p *ngIf="subtitle" class="api-subtitle">{{ subtitle }}</p>
      </div>

      <div class="api-methods">
        <div *ngFor="let method of methods" class="api-method">
          <div class="method-header">
            <h4 class="method-name">{{ method.name }}</h4>
            <span *ngIf="method.deprecated" class="method-badge-deprecated">
              Deprecated
            </span>
          </div>

          <p class="method-description">{{ method.description }}</p>

          <!-- Parameters -->
          <div *ngIf="method.params && method.params.length > 0" class="method-params">
            <h5 class="params-title">Parameters</h5>
            <table class="params-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Type</th>
                  <th>Description</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let param of method.params" class="param-row">
                  <td class="param-name">
                    {{ param.name }}
                    <span *ngIf="param.optional" class="param-optional">optional</span>
                  </td>
                  <td class="param-type"><code>{{ param.type }}</code></td>
                  <td class="param-description">
                    {{ param.description }}
                    <div *ngIf="param.default" class="param-default">
                      Default: <code>{{ param.default }}</code>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- Returns -->
          <div *ngIf="method.returns" class="method-returns">
            <h5 class="returns-title">Returns</h5>
            <p class="returns-type">
              <code>{{ method.returns.type }}</code>
            </p>
            <p class="returns-description">{{ method.returns.description }}</p>
          </div>

          <!-- Example -->
          <div *ngIf="method.example" class="method-example">
            <h5 class="example-title">Example</h5>
            <pre><code [innerText]="method.example"></code></pre>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .api-reference-container {
        margin: var(--spacing-xl) 0;
      }

      .api-header {
        margin-bottom: var(--spacing-lg);
      }

      .api-title {
        font-size: clamp(1.5rem, 4vw, 2rem);
        font-weight: 700;
        color: var(--color-text-primary);
        margin: 0 0 var(--spacing-sm) 0;
      }

      .api-subtitle {
        font-size: clamp(0.9rem, 2vw, 1rem);
        color: var(--color-text-secondary);
        margin: 0;
        line-height: 1.6;
      }

      .api-methods {
        display: flex;
        flex-direction: column;
        gap: var(--spacing-lg);
        margin-top: var(--spacing-lg);
      }

      .api-method {
        background: var(--color-dark-card);
        border: 0.0625rem solid var(--color-dark-border);
        border-radius: var(--radius-lg);
        padding: var(--spacing-lg);
      }

      .method-header {
        display: flex;
        align-items: center;
        gap: var(--spacing-md);
        margin-bottom: var(--spacing-md);
      }

      .method-name {
        font-size: clamp(1.1rem, 2.5vw, 1.35rem);
        font-weight: 600;
        color: var(--color-primary);
        margin: 0;
        font-family: 'Monaco', 'Courier New', monospace;
      }

      .method-badge-deprecated {
        padding: var(--spacing-xs) var(--spacing-sm);
        background: rgba(255, 100, 100, 0.1);
        color: #ff6464;
        border-radius: var(--radius-sm);
        font-size: 0.75rem;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.05em;
      }

      .method-description {
        font-size: clamp(0.85rem, 1.8vw, 0.95rem);
        color: var(--color-text-secondary);
        margin: 0 0 var(--spacing-lg) 0;
        line-height: 1.6;
      }

      .method-params,
      .method-returns,
      .method-example {
        margin-top: var(--spacing-lg);
      }

      .params-title,
      .returns-title,
      .example-title {
        font-size: clamp(0.95rem, 2vw, 1.05rem);
        font-weight: 600;
        color: var(--color-text-primary);
        margin: 0 0 var(--spacing-md) 0;
        text-transform: uppercase;
        letter-spacing: 0.05em;
      }

      .params-table {
        width: 100%;
        border-collapse: collapse;
        font-size: clamp(0.8rem, 1.5vw, 0.9rem);
      }

      .params-table thead {
        border-bottom: 0.125rem solid var(--color-dark-border);
      }

      .params-table th {
        padding: var(--spacing-sm) var(--spacing-md);
        text-align: left;
        font-weight: 600;
        color: var(--color-text-primary);
        background: rgba(var(--color-primary-rgb), 0.05);
      }

      .param-row {
        border-bottom: 0.0625rem solid var(--color-dark-border);
      }

      .param-row:last-child {
        border-bottom: none;
      }

      .param-row td {
        padding: var(--spacing-md);
        color: var(--color-text-secondary);
        line-height: 1.6;
      }

      .param-name {
        font-weight: 600;
        color: var(--color-text-primary);
      }

      .param-optional {
        display: inline-block;
        margin-left: var(--spacing-xs);
        padding: 0 var(--spacing-xs);
        background: var(--color-primary-alpha-1);
        color: var(--color-primary);
        border-radius: var(--radius-sm);
        font-size: 0.75rem;
        font-weight: 600;
      }

      .param-type code,
      .returns-type code {
        font-family: 'Monaco', 'Courier New', monospace;
        color: var(--color-primary);
        background: rgba(var(--color-primary-rgb), 0.1);
        padding: 0.125rem 0.35rem;
        border-radius: var(--radius-sm);
      }

      .param-default {
        margin-top: var(--spacing-xs);
        font-size: 0.85em;
        color: var(--color-text-muted);
      }

      .returns-type {
        margin: 0 0 var(--spacing-sm) 0;
      }

      .returns-description {
        margin: 0;
        color: var(--color-text-secondary);
        line-height: 1.6;
      }

      .method-example pre {
        background: var(--color-dark-bg);
        border-radius: var(--radius-lg);
        padding: var(--spacing-lg);
        overflow-x: auto;
        margin: 0;
      }

      .method-example code {
        font-family: 'Monaco', 'Courier New', monospace;
        font-size: clamp(0.8rem, 1.5vw, 0.9rem);
        color: var(--color-text-secondary);
        white-space: pre;
        line-height: 1.6;
      }

      @media (max-width: 768px) {
        .params-table {
          font-size: 0.8rem;
        }

        .param-row td {
          padding: var(--spacing-sm);
        }
      }
    `,
  ],
})
export class ApiReferenceComponent {
  @Input() title = 'API Reference';
  @Input() subtitle?: string;
  @Input() methods: ApiMethod[] = [];
}
