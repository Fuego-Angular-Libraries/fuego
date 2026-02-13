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

  // Data for search
  private searchableData: SearchResult[] = [
    // Libraries
    { id: 'data-mask', type: 'library', title: 'Data Mask', description: 'Mask sensitive data', sectionId: 'libraries' },

    // Features
    { id: 'performance', type: 'feature', title: 'Performance', description: 'Optimized libraries with minimal size', sectionId: 'features' },
    { id: 'security', type: 'feature', title: 'Security', description: 'Protection of sensitive data', sectionId: 'features' },
    { id: 'modular', type: 'feature', title: 'Modular', description: 'Use only what you need', sectionId: 'features' },
    { id: 'docs', type: 'feature', title: 'Documented', description: 'Clear API with examples', sectionId: 'features' },
    { id: 'modern', type: 'feature', title: 'Modern', description: 'Angular 19+ and TypeScript', sectionId: 'features' },
    { id: 'maintained', type: 'feature', title: 'Maintained', description: 'Regular updates', sectionId: 'features' },

    // Sections
    { id: 'libraries-section', type: 'section', title: 'Library Catalog', description: 'Specialized solutions', sectionId: 'libraries' },
    { id: 'features-section', type: 'section', title: 'Why Fuego', description: 'Designed for developers', sectionId: 'features' }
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
