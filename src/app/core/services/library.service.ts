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
      description: 'Librería para enmascarar datos sensibles como números de teléfono, emails y cuentas bancarias.',
      component: null as any, // Será inyectado en runtime si es necesario
      sections: [
        { id: 'introduction', title: 'Introducción' },
        { id: 'installation', title: 'Instalación' },
        { id: 'quick-start', title: 'Inicio Rápido' },
        { id: 'api-reference', title: 'Referencia de API' },
        { id: 'examples', title: 'Ejemplos' },
        { id: 'advanced', title: 'Uso Avanzado' }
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
