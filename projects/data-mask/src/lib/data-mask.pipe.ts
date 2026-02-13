import { inject, Pipe, PipeTransform } from '@angular/core';
import { DataMaskService } from './data-mask.service';
import { IMaskOption, TMaskType } from './models/mask-option.model';

@Pipe({
  name: 'mask',
  standalone: true
})
export class DataMaskPipe implements PipeTransform {
  private readonly maskService = inject(DataMaskService);

  /**
   * Transform a value using the data mask service
   * @param value The value to mask
   * @param method The mask method to use: 'phone', 'email', 'account', 'address', 'document', 'fullName', 'creditCard', 'generic', 'ipAddress', 'url', 'password' (default: 'generic')
   * @param option Optional custom mask options
   * @returns Masked value
   */
  transform(value: string, method: TMaskType = 'generic', option?: IMaskOption): string {
    if (!value) return '';

    const methodMap: Record<TMaskType, (v: string, o?: IMaskOption) => string> = {
      phone: (v, o) => this.maskService.maskPhoneNumber(v, o),
      email: (v, o) => this.maskService.maskEmail(v, o),
      account: (v, o) => this.maskService.maskBankAccount(v, o),
      address: (v, o) => this.maskService.maskAddress(v, o),
      document: (v, o) => this.maskService.maskDocument(v, o),
      fullName: (v, o) => this.maskService.maskFullName(v, o),
      creditCard: (v, o) => this.maskService.maskCreditCard(v, o),
      generic: (v, o) => this.maskService.maskGeneric(v, o),
      ipAddress: (v, o) => this.maskService.maskIPAddress(v, o),
      url: (v, o) => this.maskService.maskURL(v, o),
      password: (v, o) => this.maskService.maskPassword(v, o),
    };

    return methodMap[method](value, option);
  }
}
