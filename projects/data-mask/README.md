# DataMask

Ultra-lightweight data masking library for Angular. Mask sensitive information with zero overhead.

## Plug and Play

Get started in 30 seconds.

### Installation

```bash
npm install data-mask
```

### Service

```typescript
import { Component, inject } from '@angular/core';
import { DataMaskService } from 'data-mask';

@Component({
  selector: 'app-example',
  template: `<p>{{ masked }}</p>`
})
export class ExampleComponent {
  private mask = inject(DataMaskService);
  masked = this.mask.maskEmail('john.doe@example.com');  // j***@example.com
}
```

### Pipe

```html
{{ 'john.doe@example.com' | mask: 'email' }}
{{ '+1234567890' | mask: 'phone' }}
{{ 'mySecret123' | mask }}  <!-- Uses 'generic' by default -->
```

---

## API

Complete reference for all methods and configuration.

### Methods

| Method | Description | Example |
|--------|-------------|---------|
| `maskEmail()` | Masks local part, preserves domain | `john@example.com` → `j***@example.com` |
| `maskPhoneNumber()` | Phone number masking | `+1234567890` → `+****567890` |
| `maskBankAccount()` | Account number masking | `123456789012` → `1****89012` |
| `maskCreditCard()` | Card number masking | `4532015112830366` → `4****830366` |
| `maskDocument()` | ID/passport masking | `A1234567B` → `A*****67B` |
| `maskFullName()` | Masks each word separately | `John Smith` → `J*** S****` |
| `maskAddress()` | Address masking | `123 Main St` → `1**** M** S*` |
| `maskIPAddress()` | IP masking (preserves first octet) | `192.168.1.1` → `192.*.*.*` |
| `maskURL()` | URL masking (preserves protocol & domain) | `https://user:pass@example.com/path` → `https://**:**@example.com/****` |
| `maskPassword()` | Complete masking | `SecurePass123` → `*************` |
| `maskGeneric()` | Generic string masking | `MySecret` → `M*****t` |

### IMaskOption Model

```typescript
interface IMaskOption {
  maskChar?: string;      // Character to display (default: '*')
  startLength?: number;   // Visible characters at start (default: 1)
  endLength?: number;     // Visible characters at end (default: 4)
}
```

**Example:**
```typescript
const options: IMaskOption = {
  maskChar: '#',
  startLength: 2,
  endLength: 3
};

service.maskEmail('john.doe@example.com', options);  // jo###@example.com
```

### Configuration

**Default values:**
```typescript
{ maskChar: '*', startLength: 1, endLength: 4 }
```

**Global configuration via provider (recommended):**
```typescript
// main.ts
import { bootstrapApplication } from '@angular/platform-browser';
import { DATA_MASK_CONFIG } from 'data-mask';

bootstrapApplication(AppComponent, {
  providers: [
    { provide: DATA_MASK_CONFIG, useValue: { maskChar: '#', endLength: 2 } }
  ]
});
```

**Runtime configuration:**
```typescript
const service = inject(DataMaskService);

// Set global defaults
service.setGlobalMaskOption({ maskChar: '#', startLength: 1, endLength: 2 });

// Get current configuration
const config = service.getGlobalMaskOption();

// Override per call
service.maskEmail('john@example.com', { maskChar: '*' });  // ja***@example.com
```

**Option precedence:**
1. Call options (highest)
2. Global options
3. Default options (lowest)

### Pipe Usage

Supported types: `'phone'`, `'email'`, `'account'`, `'address'`, `'document'`, `'fullName'`, `'creditCard'`, `'ipAddress'`, `'url'`, `'password'`, `'generic'`

```html
<!-- Explicit type -->
{{ 'john@example.com' | mask: 'email' }}

<!-- Default (generic) -->
{{ 'mydata' | mask }}

<!-- With custom options -->
{{ 'john@example.com' | mask: 'email': { maskChar: '#', endLength: 2 } }}

<!-- With stored options -->
<p>{{ email | mask: 'email': maskOptions }}</p>
```

```typescript
export class MyComponent {
  email = 'john@example.com';
  maskOptions: IMaskOption = { maskChar: '#', endLength: 2 };
}
```

---

## Best Practices

- Use `inject(DataMaskService)` for dependency injection
- Apply masking at the presentation layer, not storage
- Use `DATA_MASK_CONFIG` provider for app-wide defaults
- Use pipes in templates for simple masking
- Use type-safe masking rules for consistent behavior
- Implement conditional masking based on user role/permissions

## Performance

- **Zero dependencies** - Only Angular core
- **~2KB minified** - Minimal bundle impact
- **No regex** - Pure string operations
- **Stateless** - All operations are pure functions

## Browser Support

All modern browsers (ES2015+)

## License

MIT
