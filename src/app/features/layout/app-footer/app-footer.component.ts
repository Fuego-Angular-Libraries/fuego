/**
 * App Footer Component
 * Footer reutilizable
 */

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FooterSectionComponent } from '../../../shared/components';
import { FOOTER_SECTIONS } from '../../../core/constants/navigation.constants';
import type { FooterSection } from '../../../core/constants/navigation.constants';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule, FooterSectionComponent],
  template: `
    <footer class="footer">
      <div class="footer-content">
        <!-- Footer Sections -->
        <app-footer-section
          *ngFor="let section of footerSections"
          [title]="section.title"
          [ariaLabel]="section.ariaLabel"
          [links]="section.links"
        ></app-footer-section>

        <!-- Footer Logo -->
        <div class="footer-logo-section">
          <button
            class="footer-logo"
            routerLink="/"
            [attr.aria-label]="'Go to home page'"
          >
            <img src="assets/images/logo.png" alt="Fuego Logo" class="footer-logo-image" />
            <div class="footer-logo-text">
              <span class="footer-logo-name">fuego</span>
              <span class="footer-logo-subtitle">Angular Libraries</span>
            </div>
          </button>
        </div>
      </div>

      <!-- Footer Bottom -->
      <div class="footer-bottom">
        <p>&copy; 2026 Fuego Angular Libraries. Todos los derechos reservados.</p>
      </div>
    </footer>
  `,
  styles: [
    `
      .footer {
        background: linear-gradient(
          180deg,
          var(--color-dark-card) 0%,
          rgba(10, 10, 10, 0.5) 100%
        );
        border-top: 0.0625rem solid var(--color-dark-border);
        margin-top: var(--spacing-lg);
        padding: var(--spacing-lg) var(--spacing-md);
        box-shadow: inset 0 0.0625rem 0 var(--color-dark-border), var(--shadow-xs);
        position: relative;
      }

      .footer::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 0.0625rem;
        background: linear-gradient(
          90deg,
          transparent,
          var(--color-primary-alpha-2),
          transparent
        );
      }

      .footer-content {
        max-width: var(--max-width-content);
        margin: 0 auto;
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(clamp(12rem, 30vw, 18rem), 1fr));
        gap: var(--spacing-lg);
        margin-bottom: var(--spacing-lg);
        align-items: start;
        width: 100%;
        padding: 0 var(--spacing-lg);
      }

      .footer-logo-section {
        display: flex;
        justify-content: center;
        align-items: flex-start;
        height: 100%;
        width: 100%;
      }

      .footer-logo {
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: var(--spacing-lg);
        background: none;
        border: none;
        padding: 0;
        cursor: pointer;
        border-radius: var(--radius-lg);
        transition: all var(--transition-normal);
        position: relative;
        width: 100%;
        justify-content: flex-start;
        flex-wrap: wrap;
      }

      .footer-logo-image {
        width: clamp(4rem, 12vw, 7.8rem);
        height: clamp(4rem, 12vw, 7.8rem);
        object-fit: contain;
        transition: transform var(--transition-normal);
        flex-shrink: 0;
      }

      .footer-logo-text {
        display: flex;
        flex-direction: column;
        gap: 0.25rem;
        padding-top: 0.25rem;
      }

      .footer-logo-name {
        font-size: clamp(1.5rem, 4vw, 2.25rem);
        font-weight: 900;
        font-family: 'Outfit', 'Montserrat', sans-serif;
        background: linear-gradient(
          135deg,
          var(--color-primary) 0%,
          var(--color-secondary) 100%
        );
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        letter-spacing: 0.02em;
        margin: 0;
        line-height: 1;
      }

      .footer-logo-subtitle {
        font-size: clamp(0.7rem, 2vw, 0.85rem);
        color: var(--color-text-muted);
        font-weight: 500;
        text-transform: uppercase;
        letter-spacing: 0.1em;
        margin: 0;
        display: block;
        line-height: 1.2;
      }

      .footer-bottom {
        text-align: center;
        border-top: 0.0625rem solid var(--color-dark-border);
        padding-top: var(--spacing-md);
        margin-top: var(--spacing-md);
        color: var(--color-text-muted);
        font-size: clamp(0.8rem, 2vw, 0.9rem);
        letter-spacing: 0.03em;
      }

      .footer-bottom p {
        margin: 0;
      }
    `,
  ],
})
export class AppFooterComponent {
  footerSections: FooterSection[] = FOOTER_SECTIONS;
}
