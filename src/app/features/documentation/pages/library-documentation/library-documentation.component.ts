import { Component, OnInit, OnDestroy, ViewContainerRef, ViewChild, ComponentRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { LibraryService, LibraryInfo, LibrarySection } from '../../../../core/services/library.service';
import { LibraryNavAsideComponent } from '../../../../shared/components/library-nav-aside/library-nav-aside.component';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-library-documentation',
  standalone: true,
  imports: [CommonModule, LibraryNavAsideComponent],
  templateUrl: './library-documentation.component.html',
  styleUrls: ['./library-documentation.component.css']
})
export class LibraryDocumentationComponent implements OnInit, OnDestroy {
  libraries: LibraryInfo[] = [];
  activeLibrary: LibraryInfo | undefined;
  activeSectionId: string = '';
  sections: LibrarySection[] = [];
  isAsideOpen: boolean = true;  // Control aside visibility

  @ViewChild('componentContainer', { read: ViewContainerRef }) componentContainer!: ViewContainerRef;

  private destroy$ = new Subject<void>();
  private componentRef: ComponentRef<any> | null = null;

  constructor(
    private libraryService: LibraryService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.libraries = this.libraryService.getLibraries();

    this.route.params
      .pipe(takeUntil(this.destroy$))
      .subscribe(params => {
        const libraryId = params['id'];
        const sectionId = params['sectionId'];

        this.activeLibrary = this.libraryService.getLibrary(libraryId);

        if (this.activeLibrary) {
          this.sections = this.activeLibrary.sections;
          this.activeSectionId = sectionId || this.sections[0]?.id || '';
          this.loadComponentForLibrary(libraryId);
          this.scrollToTop();
        } else {
          if (this.libraries.length > 0) {
            this.router.navigate(['/docs/library', this.libraries[0].id]);
          }
        }
      });
  }

  private async loadComponentForLibrary(libraryId: string): Promise<void> {
    if (libraryId === 'data-mask') {
      const { DataMaskDocumentationComponent } = await import(
        '../../components/data-mask-documentation/data-mask-documentation.component'
      );
      
      // Clear previous component
      this.componentContainer.clear();
      
      // Create new component
      this.componentRef = this.componentContainer.createComponent(DataMaskDocumentationComponent);
      
      // Subscribe to section changes
      if (this.componentRef.instance.sectionChanged) {
        this.componentRef.instance.sectionChanged
          .pipe(takeUntil(this.destroy$))
          .subscribe((sectionId: string) => {
            this.activeSectionId = sectionId;
          });
      }
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onLibrarySelected(libraryId: string): void {
    const library = this.libraryService.getLibrary(libraryId);
    this.router.navigate(['/docs/library', libraryId]);
  }

  onSectionSelected(sectionId: string): void {
    if (this.activeLibrary) {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }

  toggleAside(): void {
    this.isAsideOpen = !this.isAsideOpen;
  }

  private scrollToTop(): void {
    setTimeout(() => {
      const contentArea = document.querySelector('.documentation-content');
      if (contentArea) {
        contentArea.scrollTop = 0;
      }
    }, 0);
  }
}

