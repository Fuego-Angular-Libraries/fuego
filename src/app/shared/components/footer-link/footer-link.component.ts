import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-footer-link',
  standalone: true,
  template: `
    <li>
      <a
        [href]="href"
        [target]="isExternal ? '_blank' : '_self'"
        [rel]="isExternal ? 'noopener noreferrer' : ''"
      >
        {{ text }}
      </a>
    </li>
  `,
  styles: []
})
export class FooterLinkComponent {
  @Input() href: string = '';
  @Input() text: string = '';
  @Input() isExternal: boolean = false;
}
