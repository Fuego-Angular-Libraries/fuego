/**
 * Scroll Animation Service
 * Maneja animaciones de scroll y observación de elementos
 */

import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ScrollAnimationService {
  private observers: Map<string, IntersectionObserver> = new Map();

  /**
   * Observa elementos para aplicar animaciones en scroll
   */
  observeElements(
    selector: string,
    callback?: (entries: IntersectionObserverEntry[]) => void,
    options?: IntersectionObserverInit
  ): void {
    const defaultOptions: IntersectionObserverInit = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px',
      ...options,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animated');
        }
      });
      callback?.(entries);
    }, defaultOptions);

    const elements = document.querySelectorAll(selector);
    elements.forEach((el) => observer.observe(el));

    this.observers.set(selector, observer);
  }

  /**
   * Detiene la observación de elementos
   */
  unobserveElements(selector: string): void {
    const observer = this.observers.get(selector);
    if (observer) {
      observer.disconnect();
      this.observers.delete(selector);
    }
  }

  /**
   * Detiene toda la observación
   */
  unobserveAll(): void {
    this.observers.forEach((observer) => observer.disconnect());
    this.observers.clear();
  }
}
