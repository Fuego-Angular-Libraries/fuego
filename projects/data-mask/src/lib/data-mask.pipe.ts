import { inject, Pipe, PipeTransform } from '@angular/core';
import { DataMaskService } from './data-mask.service';
import { IMaskOption, TMaskType } from './models/mask-option.model';

@Pipe({
  name: 'mask',
  standalone: true
})
export class DataMaskPipe implements PipeTransform {

  private readonly _maskService: DataMaskService = inject(DataMaskService);

  private readonly maskMap: Record<TMaskType, (value: string, option?: IMaskOption) => string> = {
    phone: this._maskService.maskPhoneNumber.bind(this._maskService),
    email: this._maskService.maskEmail.bind(this._maskService),
    account: this._maskService.maskBankAccount.bind(this._maskService),
    address: this._maskService.maskAddress.bind(this._maskService),
  };


  /**
   * Transform a value using the data mask service
   * @param value The value to mask
   * @param method The mask method to use: 'phone', 'email', 'account'
   * @param option Optional custom mask options
   * @returns Masked value
   */
  transform(value: string, method: TMaskType, option?: IMaskOption): string {
    if (!value) return '';

    switch (method) {
      case 'phone':
        return this._maskService.maskPhoneNumber(value, option);
      case 'email':
        return this._maskService.maskEmail(value, option);
      case 'account':
        return this._maskService.maskBankAccount(value, option);
      case 'address':
        return this._maskService.maskAddress(value, option);
      default:
        return value;
    }
  }
}
