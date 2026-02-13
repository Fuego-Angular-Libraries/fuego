import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-navigation-link',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <button
      *ngIf="type === 'button'"
      class="nav-link"
      type="button"
      (click)="handleClick()"
      [attr.aria-label]="ariaLabel"
    >
      {{ text }}
    </button>

    <a
      *ngIf="type === 'link'"
      [href]="href"
      target="_blank"
      rel="noopener noreferrer"
      class="nav-link"
      [attr.aria-label]="ariaLabel"
    >
      {{ text }}
    </a>
  `,
  styles: []
})
export class NavigationLinkComponent {
  @Input() type: 'button' | 'link' = 'button';
  @Input() text: string = '';
  @Input() section?: string;
  @Input() href?: string;
  @Input() ariaLabel: string = '';

  @Output() navigate = new EventEmitter<string>();

  handleClick(): void {
    if (this.section) {
      this.navigate.emit(this.section);
    }
  }
}
