import { TestBed } from '@angular/core/testing';

import { DataMaskService } from './data-mask.service';

describe('DataMaskService', () => {
  let service: DataMaskService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DataMaskService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('setGlobalMaskOption', () => {
    it('should set global mask options', () => {
      service.setGlobalMaskOption({ maskChar: '#', startLength: 2, endLength: 2 });
      const config = service.getGlobalMaskOption();
      expect(config.maskChar).toBe('#');
      expect(config.startLength).toBe(2);
      expect(config.endLength).toBe(2);
    });
  });

  describe('getGlobalMaskOption', () => {
    it('should return default configuration when no global options set', () => {
      const config = service.getGlobalMaskOption();
      expect(config.maskChar).toBe('*');
      expect(config.startLength).toBe(0);
      expect(config.endLength).toBe(4);
    });

    it('should merge global options with defaults', () => {
      service.setGlobalMaskOption({ maskChar: '#' });
      const config = service.getGlobalMaskOption();
      expect(config.maskChar).toBe('#');
      expect(config.startLength).toBe(0);
      expect(config.endLength).toBe(4);
    });
  });

  describe('maskPhoneNumber', () => {
    it('should mask phone number keeping only last 4 digits', () => {
      const result = service.maskPhoneNumber('1234567890');
      expect(result).toBe('123456****');
    });

    it('should mask entire phone number if shorter than endLength', () => {
      const result = service.maskPhoneNumber('12');
      expect(result).toBe('**');
    });

    it('should respect custom options', () => {
      const result = service.maskPhoneNumber('1234567890', { endLength: 2 });
      expect(result).toBe('12345678**');
    });
  });

  describe('maskEmail', () => {
    it('should mask local part keeping first and last characters', () => {
      const result = service.maskEmail('john.doe@example.com');
      expect(result).toContain('@example.com');
      expect(result).toMatch(/^j.*e@example\.com$/);
    });

    it('should mask entire local part if too short', () => {
      const result = service.maskEmail('ab@example.com');
      expect(result).toBe('**@example.com');
    });

    it('should respect custom options for email', () => {
      const result = service.maskEmail('john.doe@example.com', { startLength: 2, endLength: 2 });
      expect(result).toContain('@example.com');
      expect(result).toMatch(/^jo.*oe@example\.com$/);
    });
  });

  describe('maskBankAccount', () => {
    it('should mask account number keeping first and last digits', () => {
      const result = service.maskBankAccount('123456789012345');
      expect(result).toBe('1***********345');
    });

    it('should mask entire account if too short', () => {
      const result = service.maskBankAccount('123');
      expect(result).toBe('***');
    });

    it('should respect custom startLength and endLength', () => {
      const result = service.maskBankAccount('123456789012345', { startLength: 3, endLength: 3 });
      expect(result).toBe('123*********345');
    });
  });

  describe('maskCreditCard', () => {
    it('should mask credit card keeping first and last digits', () => {
      const result = service.maskCreditCard('4532123456789012');
      expect(result).toBe('4**************2');
    });

    it('should handle short card numbers', () => {
      const result = service.maskCreditCard('1234');
      expect(result).toBe('****');
    });

    it('should respect custom mask character', () => {
      const result = service.maskCreditCard('4532123456789012', { maskChar: '#' });
      expect(result).toBe('4##############2');
    });
  });

  describe('maskAddress', () => {
    it('should mask address keeping first and last characters', () => {
      const result = service.maskAddress('123 Main Street, Apartment 5');
      expect(result).toMatch(/^1.*5$/);
    });

    it('should mask entire short address', () => {
      const result = service.maskAddress('123 St');
      expect(result).toBe('******');
    });

    it('should respect custom options', () => {
      const result = service.maskAddress('123 Main Street, Apartment 5', { startLength: 4, endLength: 2 });
      expect(result).toMatch(/^123 .*t 5$/);
    });
  });

  describe('maskDocument', () => {
    it('should mask document number keeping first and last digits', () => {
      const result = service.maskDocument('12345678X');
      expect(result).toBe('1*******X');
    });

    it('should mask entire short document', () => {
      const result = service.maskDocument('123');
      expect(result).toBe('***');
    });

    it('should respect custom options', () => {
      const result = service.maskDocument('12345678X', { startLength: 3, endLength: 1 });
      expect(result).toBe('123*****X');
    });
  });

  describe('maskFullName', () => {
    it('should mask each name part separately', () => {
      const result = service.maskFullName('Juan Pérez García');
      const parts = result.split(' ');
      expect(parts.length).toBe(3);
      expect(parts[0]).toMatch(/^J.*n$/);
    });

    it('should mask single name completely if too short', () => {
      const result = service.maskFullName('Al');
      expect(result).toBe('**');
    });

    it('should respect custom options for full name', () => {
      const result = service.maskFullName('Juan Pérez García', { startLength: 2, endLength: 1 });
      const parts = result.split(' ');
      expect(parts[0]).toMatch(/^Ju.*n$/);
    });
  });

  describe('maskGeneric', () => {
    it('should mask generic data keeping first and last characters', () => {
      const result = service.maskGeneric('ABC123DEF456');
      expect(result).toMatch(/^A.*6$/);
    });

    it('should mask entire short data', () => {
      const result = service.maskGeneric('ABC');
      expect(result).toBe('***');
    });

    it('should respect custom mask character', () => {
      const result = service.maskGeneric('ABC123DEF456', { maskChar: '•' });
      expect(result).toMatch(/^A•+6$/);
    });

    it('should respect custom start and end lengths', () => {
      const result = service.maskGeneric('ABC123DEF456', { startLength: 3, endLength: 3 });
      expect(result).toBe('ABC***DEF456');
    });
  });
});
