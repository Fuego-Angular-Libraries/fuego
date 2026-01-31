import { Pipe, PipeTransform } from '@angular/core';
import { DataMaskService } from './data-mask.service';
import { IMaskOption, TMaskType } from './models/mask-option.model';

@Pipe({
  name: 'mask',
  standalone: true
})
export class DataMaskPipe implements PipeTransform {
  constructor(private maskService: DataMaskService) {}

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
        return this.maskService.maskPhoneNumber(value, option);
      case 'email':
        return this.maskService.maskEmail(value, option);
      case 'account':
        return this.maskService.maskBankAccount(value, option);
      default:
        return value;
    }
  }
}
