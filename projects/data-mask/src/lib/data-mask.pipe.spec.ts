import { TestBed } from '@angular/core/testing';
import { DataMaskPipe } from './data-mask.pipe';
import { DataMaskService } from './data-mask.service';
import { IMaskOption } from './models/mask-option.model';

describe('DataMaskPipe', () => {
  let pipe: DataMaskPipe;
  let maskService: DataMaskService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [DataMaskService]
    });
    maskService = TestBed.inject(DataMaskService);
    pipe = new DataMaskPipe();
    (pipe as any).maskService = maskService;
  });

  describe('Basic Functionality', () => {
    it('should create an instance', () => {
      expect(pipe).toBeTruthy();
    });

    it('should return empty string for empty input', () => {
      expect(pipe.transform('', 'email')).toBe('');
      expect(pipe.transform('', 'phone')).toBe('');
    });

    it('should return empty string for null/undefined input', () => {
      expect(pipe.transform(null as any, 'email')).toBe('');
      expect(pipe.transform(undefined as any, 'phone')).toBe('');
    });
  });

  describe('Email Masking', () => {
    it('should mask email with default options', () => {
      const result = pipe.transform('john.doe@example.com', 'email');
      expect(result).toContain('@example.com');
      expect(result).toContain('*');
    });

    it('should preserve domain', () => {
      const result = pipe.transform('test@domain.org', 'email');
      expect(result.endsWith('@domain.org')).toBe(true);
    });

    it('should apply custom mask options', () => {
      const options: IMaskOption = { maskChar: '#', endLength: 1 };
      const result = pipe.transform('john@example.com', 'email', options);
      expect(result).toContain('#');
      expect(result).toContain('m@example.com');
    });
  });

  describe('Phone Masking', () => {
    it('should mask phone with default options', () => {
      const result = pipe.transform('+1234567890', 'phone');
      expect(result).toContain('*');
      expect(result).toContain('7890');
    });

    it('should apply custom options to phone', () => {
      const options: IMaskOption = { maskChar: '-', startLength: 1, endLength: 2 };
      const result = pipe.transform('5551234567', 'phone', options);
      expect(result.startsWith('5')).toBe(true);
      expect(result.endsWith('67')).toBe(true);
    });
  });

  describe('Generic Masking', () => {
    it('should use generic as default method', () => {
      const result = pipe.transform('SecretData', undefined as any);
      expect(result).toBeTruthy();
      expect(result).toContain('*');
    });

    it('should mask with generic method explicitly', () => {
      const result = pipe.transform('SecretData', 'generic');
      expect(result).toBeTruthy();
      expect(result).toContain('*');
    });
  });

  describe('All Mask Types', () => {
    const testData = 'TestValue123';

    const maskTypes = [
      'phone',
      'email',
      'account',
      'address',
      'document',
      'fullName',
      'creditCard',
      'ipAddress',
      'url',
      'password',
      'generic'
    ] as const;

    maskTypes.forEach(type => {
      it(`should work with ${type} type`, () => {
        // For ipAddress and url, use more appropriate test data
        const data = type === 'ipAddress' ? '192.168.1.1' :
                     type === 'url' ? 'https://user:pass@example.com' :
                     type === 'email' ? 'test@example.com' :
                     testData;

        const result = pipe.transform(data, type);
        expect(result).toBeTruthy();
      });
    });
  });

  describe('Custom Options', () => {
    it('should apply custom mask character', () => {
      const options: IMaskOption = { maskChar: '#' };
      const result = pipe.transform('SecretData', 'generic', options);
      expect(result).toContain('#');
    });

    it('should apply custom startLength', () => {
      const options: IMaskOption = { startLength: 3 };
      const result = pipe.transform('SecretData', 'generic', options);
      expect(result.substring(0, 3)).toBe('Sec');
    });

    it('should apply custom endLength', () => {
      const options: IMaskOption = { endLength: 2 };
      const result = pipe.transform('SecretData', 'generic', options);
      expect(result.endsWith('a')).toBe(true);
    });

    it('should apply all options together', () => {
      const options: IMaskOption = {
        maskChar: '#',
        startLength: 2,
        endLength: 1
      };
      const result = pipe.transform('TestValue', 'generic', options);
      expect(result.startsWith('Te')).toBe(true);
      expect(result.endsWith('e')).toBe(true);
      expect(result).toContain('#');
    });
  });

  describe('Special Cases', () => {
    it('should handle emails without domain gracefully', () => {
      const result = pipe.transform('nodomain', 'email');
      expect(result).toBeTruthy();
    });

    it('should handle very short values', () => {
      const result = pipe.transform('a', 'generic');
      expect(result).toBeTruthy();
    });

    it('should handle long values', () => {
      const longString = 'a'.repeat(1000);
      const result = pipe.transform(longString, 'generic');
      expect(result.length).toBe(1000);
    });

    it('should handle special characters', () => {
      const result = pipe.transform('test@#$%^&*()', 'generic');
      expect(result).toBeTruthy();
    });

    it('should handle unicode characters', () => {
      const result = pipe.transform('тест密码🔒', 'generic');
      expect(result).toBeTruthy();
    });
  });

  describe('Service Integration', () => {
    it('should call maskPhoneNumber on service', () => {
      spyOn(maskService, 'maskPhoneNumber').and.returnValue('*****7890');
      pipe.transform('+1234567890', 'phone');
      expect(maskService.maskPhoneNumber).toHaveBeenCalledWith('+1234567890', undefined);
    });

    it('should call maskEmail on service', () => {
      spyOn(maskService, 'maskEmail').and.returnValue('j***@example.com');
      pipe.transform('john@example.com', 'email');
      expect(maskService.maskEmail).toHaveBeenCalledWith('john@example.com', undefined);
    });

    it('should pass options to service method', () => {
      const options: IMaskOption = { maskChar: '#' };
      spyOn(maskService, 'maskPassword').and.returnValue('###');
      pipe.transform('pass', 'password', options);
      expect(maskService.maskPassword).toHaveBeenCalledWith('pass', options);
    });

    it('should call maskGeneric for unknown types', () => {
      spyOn(maskService, 'maskGeneric').and.returnValue('***');
      pipe.transform('data', 'generic');
      expect(maskService.maskGeneric).toHaveBeenCalled();
    });
  });
});
