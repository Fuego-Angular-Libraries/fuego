import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from '../button/button.component';
import type { Library } from '../../../core/models';

@Component({
  selector: 'app-library-card',
  standalone: true,
  imports: [CommonModule, ButtonComponent],
  template: `
    <article class="library-card" role="listitem">
      <!-- Card Header -->
      <header class="card-header">
        <div class="icon-container" aria-hidden="true">
          {{ data.icon }}
        </div>
        <div class="card-title-group">
          <h3>{{ data.name }}</h3>
          <span class="version-badge">v{{ data.version }}</span>
        </div>
        <div class="status-badge" [ngClass]="'status-' + data.status">
          {{ data.status | uppercase }}
        </div>
      </header>

      <!-- Card Description -->
      <p class="card-description">{{ data.description }}</p>

      <!-- Features List -->
      <ul class="features-list">
        <li *ngFor="let feature of data.features">
          <span class="feature-dot"></span>
          {{ feature }}
        </li>
      </ul>

      <!-- Card Footer -->
      <footer class="card-footer">
        <app-button
          [label]="'View Documentation'"
          variant="primary"
          type="button"
          [ariaLabel]="'View documentation for ' + data.name"
          (click)="onViewDocs()"
        ></app-button>
      </footer>
    </article>
  `,
  styles: []
})
export class LibraryCardComponent {
  @Input() data!: Library;
  @Output() viewDocs = new EventEmitter<string>();

  onViewDocs(): void {
    this.viewDocs.emit(this.data.id);
  }
}
