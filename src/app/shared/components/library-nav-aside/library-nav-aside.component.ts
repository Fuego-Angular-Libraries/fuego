import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LibraryInfo, LibrarySection } from '../../../core/services/library.service';

@Component({
  selector: 'app-library-nav-aside',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './library-nav-aside.component.html',
  styleUrls: ['./library-nav-aside.component.css']
})
export class LibraryNavAsideComponent implements OnChanges {
  @Input() libraries: LibraryInfo[] = [];
  @Input() activeLibrary: LibraryInfo | undefined;
  @Input() activeSectionId: string = '';
  @Input() sections: LibrarySection[] = [];
  @Input() isOpen: boolean = true;
  @Output() librarySelected = new EventEmitter<string>();
  @Output() sectionSelected = new EventEmitter<string>();
  @Output() toggleAside = new EventEmitter<void>();

  expandedLibraries: Set<string> = new Set();

  onToggleClick(): void {
    this.toggleAside.emit();
  }

  ngOnChanges(changes: SimpleChanges): void {
    // Cuando activeLibrary cambia, expandir esa librería automáticamente
    if (changes['activeLibrary'] && this.activeLibrary) {
      this.expandedLibraries.clear();
      this.expandedLibraries.add(this.activeLibrary.id);
    }
  }

  toggleLibraryExpanded(libraryId: string): void {
    // Siempre navegar a la librería seleccionada
    this.librarySelected.emit(libraryId);

    // Toggle expand/collapse
    if (this.expandedLibraries.has(libraryId)) {
      this.expandedLibraries.delete(libraryId);
    } else {
      this.expandedLibraries.add(libraryId);
    }
  }

  isLibraryExpanded(libraryId: string): boolean {
    return this.expandedLibraries.has(libraryId);
  }
}
