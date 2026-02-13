import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

type ButtonVariant = 'primary' | 'secondary';
type ButtonType = 'button' | 'submit' | 'reset';

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <button
      *ngIf="!routerLinkValue && !href"
      [type]="type"
      [class]="getClasses()"
      [attr.aria-label]="ariaLabel"
      (click)="handleClick()"
      [disabled]="disabled"
    >
      <span>{{ label }}</span>
    </button>

    <a
      *ngIf="routerLinkValue && !href"
      [routerLink]="routerLinkValue"
      [class]="getClasses()"
      [attr.aria-label]="ariaLabel"
    >
      <span>{{ label }}</span>
    </a>

    <a
      *ngIf="href && !routerLinkValue"
      [href]="href"
      [target]="target"
      [rel]="getRel()"
      [class]="getClasses()"
      [attr.aria-label]="ariaLabel"
    >
      <span>{{ label }}</span>
    </a>
  `,
  styles: []
})
export class ButtonComponent {
  @Input() label: string = '';
  @Input() variant: ButtonVariant = 'primary';
  @Input() type: ButtonType = 'button';
  @Input() ariaLabel: string = '';
  @Input() disabled: boolean = false;
  @Input() href: string | null = null;
  @Input() routerLinkValue: string | string[] | null = null;
  @Input() target: '_blank' | '_self' | '_parent' | '_top' = '_self';
  @Input() isExternal: boolean = false;

  @Output() click = new EventEmitter<void>();

  getClasses(): string {
    return `btn btn-${this.variant}`;
  }

  getRel(): string {
    if (this.isExternal) {
      return 'noopener noreferrer';
    }
    return '';
  }

  handleClick(): void {
    if (!this.disabled) {
      this.click.emit();
    }
  }
}
