import { Component, OnInit, OnDestroy, Output, EventEmitter, Pipe, PipeTransform } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subject } from 'rxjs';
import { CodeBlockComponent } from '../../../../shared/components/code-block';

@Pipe({
  name: 'find',
  pure: true,
  standalone: true
})
export class FindPipe implements PipeTransform {
  transform<T extends Record<string, any>>(array: readonly T[] | T[], key: any, searchKey: string = 'value'): T | undefined {
    return array.find(item => item[searchKey] === key);
  }
}

@Component({
  selector: 'app-data-mask-documentation',
  standalone: true,
  imports: [CommonModule, FormsModule, CodeBlockComponent, FindPipe],
  templateUrl: './data-mask-documentation.component.html',
  styleUrls: ['./data-mask-documentation.component.css']
})
export class DataMaskDocumentationComponent implements OnInit, OnDestroy {
  currentSection = '';
  @Output() sectionChanged = new EventEmitter<string>();
  private destroy$ = new Subject<void>();

  // Dropdown custom
  isDropdownOpen = false;

  // Playground properties
  playgroundValue = '';
  playgroundMaskType: 'phone' | 'email' | 'account' | 'address' | 'document' | 'fullName' | 'creditCard' | 'generic' | 'ipAddress' | 'url' | 'password' = 'phone';
  playgroundMaskChar = '*';
  playgroundStartLength = 0;
  playgroundEndLength = 4;
  playgroundResult = '';

  maskTypes = [
    { value: 'phone', label: '📱 Phone' },
    { value: 'email', label: '📧 Email' },
    { value: 'account', label: '🏦 Bank Account' },
    { value: 'address', label: '📍 Address' },
    { value: 'document', label: '📄 Document' },
    { value: 'fullName', label: '👤 Full Name' },
    { value: 'creditCard', label: '💳 Credit Card' },
    { value: 'generic', label: '🔒 Generic' },
    { value: 'ipAddress', label: '🌐 IP Address' },
    { value: 'url', label: '🔗 URL' },
    { value: 'password', label: '🔐 Password' }
  ] as const;

  // Code snippets
  codeInstallNpm = 'npm install @fuego/data-mask';
  codeInstallYarn = 'yarn add @fuego/data-mask';
  codeInstallPnpm = 'pnpm add @fuego/data-mask';
  codeImport = 'import { DataMaskPipe } from \'@fuego/data-mask\';\n\n@Component({\n  imports: [DataMaskPipe],\n  template: `...`\n})\nexport class MyComponent {}';
  codeBasicPhone = '<!-- Using the pipe -->\n<p>{{ \'+34 912 345 678\' | mask: \'phone\' }}</p>';
  codeExamplePhone = '<p>Phone: {{ userPhone | mask: \'phone\' }}</p>';
  codeExampleEmail = '<p>Email: {{ userEmail | mask: \'email\' }}</p>';
  codeExampleBank = '<p>Account: {{ bankAccount | mask: \'account\' }}</p>';
  codeComponentBinding = 'export class MyComponent {\n  userPhone = \'+34 912 345 678\';\n}';
  codeTemplateBinding = '<p>{{ userPhone | mask: \'phone\' }}</p>';
  codeFormReactive = '<form [formGroup]="form">\n  <div>\n    <label>Phone:</label>\n    <input formControlName="phone" type="text" />\n    <p>Displayed: <strong>{{ form.get(\'phone\')?.value | mask: \'phone\' }}</strong></p>\n  </div>\n</form>';
  codeExampleDialog = '<p>Document: {{ document | mask: \'document\' }}</p>';
  codeExampleFullName = '<p>Name: {{ fullName | mask: \'fullName\' }}</p>';
  codeExampleCreditCard = '<p>Card: {{ creditCard | mask: \'creditCard\' }}</p>';
  codeExampleIP = '<p>IP: {{ ipAddress | mask: \'ipAddress\' }}</p>';
  codeExampleURL = '<p>URL: {{ website | mask: \'url\' }}</p>';
  codeExamplePassword = '<p>Password: {{ password | mask: \'password\' }}</p>';
  codeConfigGlobal = 'import { ApplicationConfig, APP_INITIALIZER } from \'@angular/core\';\nimport { DataMaskService } from \'@fuego/data-mask\';\n\nexport const appConfig: ApplicationConfig = {\n  providers: [\n    {\n      provide: APP_INITIALIZER,\n      useFactory: (maskService: DataMaskService) => () => {\n        maskService.setGlobalMaskOption({\n          maskChar: \'#\',\n          startLength: 2,\n          endLength: 3,\n        });\n      },\n      deps: [DataMaskService],\n      multi: true,\n    },\n    // ... other providers\n  ],\n};';
  codeFormatCustom = '<!-- Using custom options in the pipe -->\n<p>{{ bankAccount | mask: \'account\': { maskChar: \'#\', endLength: 6 } }}</p>';
  codeControlGranular = '<!-- Custom configuration per use -->\n<p>{{ email | mask: \'email\': { maskChar: \'●\', startLength: 1 } }}</p>';
  codeService = 'import { DataMaskService } from \'@fuego/data-mask\';\n\nexport class MyComponent {\n  constructor(private maskService: DataMaskService) {}\n\n  maskData() {\n    const masked = this.maskService.maskPhoneNumber(\'+34 912 345 678\');\n    console.log(masked); // +34 912 *** ***\n  }\n}';

  ngOnInit(): void {
    // Observe which section is visible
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

  toggleDropdown(): void {
    this.isDropdownOpen = !this.isDropdownOpen;
  }

  selectMaskType(type: any): void {
    this.playgroundMaskType = type.value;
    this.isDropdownOpen = false;
    this.updatePlaygroundResult();
  }

  closeDropdown(): void {
    this.isDropdownOpen = false;
  }

  updatePlaygroundResult(): void {
    if (!this.playgroundValue) {
      this.playgroundResult = '';
      return;
    }

    const { maskChar, startLength, endLength } = {
      maskChar: this.playgroundMaskChar,
      startLength: this.playgroundStartLength,
      endLength: this.playgroundEndLength,
    };

    try {
      this.playgroundResult = this.maskValue(
        this.playgroundValue,
        this.playgroundMaskType,
        { maskChar, startLength, endLength }
      );
    } catch (error) {
      this.playgroundResult = 'Error al enmascarar';
    }
  }

  /**
   * Mask a value based on the mask type
   * This is a local implementation matching the DataMaskService logic
   */
  private maskValue(value: string, type: string, options: any): string {
    const { maskChar, startLength, endLength } = options;

    switch (type) {
      case 'phone':
        return this.maskPhoneNumber(value, maskChar, endLength);
      case 'email':
        return this.maskEmail(value, maskChar, startLength, endLength);
      case 'account':
      case 'creditCard':
        return this.maskGeneric(value, maskChar, startLength, endLength);
      case 'address':
      case 'document':
      case 'generic':
        return this.maskGeneric(value, maskChar, startLength, endLength);
      case 'fullName':
        return this.maskFullName(value, maskChar, startLength, endLength);
      case 'ipAddress':
        return this.maskIPAddress(value, maskChar);
      case 'url':
        return this.maskURL(value, maskChar);
      case 'password':
        return this.maskPassword(value, maskChar);
      default:
        return value;
    }
  }

  private maskPhoneNumber(phoneNumber: string, maskChar: string, endLength: number): string {
    if (phoneNumber.length < endLength) {
      return maskChar.repeat(phoneNumber.length);
    }
    return (
      phoneNumber.substring(0, phoneNumber.length - endLength) +
      maskChar.repeat(endLength)
    );
  }

  private maskEmail(email: string, maskChar: string, startLength: number, endLength: number): string {
    const [localPart, domain] = email.split('@');
    if (!localPart || !domain) {
      return maskChar.repeat(email.length);
    }
    if (localPart.length <= startLength + endLength) {
      return maskChar.repeat(localPart.length) + '@' + domain;
    }
    return (
      localPart.substring(0, startLength) +
      maskChar.repeat(localPart.length - startLength - endLength) +
      localPart.substring(localPart.length - endLength) +
      '@' +
      domain
    );
  }

  private maskGeneric(data: string, maskChar: string, startLength: number, endLength: number): string {
    if (data.length <= startLength + endLength) {
      return maskChar.repeat(data.length);
    }
    return (
      data.substring(0, startLength) +
      maskChar.repeat(data.length - startLength - endLength) +
      data.substring(data.length - endLength)
    );
  }

  private maskFullName(fullName: string, maskChar: string, startLength: number, endLength: number): string {
    const names = fullName.split(' ');
    const maskedNames = names.map(name => {
      if (name.length <= startLength + endLength) {
        return maskChar.repeat(name.length);
      }
      return (
        name.substring(0, startLength) +
        maskChar.repeat(name.length - startLength - endLength) +
        name.substring(name.length - endLength)
      );
    });
    return maskedNames.join(' ');
  }

  private maskIPAddress(ipAddress: string, maskChar: string): string {
    const octets = ipAddress.split('.');
    if (octets.length !== 4) return ipAddress;
    return `${octets[0]}.${maskChar}.${maskChar}.${maskChar}`;
  }

  private maskURL(url: string, maskChar: string): string {
    try {
      const urlObj = new URL(url);
      if (urlObj.username) {
        urlObj.username = maskChar.repeat(urlObj.username.length);
      }
      if (urlObj.password) {
        urlObj.password = maskChar.repeat(urlObj.password.length);
      }
      if (urlObj.pathname && urlObj.pathname !== '/') {
        const pathParts = urlObj.pathname.split('/').filter(p => p);
        urlObj.pathname = '/' + pathParts.map(p => maskChar.repeat(p.length)).join('/');
      }
      return urlObj.toString();
    } catch {
      return this.maskGeneric(url, maskChar, 0, 0);
    }
  }

  private maskPassword(password: string, maskChar: string): string {
    return maskChar.repeat(password.length);
  }
}
