import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SearchDialogComponent } from './shared/components/search-dialog/search-dialog.component';

interface NavLink {
  type: 'button' | 'link';
  text: string;
  section?: string;
  href?: string;
  ariaLabel: string;
}

interface FooterLink {
  href: string;
  text: string;
  isExternal: boolean;
}

interface FooterSection {
  ariaLabel: string;
  title: string;
  links: FooterLink[];
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterModule, SearchDialogComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  navLinks: NavLink[] = [
    {
      type: 'button',
      text: 'Librerías',
      section: 'libraries',
      ariaLabel: 'Ir a la sección de librerías'
    },
    {
      type: 'button',
      text: 'Características',
      section: 'features',
      ariaLabel: 'Ir a la sección de características'
    },
    {
      type: 'link',
      text: 'GitHub',
      href: 'https://github.com',
      ariaLabel: 'Visitar repositorio en GitHub (abre en nueva ventana)'
    }
  ];

  footerSections: FooterSection[] = [
    {
      ariaLabel: 'Enlaces principales',
      title: 'Enlaces',
      links: [
        {
          href: 'https://github.com',
          text: 'GitHub',
          isExternal: true
        },
        {
          href: 'https://www.npmjs.com',
          text: 'NPM',
          isExternal: true
        },
        {
          href: '#',
          text: 'Documentación',
          isExternal: false
        }
      ]
    },
    {
      ariaLabel: 'Enlaces legales',
      title: 'Legal',
      links: [
        {
          href: '#',
          text: 'Licencia',
          isExternal: false
        },
        {
          href: '#',
          text: 'Código de Conducta',
          isExternal: false
        }
      ]
    }
  ];

  scrollToSection(sectionId: string): void {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }

  onSearchNavigate(sectionId: string): void {
    this.scrollToSection(sectionId);
  }
}
