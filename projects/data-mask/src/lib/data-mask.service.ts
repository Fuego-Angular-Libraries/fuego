import { Injectable, InjectionToken, Inject, Optional } from '@angular/core';
import { IMaskOption } from './models/mask-option.model';

export const DATA_MASK_CONFIG = new InjectionToken<IMaskOption>('data-mask.config');

@Injectable({
  providedIn: 'root',
})
export class DataMaskService {
  private readonly defaultMaskOption: IMaskOption = {
    maskChar: '*',
    startLength: 1,
    endLength: 4,
  };
  private globalMaskOption: Partial<IMaskOption> = {};

  constructor(@Inject(DATA_MASK_CONFIG) @Optional() config?: IMaskOption) {
    if (config) {
      this.setGlobalMaskOption(config);
    }
  }

  /**
   * Set global mask options for all mask operations
   * @param option Mask options to apply globally (defaults: { maskChar: '*', startLength: 1, endLength: 4 })
   */
  public setGlobalMaskOption(option: Partial<IMaskOption>): void {
    this.globalMaskOption = option;
  }

  /**
   * Get current configuration (defaults + global)
   * @return Current mask option configuration
   */
  public getGlobalMaskOption(): IMaskOption {
    return { ...this.defaultMaskOption, ...this.globalMaskOption };
  }

  /**
   * Merge options with precedence: specific > global > defaults
   * @param option Specific options to merge (overrides global)
   * @return Complete IMaskOption with all properties defined
   */
  private getMergedOptions(option?: IMaskOption): Required<IMaskOption> {
    const baseConfig = this.getGlobalMaskOption(); // defaults + global
    return option
      ? ({ ...baseConfig, ...option } as Required<IMaskOption>)
      : (baseConfig as Required<IMaskOption>);
  }

  /**
   * Generic mask function for any type of data
   * Masks the middle part of a string, keeping the start and end visible
   * @param data The data to mask
   * @param option Mask options (overrides global)
   * @return Masked data
   */
  public maskGeneric(data: string, option?: IMaskOption): string {
    const { maskChar, startLength, endLength } = this.getMergedOptions(option);
    if (data.length <= startLength + endLength) {
      return maskChar.repeat(data.length);
    }
    return (
      data.substring(0, startLength) +
      maskChar.repeat(data.length - startLength - endLength) +
      data.substring(data.length - endLength)
    );
  }

  /**
   * Mask an email address (preserves domain)
   * @param email The email to mask
   * @param option Mask options (overrides global)
   * @return Masked email address
   */
  public maskEmail(email: string, option?: IMaskOption): string {
    const [localPart, domain] = email.split('@');
    return this.maskGeneric(localPart, option) + '@' + domain;
  }

  /**
   * Mask a phone number
   * @param phoneNumber The phone number to mask
   * @param option Mask options (overrides global)
   * @return Masked phone number
   */
  public maskPhoneNumber(phoneNumber: string, option?: IMaskOption): string {
    return this.maskGeneric(phoneNumber, option);
  }

  /**
   * Mask a bank account number
   * @param accountNumber The account number to mask
   * @param option Mask options (overrides global)
   * @return Masked account number
   */
  public maskBankAccount(accountNumber: string, option?: IMaskOption): string {
    return this.maskGeneric(accountNumber, option);
  }

  /**
   * Mask a credit card number
   * @param cardNumber The card number to mask
   * @param option Mask options (overrides global)
   * @return Masked card number
   */
  public maskCreditCard(cardNumber: string, option?: IMaskOption): string {
    return this.maskGeneric(cardNumber, option);
  }

  /**
   * Mask a physical address
   * @param address The address to mask
   * @param option Mask options (overrides global)
   * @return Masked address
   */
  public maskAddress(address: string, option?: IMaskOption): string {
    return this.maskGeneric(address, option);
  }

  /**
   * Mask a document number
   * @param document The document to mask
   * @param option Mask options (overrides global)
   * @return Masked document number
   */
  public maskDocument(document: string, option?: IMaskOption): string {
    return this.maskGeneric(document, option);
  }

  /**
   * Mask a full name (masks each word separately)
   * @param fullName The full name to mask
   * @param option Mask options (overrides global)
   * @return Masked name
   */
  public maskFullName(fullName: string, option?: IMaskOption): string {
    return fullName
      .split(' ')
      .map(name => this.maskGeneric(name, option))
      .join(' ');
  }

  /**
   * Mask an IP address (preserves first octet)
   * @param ipAddress The IP address to mask
   * @param option Mask options (overrides global)
   * @return Masked IP address
   */
  public maskIPAddress(ipAddress: string, option?: IMaskOption): string {
    const { maskChar } = this.getMergedOptions(option);
    const octets = ipAddress.split('.');
    if (octets.length !== 4) return ipAddress;
    return `${octets[0]}.${maskChar}.${maskChar}.${maskChar}`;
  }

  /**
   * Mask a URL (preserves protocol and domain, masks credentials and path)
   * @param url The URL to mask
   * @param option Mask options (overrides global)
   * @return Masked URL
   */
  public maskURL(url: string, option?: IMaskOption): string {
    const { maskChar } = this.getMergedOptions(option);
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
      // If not a valid URL, treat it as generic string
      return this.maskGeneric(url, option);
    }
  }

  /**
   * Mask a password completely
   * @param password The password to mask
   * @param option Mask options (overrides global)
   * @return Masked password (all characters hidden)
   */
  public maskPassword(password: string, option?: IMaskOption): string {
    return this.maskGeneric(password, { ...option, startLength: 0, endLength: 0 });
  }

}
