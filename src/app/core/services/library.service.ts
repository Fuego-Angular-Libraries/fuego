import { Injectable, Type } from '@angular/core';

export interface LibrarySection {
  id: string;
  title: string;
}

export interface LibraryInfo {
  id: string;
  name: string;
  version: string;
  description: string;
  sections: LibrarySection[];
  component: Type<any>;
}

@Injectable({
  providedIn: 'root'
})
export class LibraryService {
  private libraries: LibraryInfo[] = [
    {
      id: 'data-mask',
      name: 'Data Mask',
      version: '1.0.0',
      description: 'Library to mask sensitive data such as phone numbers, emails and bank accounts.',
      component: null as any, // Will be injected at runtime if necessary
      sections: [
        { id: 'introduction', title: 'Introduction' },
        { id: 'installation', title: 'Installation' },
        { id: 'quick-start', title: 'Quick Start' },
        { id: 'api-reference', title: 'API Reference' },
        { id: 'examples', title: 'Examples' },
        { id: 'advanced', title: 'Advanced Usage' }
      ]
    }
  ];

  getLibraries(): LibraryInfo[] {
    return this.libraries;
  }

  getLibrary(id: string): LibraryInfo | undefined {
    return this.libraries.find(lib => lib.id === id);
  }

  getSections(libraryId: string): LibrarySection[] {
    const library = this.getLibrary(libraryId);
    return library?.sections || [];
  }
}
