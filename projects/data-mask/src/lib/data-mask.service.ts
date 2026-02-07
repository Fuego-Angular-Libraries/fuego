import { Injectable } from '@angular/core';
import { IMaskOption } from './models/mask-option.model';

@Injectable({
  providedIn: 'root',
})
export class DataMaskService {
  private readonly defaultMaskOption: IMaskOption = {
    maskChar: '*',
    startLength: 0,
    endLength: 4,
  };
  private globalMaskOption: Partial<IMaskOption> = {};

  constructor() {}

  /**
   * Set global mask options for all mask operations
   * @param option Mask options to apply globally (defaults: { maskChar: '*', startLength: 0, endLength: 4 })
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
   * Mask a phone number
   * @param phoneNumber The phone number to mask
   * @param option Mask options (overrides global)
   * @return Masked phone number
   */
  public maskPhoneNumber(phoneNumber: string, option?: IMaskOption): string {
    const { maskChar, endLength } = this.getMergedOptions(option);
    if (phoneNumber.length < endLength) {
      return maskChar.repeat(phoneNumber.length);
    }
    return (
      phoneNumber.substring(0, phoneNumber.length - endLength) +
      maskChar.repeat(endLength)
    );
  }

  /**
   * Mask an email address
   * @param email The email to mask
   * @param option Mask options (overrides global)
   * @return Masked email address
   */
  public maskEmail(email: string, option?: IMaskOption): string {
    const { maskChar, startLength, endLength } = this.getMergedOptions(option);
    const [localPart, domain] = email.split('@');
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

  /**
   * Mask a bank account number
   * @param accountNumber The account number to mask
   * @param option Mask options (overrides global)
   * @return Masked account number
   */
  public maskBankAccount(accountNumber: string, option?: IMaskOption): string {
    const { maskChar, startLength, endLength } = this.getMergedOptions(option);
    if (accountNumber.length <= startLength + endLength) {
      return maskChar.repeat(accountNumber.length);
    }
    return (
      accountNumber.substring(0, startLength) +
      maskChar.repeat(accountNumber.length - startLength - endLength) +
      accountNumber.substring(accountNumber.length - endLength)
    );
  }

  /**
   * Mask a credit card number
   * @param cardNumber The card number to mask
   * @param option Mask options (overrides global)
   * @return Masked card number
   */
  public maskCreditCard(cardNumber: string, option?: IMaskOption): string {
    const { maskChar, startLength, endLength } = this.getMergedOptions(option);
    if (cardNumber.length <= startLength + endLength) {
      return maskChar.repeat(cardNumber.length);
    }
    return (
      cardNumber.substring(0, startLength) +
      maskChar.repeat(cardNumber.length - startLength - endLength) +
      cardNumber.substring(cardNumber.length - endLength)
    );
  }

  /**
   * Mask a physical address
   * @param address The address to mask
   * @param option Mask options (overrides global)
   * @return Masked address
   */
  public maskAddress(address: string, option?: IMaskOption): string {
    const { maskChar, startLength, endLength } = this.getMergedOptions(option);
    if (address.length <= startLength + endLength) {
      return maskChar.repeat(address.length);
    }
    return (
      address.substring(0, startLength) +
      maskChar.repeat(address.length - startLength - endLength) +
      address.substring(address.length - endLength)
    );
  }
  /**
   * Mask a document number
   * @param document The document to mask
   * @param option Mask options (overrides global)
   * @return Masked document number
   */
  public maskDocument(document: string, option?: IMaskOption): string {
    const { maskChar, startLength, endLength } = this.getMergedOptions(option);
    if (document.length <= startLength + endLength) {
      return maskChar.repeat(document.length);
    }
    return (
      document.substring(0, startLength) +
      maskChar.repeat(document.length - startLength - endLength) +
      document.substring(document.length - endLength)
    );
  }

  /**
   * Mask a full name
   * @param fullName The full name to mask
   * @param option Mask options (overrides global)
   * @return Masked name
   */
  public maskFullName(fullName: string, option?: IMaskOption): string {
    const { maskChar, startLength, endLength } = this.getMergedOptions(option);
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

}
