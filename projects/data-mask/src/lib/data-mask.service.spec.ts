import { TestBed } from '@angular/core/testing';
import { DataMaskService, DATA_MASK_CONFIG } from './data-mask.service';
import { IMaskOption } from './models/mask-option.model';

describe('DataMaskService', () => {
  let service: DataMaskService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [DataMaskService]
    });
    service = TestBed.inject(DataMaskService);
  });

  describe('Service Creation & Defaults', () => {
    it('should be created', () => {
      expect(service).toBeTruthy();
    });

    it('should have default configuration', () => {
      const config = service.getGlobalMaskOption();
      expect(config.maskChar).toBe('*');
      expect(config.startLength).toBe(1);
      expect(config.endLength).toBe(4);
    });
  });

  describe('Global Configuration Management', () => {
    it('should set global mask option', () => {
      service.setGlobalMaskOption({ maskChar: '#', endLength: 2 });
      const config = service.getGlobalMaskOption();
      expect(config.maskChar).toBe('#');
      expect(config.endLength).toBe(2);
    });

    it('should merge partial options with defaults', () => {
      service.setGlobalMaskOption({ maskChar: '#' });
      const config = service.getGlobalMaskOption();
      expect(config.maskChar).toBe('#');
      expect(config.startLength).toBe(1);
      expect(config.endLength).toBe(4);
    });

    it('should override all global options', () => {
      service.setGlobalMaskOption({ maskChar: '#', startLength: 2, endLength: 3 });
      const config = service.getGlobalMaskOption();
      expect(config.maskChar).toBe('#');
      expect(config.startLength).toBe(2);
      expect(config.endLength).toBe(3);
    });
  });

  describe('maskGeneric', () => {
    it('should mask middle part with defaults', () => {
      const result = service.maskGeneric('SecretData');
      expect(result.startsWith('S')).toBe(true);
      expect(result.endsWith('ata')).toBe(true);
      expect(result).toContain('*');
    });

    it('should respect startLength', () => {
      const result = service.maskGeneric('SecretData', { startLength: 3 });
      expect(result.substring(0, 3)).toBe('Sec');
    });

    it('should respect endLength', () => {
      const result = service.maskGeneric('SecretData', { endLength: 2 });
      expect(result.endsWith('ta')).toBe(true);
    });

    it('should mask everything when shorter than startLength + endLength', () => {
      const result = service.maskGeneric('ab', { startLength: 2, endLength: 2 });
      expect(result).toBe('**');
    });

    it('should use custom mask character', () => {
      const result = service.maskGeneric('Test', { maskChar: '#' });
      expect(result).not.toContain('*');
      expect(result).toContain('#');
    });

    it('should handle empty string', () => {
      const result = service.maskGeneric('');
      expect(result).toBe('');
    });

    it('should handle single character', () => {
      const result = service.maskGeneric('a');
      expect(result).toBeTruthy();
    });
  });

  describe('maskEmail', () => {
    it('should mask local part and preserve domain', () => {
      const result = service.maskEmail('john.doe@example.com');
      expect(result.endsWith('@example.com')).toBe(true);
      expect(result).toContain('*');
    });

    it('should handle custom mask character', () => {
      const result = service.maskEmail('john@example.com', { maskChar: '#' });
      expect(result).toContain('#');
      expect(result.endsWith('@example.com')).toBe(true);
    });

    it('should preserve domain even with short local part', () => {
      const result = service.maskEmail('a@b.com');
      expect(result).toContain('@b.com');
    });

    it('should handle email without local part chars to preserve', () => {
      const result = service.maskEmail('x@domain.co.uk', { startLength: 0, endLength: 0 });
      expect(result).toContain('@domain.co.uk');
    });
  });

  describe('maskPhoneNumber', () => {
    it('should mask phone with defaults (showing last 4)', () => {
      const result = service.maskPhoneNumber('+1234567890');
      expect(result).toContain('*');
      expect(result.endsWith('7890')).toBe(true);
    });

    it('should apply custom start length', () => {
      const result = service.maskPhoneNumber('5551234567', { startLength: 3 });
      expect(result.substring(0, 3)).toBe('555');
    });

    it('should apply custom end length', () => {
      const result = service.maskPhoneNumber('5551234567', { endLength: 2 });
      expect(result.endsWith('67')).toBe(true);
    });

    it('should handle short phone numbers', () => {
      const result = service.maskPhoneNumber('123');
      expect(result).toBeTruthy();
    });
  });

  describe('maskBankAccount', () => {
    it('should mask account number', () => {
      const result = service.maskBankAccount('123456789012');
      expect(result).toContain('*');
      expect(result.endsWith('9012')).toBe(true);
    });

    it('should respect custom start length', () => {
      const result = service.maskBankAccount('123456789012', { startLength: 4 });
      expect(result.substring(0, 4)).toBe('1234');
    });
  });

  describe('maskCreditCard', () => {
    it('should show last 4 digits by default (common format)', () => {
      const result = service.maskCreditCard('4532015112830366');
      expect(result.endsWith('0366')).toBe(true);
      expect(result).toContain('*');
    });

    it('should handle short card numbers', () => {
      const result = service.maskCreditCard('1234');
      expect(result).toBeTruthy();
    });

    it('should use custom mask character', () => {
      const result = service.maskCreditCard('4532015112830366', { maskChar: '#' });
      expect(result).toContain('#');
    });
  });

  describe('maskDocument', () => {
    it('should mask document number', () => {
      const result = service.maskDocument('A1234567B');
      expect(result).toContain('*');
    });

    it('should handle numeric documents', () => {
      const result = service.maskDocument('123456789');
      expect(result).toContain('*');
    });
  });

  describe('maskFullName', () => {
    it('should mask each word separately', () => {
      const result = service.maskFullName('John Michael Smith');
      const words = result.split(' ');
      expect(words.length).toBe(3);
      words.forEach(word => {
        expect(word.length).toBeGreaterThan(0);
      });
    });

    it('should preserve word boundaries with spaces', () => {
      const result = service.maskFullName('Jane Marie Doe');
      expect(result).toContain(' ');
      expect(result.split(' ').length).toBe(3);
    });

    it('should handle single word name', () => {
      const result = service.maskFullName('Madonna');
      expect(result).toBeTruthy();
    });

    it('should handle names with multiple parts', () => {
      const result = service.maskFullName('Mary Jane Watson Parker');
      expect(result.split(' ').length).toBe(4);
    });
  });

  describe('maskAddress', () => {
    it('should mask address', () => {
      const result = service.maskAddress('123 Main Street');
      expect(result).toContain('*');
    });

    it('should handle long addresses', () => {
      const result = service.maskAddress('123 Main Street, New York, NY 10001, USA');
      expect(result).toBeTruthy();
    });
  });

  describe('maskIPAddress', () => {
    it('should preserve first octet and mask others', () => {
      const result = service.maskIPAddress('192.168.1.1');
      expect(result.startsWith('192.')).toBe(true);
      expect(result).toBe('192.*.*.*');
    });

    it('should handle different first octets', () => {
      const result = service.maskIPAddress('10.0.0.1');
      expect(result.startsWith('10.')).toBe(true);
    });

    it('should return original if not valid IP format', () => {
      const result = service.maskIPAddress('not-an-ip');
      expect(result).toBe('not-an-ip');
    });

    it('should use custom mask character', () => {
      const result = service.maskIPAddress('172.16.0.1', { maskChar: '#' });
      expect(result).toBe('172.#.#.#');
    });

    it('should handle IPv6-like patterns gracefully', () => {
      const result = service.maskIPAddress('::1');
      expect(result).toBeTruthy();
    });
  });

  describe('maskURL', () => {
    it('should mask URL credentials and path', () => {
      const result = service.maskURL('https://user:pass@example.com/api/users');
      expect(result).toContain('https://');
      expect(result).toContain('example.com');
      expect(result).not.toContain('user');
      expect(result).not.toContain('pass');
    });

    it('should preserve protocol and domain', () => {
      const result = service.maskURL('https://admin:secret@api.example.org/v1/data');
      expect(result).toContain('https://');
      expect(result).toContain('api.example.org');
    });

    it('should handle URLs without credentials', () => {
      const result = service.maskURL('https://example.com/static/file.js');
      expect(result).toContain('https://example.com');
    });

    it('should handle URLs with ports', () => {
      const result = service.maskURL('http://user:pwd@localhost:3000/admin');
      expect(result).toContain('http://');
      expect(result).toContain('localhost');
    });

    it('should use custom mask character', () => {
      const result = service.maskURL('https://user:pass@example.com', { maskChar: '#' });
      expect(result).toContain('#');
    });

    it('should handle invalid URLs gracefully', () => {
      const result = service.maskURL('not-a-valid-url');
      expect(result).toBeTruthy();
    });
  });

  describe('maskPassword', () => {
    it('should completely mask password', () => {
      const result = service.maskPassword('MySecurePass123');
      expect(result).toBe('***************');
    });

    it('should use custom mask character', () => {
      const result = service.maskPassword('password', { maskChar: '•' });
      expect(result).toBe('••••••••');
    });

    it('should preserve length', () => {
      const password = 'abc123xyz!@#';
      const result = service.maskPassword(password);
      expect(result.length).toBe(password.length);
    });

    it('should mask empty password', () => {
      const result = service.maskPassword('');
      expect(result).toBe('');
    });
  });

  describe('Option Precedence', () => {
    it('should apply call options over global options', () => {
      service.setGlobalMaskOption({ maskChar: '#' });
      const result = service.maskGeneric('Test', { maskChar: '*' });
      expect(result).toContain('*');
      expect(result).not.toContain('#');
    });

    it('should use global options when no call options provided', () => {
      service.setGlobalMaskOption({ maskChar: '#', endLength: 1 });
      const result = service.maskGeneric('TestData');
      expect(result).toContain('#');
    });

    it('should use defaults when no global or call options', () => {
      const freshService = new DataMaskService(undefined);
      const result = freshService.maskGeneric('Test');
      expect(result).toContain('*');
    });

    it('should respect partial call options over global', () => {
      service.setGlobalMaskOption({ maskChar: '#', startLength: 2 });
      const result = service.maskGeneric('TestData', { maskChar: '*' });
      expect(result.substring(0, 2)).toBe('Te');
      expect(result).toContain('*');
    });
  });

  describe('Edge Cases & Special Characters', () => {
    it('should handle very long strings', () => {
      const longString = 'a'.repeat(10000);
      const result = service.maskGeneric(longString);
      expect(result.length).toBe(10000);
    });

    it('should handle special characters', () => {
      const result = service.maskGeneric('@#$%^&*()');
      expect(result).toBeTruthy();
    });

    it('should handle unicode characters', () => {
      const result = service.maskGeneric('日本語テスト');
      expect(result).toBeTruthy();
    });

    it('should handle emoji', () => {
      const result = service.maskGeneric('Hello 👋 World');
      expect(result).toBeTruthy();
    });

    it('should handle whitespace', () => {
      const result = service.maskGeneric('   spaces   ');
      expect(result).toBeTruthy();
    });

    it('should handle mixed content', () => {
      const result = service.maskGeneric('Test123!@#XYZ');
      expect(result).toBeTruthy();
    });

    it('should handle null/undefined gracefully', () => {
      const result1 = service.maskGeneric(null as any);
      const result2 = service.maskGeneric(undefined as any);
      expect(result1).toBeDefined();
      expect(result2).toBeDefined();
    });
  });

  describe('Integration Tests', () => {
    it('should work with multiple masking operations sequentially', () => {
      const phone = service.maskPhoneNumber('5551234567');
      const email = service.maskEmail('john@example.com');
      const credit = service.maskCreditCard('4532015112830366');

      expect(phone).toContain('*');
      expect(email).toContain('@example.com');
      expect(credit).toContain('*');
    });

    it('should maintain state across multiple calls', () => {
      service.setGlobalMaskOption({ maskChar: '#' });

      const result1 = service.maskGeneric('FirstCall');
      const result2 = service.maskPhoneNumber('1234567890');

      expect(result1).toContain('#');
      expect(result2).toContain('#');
    });

    it('should reset options correctly', () => {
      service.setGlobalMaskOption({ maskChar: '#' });
      let result = service.maskGeneric('Test');
      expect(result).toContain('#');

      service.setGlobalMaskOption({ maskChar: '*' });
      result = service.maskGeneric('Test');
      expect(result).toContain('*');
    });
  });
});
