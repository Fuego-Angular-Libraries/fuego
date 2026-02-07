import { Component, OnInit, OnDestroy, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subject } from 'rxjs';
import { CodeBlockComponent } from '../../../../shared/components/code-block';

@Component({
  selector: 'app-data-mask-documentation',
  standalone: true,
  imports: [CommonModule, CodeBlockComponent],
  templateUrl: './data-mask-documentation.component.html',
  styleUrls: ['./data-mask-documentation.component.css']
})
export class DataMaskDocumentationComponent implements OnInit, OnDestroy {
  currentSection = '';
  @Output() sectionChanged = new EventEmitter<string>();
  private destroy$ = new Subject<void>();

  // Code snippets
  codeInstallNpm = 'npm install @fuego/data-mask';
  codeInstallYarn = 'yarn add @fuego/data-mask';
  codeInstallPnpm = 'pnpm add @fuego/data-mask';
  codeImport = 'import { DataMaskModule } from \'@fuego/data-mask\';';
  codeBasicPhone = '<span appDataMask="phone">+34 912 345 678</span>';
  codeExamplePhone = '<p>\n  Teléfono:\n  <span appDataMask="phone">+34 912 345 678</span>\n</p>';
  codeExampleEmail = '<p>\n  Email:\n  <span appDataMask="email">usuario@ejemplo.com</span>\n</p>';
  codeExampleBank = '<p>\n  Cuenta:\n  <span appDataMask="bank">ES91 2100 0418 4502</span>\n</p>';
  codeComponentBinding = 'export class MyComponent {\n  userPhone = \'+34 912 345 678\';\n  maskType = \'phone\';\n}';
  codeTemplateBinding = '<span [appDataMask]="maskType">\n  <!-- Template interpolation here -->\n</span>';
  codeFormReactive = '<form [formGroup]="form">\n  <input\n    type="text"\n    formControlName="phone"\n    appDataMask="phone"\n  >\n</form>';
  codeConfigGlobal = 'import DataMaskConfig from \'@fuego/data-mask\';\n\nDataMaskConfig.setGlobal({\n  phone: {\n    mask: \'*\',\n    count: 6,\n    preserveLength: true\n  },\n  email: {\n    mask: \'*\',\n    preserveLength: true\n  },\n  bank: {\n    mask: \'#\',\n    count: 8\n  }\n});';
  codeFormatCustom = '<span\n  appDataMask="custom"\n  [format]="\'XX-XX-[0-9]{}\'">\n  12-34-5678\n</span>';
  codeControlGranular = '<span\n  appDataMask="email"\n  preserveLength="false"\n  maskChar="•"\n>\n  usuario@ejemplo.com\n</span>';
  codeService = 'import { DataMaskService } from \'@fuego/data-mask\';\n\nconstructor(private dataMask: DataMaskService) {}\n\nmaskPhone(phone: string): string {\n  return this.dataMask.mask(phone, \'phone\');\n}\n\nunmaskPhone(masked: string): string {\n  return this.dataMask.unmask(masked);\n}';

  ngOnInit(): void {
    // Observar qué sección está visible
    this.observeCurrentSection();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private observeCurrentSection(): void {
    const sections = document.querySelectorAll('[data-section]');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const sectionId = (entry.target as HTMLElement).getAttribute('data-section') || '';
            this.currentSection = sectionId;
            this.sectionChanged.emit(sectionId);
          }
        });
      },
      {
        threshold: 0.3,
        rootMargin: '-30% 0px -50% 0px'
      }
    );

    sections.forEach((section) => observer.observe(section));
  }

  scrollToSection(sectionId: string): void {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}
