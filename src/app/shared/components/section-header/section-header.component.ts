import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-section-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="section-header">
      <h2>{{ title }}</h2>
      <p *ngIf="subtitle">{{ subtitle }}</p>
    </header>
  `,
  styles: []
})
export class SectionHeaderComponent {
  @Input() title: string = '';
  @Input() subtitle: string = '';
}
