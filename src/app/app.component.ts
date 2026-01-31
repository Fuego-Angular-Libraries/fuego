import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataMaskService } from '../../projects/data-mask/src/lib/data-mask.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})

export class AppComponent implements OnInit {
  globalConfig = { maskChar: '*', startLength: 0, endLength: 4 };
  customOption = { maskChar: 'X', endLength: 3 };

  testInputs = {
    phone: '1234567890',
    email: 'john.doe@example.com',
    account: '12345678901234',
    custom: '9876543210'
  };

  results = {
    phone: '',
    email: '',
    account: '',
    custom: ''
  };

  docExamples = {
    global: `// Set global configuration once
constructor(private maskService: DataMaskService) {
  maskService.setGlobalMaskOption({
    maskChar: '#',
    startLength: 2,
    endLength: 3
  });
}`,
    defaults: `// Use global/default configuration
const masked = this.maskService.maskEmail('user@example.com');
// Result: us****@example.com`,
    custom: `// Override with specific options
const masked = this.maskService.maskEmail('user@example.com', {
  maskChar: 'X',
  endLength: 5
});
// Result: usXXXXX@example.com`,
    methods: `maskPhoneNumber(phoneNumber: string, option?: IMaskOption)
maskEmail(email: string, option?: IMaskOption)
maskBankAccount(accountNumber: string, option?: IMaskOption)
setGlobalMaskOption(option: Partial<IMaskOption>)
getGlobalMaskOption(): IMaskOption`
  };

  constructor(private maskService: DataMaskService) {}

  ngOnInit(): void {
    this.maskService.setGlobalMaskOption(this.globalConfig);
  }

  updateGlobalConfig(): void {
    this.maskService.setGlobalMaskOption(this.globalConfig);
  }

  resetGlobalConfig(): void {
    this.globalConfig = { maskChar: '*', startLength: 0, endLength: 4 };
    this.updateGlobalConfig();
  }

  maskPhone(): void {
    this.results.phone = this.maskService.maskPhoneNumber(this.testInputs.phone);
  }

  maskEmail(): void {
    this.results.email = this.maskService.maskEmail(this.testInputs.email);
  }

  maskAccount(): void {
    this.results.account = this.maskService.maskBankAccount(this.testInputs.account);
  }

  maskWithCustom(): void {
    this.results.custom = this.maskService.maskPhoneNumber(
      this.testInputs.custom,
      this.customOption
    );
  }
}
