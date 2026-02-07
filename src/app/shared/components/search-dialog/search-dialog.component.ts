import { Component, Output, EventEmitter, Input, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface SearchResult {
  id: string;
  type: 'library' | 'feature' | 'section';
  title: string;
  description: string;
  sectionId: string;
}

@Component({
  selector: 'app-search-dialog',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './search-dialog.component.html',
  styleUrls: ['./search-dialog.component.css']
})
export class SearchDialogComponent {
  @Output() navigate = new EventEmitter<string>();

  isOpen = false;
  searchQuery = '';
  searchResults: SearchResult[] = [];

  // Data para búsqueda
  private searchableData: SearchResult[] = [
    // Libraries
    { id: 'data-mask', type: 'library', title: 'Data Mask', description: 'Enmascarar datos sensibles', sectionId: 'libraries' },

    // Features
    { id: 'performance', type: 'feature', title: 'Rendimiento', description: 'Librerías optimizadas con tamaño mínimo', sectionId: 'features' },
    { id: 'security', type: 'feature', title: 'Seguridad', description: 'Protección de datos sensibles', sectionId: 'features' },
    { id: 'modular', type: 'feature', title: 'Modular', description: 'Usa solo lo que necesitas', sectionId: 'features' },
    { id: 'docs', type: 'feature', title: 'Documentado', description: 'API clara con ejemplos', sectionId: 'features' },
    { id: 'modern', type: 'feature', title: 'Moderno', description: 'Angular 19+ y TypeScript', sectionId: 'features' },
    { id: 'maintained', type: 'feature', title: 'Mantenido', description: 'Actualizaciones regulares', sectionId: 'features' },

    // Sections
    { id: 'libraries-section', type: 'section', title: 'Catálogo de Librerías', description: 'Soluciones especializadas', sectionId: 'libraries' },
    { id: 'features-section', type: 'section', title: 'Por qué Fuego', description: 'Diseñado para desarrolladores', sectionId: 'features' }
  ];

  @HostListener('document:keydown', ['$event'])
  onKeyDown(event: KeyboardEvent): void {
    // Open dialog with "/" key
    if (event.key === '/' && !this.isOpen) {
      event.preventDefault();
      this.openDialog();
    }
    // Close dialog with ESC key
    if (event.key === 'Escape' && this.isOpen) {
      this.closeDialog();
    }
  }

  onSearchChange(): void {
    if (!this.searchQuery.trim()) {
      this.searchResults = [];
      return;
    }

    const query = this.searchQuery.toLowerCase();
    this.searchResults = this.searchableData.filter(item =>
      item.title.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query)
    ).slice(0, 8);
  }

  onResultClick(result: SearchResult): void {
    this.navigate.emit(result.sectionId);
    this.closeDialog();
  }

  openDialog(): void {
    this.isOpen = true;
  }

  closeDialog(): void {
    this.searchQuery = '';
    this.searchResults = [];
    this.isOpen = false;
  }

  onBackdropClick(): void {
    this.closeDialog();
  }

  onDialogClick(event: Event): void {
    event.stopPropagation();
  }
}
