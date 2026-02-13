import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FooterLinkComponent } from '../footer-link/footer-link.component';

export interface FooterLink {
  href: string;
  text: string;
  isExternal: boolean;
}

@Component({
  selector: 'app-footer-section',
  standalone: true,
  imports: [CommonModule, FooterLinkComponent],
  template: `
    <nav class="footer-section" [attr.aria-label]="ariaLabel">
      <h4>{{ title }}</h4>
      <ul>
        <app-footer-link
          *ngFor="let link of links"
          [href]="link.href"
          [text]="link.text"
          [isExternal]="link.isExternal"
        ></app-footer-link>
      </ul>
    </nav>
  `,
  styles: []
})
export class FooterSectionComponent {
  @Input() title: string = '';
  @Input() ariaLabel: string = '';
  @Input() links: FooterLink[] = [];
}
