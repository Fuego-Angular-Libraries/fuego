import { Injectable } from '@angular/core';
import { IMaskOption } from './models/mask-option.model';

@Injectable({
  providedIn: 'root'
})
export class DataMaskService {

  private readonly defaultMaskOption: IMaskOption = { maskChar: '*', startLength: 0, endLength: 4 };
  private globalMaskOption: Partial<IMaskOption> = {};

  constructor() { }

  /**
   * Set global mask options for all mask operations
   * Defaults: { maskChar: '*', startLength: 0, endLength: 4 }
   */
  public setGlobalMaskOption(option: Partial<IMaskOption>): void {
    this.globalMaskOption = option;
  }

  /**
   * Get current configuration (defaults + global)
   */
  public getGlobalMaskOption(): IMaskOption {
    return { ...this.defaultMaskOption, ...this.globalMaskOption };
  }

  /**
   * Merge options with precedence: specific > global > defaults
   * Always returns a complete IMaskOption with all properties defined
   */
  private getMergedOptions(option?: IMaskOption): Required<IMaskOption> {
    const baseConfig = this.getGlobalMaskOption(); // defaults + global
    return option ? { ...baseConfig, ...option } as Required<IMaskOption> : (baseConfig as Required<IMaskOption>);
  }

  /**
   * Mask a phone number
   * @param phoneNumber The number to mask
   * @param option Specific options (overrides global)
   */
  public maskPhoneNumber(phoneNumber: string, option?: IMaskOption): string {
    const { maskChar, endLength } = this.getMergedOptions(option);
    if (phoneNumber.length < endLength) {
      return maskChar.repeat(phoneNumber.length);
    }
    return phoneNumber.substring(0, phoneNumber.length - endLength) + maskChar.repeat(endLength);
  }

  /**
   * Mask an email address
   * @param email Email to mask
   * @param option Specific options (overrides global)
   */
  public maskEmail(email: string, option?: IMaskOption): string {
    const { maskChar, startLength, endLength } = this.getMergedOptions(option);
    const [localPart, domain] = email.split('@');
    if (localPart.length <= startLength + endLength) {
      return maskChar.repeat(localPart.length) + '@' + domain;
    }
    return localPart.substring(0, startLength) + maskChar.repeat(localPart.length - startLength - endLength) + localPart.substring(localPart.length - endLength) + '@' + domain;
  }

  /**
   * Mask a bank account number
   * @param accountNumber Account number to mask
   * @param option Specific options (overrides global)
   */
  public maskBankAccount(accountNumber: string, option?: IMaskOption): string {
    const { maskChar, startLength, endLength } = this.getMergedOptions(option);
    if (accountNumber.length <= startLength + endLength) {
      return maskChar.repeat(accountNumber.length);
    }
    return accountNumber.substring(0, startLength) + maskChar.repeat(accountNumber.length - startLength - endLength) + accountNumber.substring(accountNumber.length - endLength);
  }

    public maskAddress(address: string, option?: IMaskOption): string {
    const { maskChar, startLength, endLength } = this.getMergedOptions(option);
    if (address.length <= startLength + endLength) {
      return maskChar.repeat(address.length);
    }
    return address.substring(0, startLength) + maskChar.repeat(address.length - startLength - endLength) + address.substring(address.length - endLength);
  }

}
